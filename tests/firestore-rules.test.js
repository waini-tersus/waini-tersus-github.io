const { before, beforeEach, after, test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { initializeTestEnvironment, assertSucceeds, assertFails } = require("@firebase/rules-unit-testing");
const { doc, setDoc, updateDoc, runTransaction, serverTimestamp, Timestamp } = require("firebase/firestore");

const PROJECT_ID = "waini-tersus-rules-test";
const UID = "uid-petugas-test";
const NIK = "28B03150560";
const APPLICANT = "28B09240233";
const REQUEST_ID = "6V7rARMY2N6cRjHP1FXW";
const ASSIGNMENT_ID = "penugasan-petugas-cuti-test";
const MENU_ID = "menu-pemeriksaan-cuti-test";
const EMAIL = NIK.toLowerCase() + "@akun.waini-tersus.firebaseapp.com";
let env;

const refs = db => ({
  profile: doc(db, "pengguna", NIK),
  access: doc(db, "akses_pemeriksaan_cuti", UID),
  assignment: doc(db, "penugasan_karyawan", ASSIGNMENT_ID),
  request: doc(db, "pengajuan_cuti", REQUEST_ID),
  history: doc(db, "riwayat_pemeriksaan_cuti", "history-atomic-test")
});

async function seed() {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async ctx => {
    const r = refs(ctx.firestore());
    await setDoc(r.profile, {nik:NIK,nama:"Petugas Uji",uid_auth:UID,status:"aktif",roles:["karyawan","petugas","super_admin"],role_aktif:"petugas"});
    await setDoc(r.access, {uid_auth:UID,nik:NIK,role_tugas:"petugas",aktif:true,penugasan_id:ASSIGNMENT_ID,menu_id:MENU_ID,lingkup_tipe:"departemen",lingkup_nik:[],lingkup_departemen:"Operasional Pelabuhan",lingkup_shift:""});
    await setDoc(r.assignment, {aktif:true,nik:NIK,role_tugas:"petugas",menu_id:MENU_ID,halaman_tujuan:"pemeriksaan_cuti.html",lingkup_tipe:"departemen",lingkup_nik:[],lingkup_departemen:"Operasional Pelabuhan",lingkup_shift:""});
    await setDoc(r.request, {status:"diajukan",identitas_karyawan:{nik:APPLICANT,departemen:"Operasional Pelabuhan",divisi:"Terminal Khusus"}});
  });
}

async function decision(db, withHistory, withForm = true) {
  const r = refs(db);
  await runTransaction(db, async tx => {
    const latest = await tx.get(r.request);
    assert.equal(latest.exists(), true);
    const update = {status:"diperiksa",catatan_pemeriksaan:"",pemeriksa_nik:NIK,pemeriksa_nama:"Petugas Uji",pemeriksa_role:"petugas",updated_at:serverTimestamp()};
    if (withForm) Object.assign(update, {
      kebijakan_hari_perjalanan:0,
      tanggal_mulai_perjalanan:null,
      tanggal_selesai_perjalanan:null,
      tanggal_mulai_bekerja:null,
      persetujuan:{karyawan:{nama:"",tanggal:null},atasan_langsung:{nama:"",tanggal:null},pimpinan_divisi:{nama:"",tanggal:null},hr:{nama:"",tanggal:null},atasan_pimpinan_divisi:{nama:"",tanggal:null},pimpinan_perusahaan:{nama:"",tanggal:null}},
      data_formulir_diperbarui_oleh:NIK,
      data_formulir_diperbarui_pada:serverTimestamp()
    });
    tx.update(r.request, update);
    if (withHistory) tx.set(r.history, {pengajuan_id:REQUEST_ID,status_sebelumnya:"diajukan",status_baru:"diperiksa",catatan:"",pemeriksa_nik:NIK,pemeriksa_nama:"Petugas Uji",pemeriksa_role:"petugas",created_at:serverTimestamp()});
  });
}

before(async () => {
  env = await initializeTestEnvironment({projectId:PROJECT_ID,firestore:{rules:fs.readFileSync(path.join(__dirname,"..","firestore.rules"),"utf8"),host:"127.0.0.1",port:8080}});
});
beforeEach(seed);
after(async () => { if (env) await env.cleanup(); });


const APPLICANT_UID = "uid-applicant-edit-test";
const applicantEmail = APPLICANT.toLowerCase() + "@akun.waini-tersus.firebaseapp.com";
function editableApplication(creatorNik) {
  return {
    status:"diajukan",
    identitas_karyawan:{nik:APPLICANT,nama:"Karyawan Uji",departemen:"Operasional Pelabuhan"},
    penginput_nik:creatorNik,
    penginput_nama:creatorNik===NIK?"Super Admin Uji":"Karyawan Uji",
    penginput_role:creatorNik===NIK?"super_admin":"karyawan",
    jenis_cuti:"pp",
    nama_jenis_cuti:"Cuti PP",
    tanggal_pengajuan:Timestamp.fromDate(new Date("2026-12-01T12:00:00Z")),
    tanggal_mulai:Timestamp.fromDate(new Date("2026-12-10T12:00:00Z")),
    tanggal_selesai:Timestamp.fromDate(new Date("2026-12-11T12:00:00Z")),
    jumlah_hari:2,
    alasan:"Keperluan keluarga",
    penanggung_jawab_tugas:"",
    kota_tujuan:"",
    kontak_selama_cuti:{nama:"",alamat:"",telepon:""},
    updated_at:Timestamp.fromDate(new Date("2026-12-01T12:00:00Z"))
  };
}
const editFields = () => ({
  alasan:"Alasan diperbarui",
  updated_at:serverTimestamp()
});
test("pemilik dapat mengedit pengajuan yang belum diperiksa", async () => {
  await env.withSecurityRulesDisabled(async ctx => {
    await setDoc(ctx.firestore().doc("pengajuan_cuti/"+REQUEST_ID), editableApplication(APPLICANT));
  });
  const db = env.authenticatedContext(APPLICANT_UID,{email:applicantEmail}).firestore();
  await assertSucceeds(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),editFields()));
});
test("Super Admin dapat mengedit pengajuan yang dibuat atas nama karyawan", async () => {
  await env.withSecurityRulesDisabled(async ctx => {
    await ctx.firestore().doc("pengguna/"+NIK).update({role_aktif:"super_admin"});
    await setDoc(ctx.firestore().doc("pengajuan_cuti/"+REQUEST_ID), editableApplication(NIK));
  });
  const db = env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertSucceeds(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),editFields()));
});
test("pengajuan yang sudah diperiksa tidak dapat diedit pemohon", async () => {
  await env.withSecurityRulesDisabled(async ctx => {
    const ref=ctx.firestore().doc("pengajuan_cuti/"+REQUEST_ID);
    await setDoc(ref,editableApplication(APPLICANT));
    await ref.update({status:"diperiksa"});
  });
  const db = env.authenticatedContext(APPLICANT_UID,{email:applicantEmail}).firestore();
  await assertFails(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),editFields()));
});

test("DIAG-A: Petugas boleh update pengajuan dalam lingkup", async () => {
  const db = env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertSucceeds(decision(db,false,true));
});
test("DIAG-B: transaksi status + formulir lengkap + riwayat Petugas atomik diizinkan", async () => {
  const db = env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertSucceeds(decision(db,true,true));
  await env.withSecurityRulesDisabled(async ctx => {
    const snap = await ctx.firestore().doc("pengajuan_cuti/"+REQUEST_ID).get();
    assert.equal(snap.data().status,"diperiksa");
    assert.equal(snap.data().data_formulir_diperbarui_oleh,NIK);
    const history = await ctx.firestore().doc("riwayat_pemeriksaan_cuti/history-atomic-test").get();
    assert.equal(history.exists,true);
  });
});
test("pengajuan di luar departemen tetap ditolak", async () => {
  await env.withSecurityRulesDisabled(ctx => ctx.firestore().doc("pengajuan_cuti/"+REQUEST_ID).update({"identitas_karyawan.departemen":"Departemen Lain"}));
  const db = env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertFails(decision(db,true,true));
});
