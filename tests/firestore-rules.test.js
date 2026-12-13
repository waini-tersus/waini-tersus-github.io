const { before, beforeEach, after, test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { initializeTestEnvironment, assertSucceeds, assertFails } = require("@firebase/rules-unit-testing");
const { doc, setDoc, updateDoc, runTransaction, serverTimestamp, Timestamp, collection, query, where, getDocs, getDoc, writeBatch, limit, deleteField, deleteDoc } = require("firebase/firestore");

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
test("Super Admin dengan NIK berbeda dari NIK lama dapat membuat, mengedit, dan menghapus pengajuan Cuti", async () => {
  const SUPER_NIK="28B03150561";
  const SUPER_UID="uid-superadmin-nik-baru";
  const SUPER_EMAIL=SUPER_NIK.toLowerCase()+"@akun.waini-tersus.firebaseapp.com";
  await env.withSecurityRulesDisabled(async ctx => {
    await setDoc(ctx.firestore().doc("pengguna/"+SUPER_NIK), {
      nik:SUPER_NIK,nama:"Super Admin Baru",uid_auth:SUPER_UID,status:"aktif",
      roles:["karyawan","super_admin"],role_aktif:"super_admin"
    });
    await setDoc(ctx.firestore().doc("data_karyawan/"+APPLICANT), {
      nik:APPLICANT,nama:"Karyawan Uji",status_karyawan:"aktif"
    });
  });
  const db=env.authenticatedContext(SUPER_UID,{email:SUPER_EMAIL}).firestore();
  await assertSucceeds(getDocs(query(collection(db,"data_karyawan"),limit(1))));
  await assertSucceeds(getDocs(query(collection(db,"riwayat_saldo_cuti"),limit(1))));
  const requestRef=doc(db,"pengajuan_cuti","superadmin-nik-baru-test");
  const payload={
    identitas_karyawan:{nik:APPLICANT,nama:"Karyawan Uji"},
    penginput_nik:SUPER_NIK,penginput_nama:"Super Admin Baru",penginput_role:"super_admin",
    jenis_cuti:"pp",nama_jenis_cuti:"Cuti PP",
    tanggal_pengajuan:Timestamp.fromDate(new Date("2026-12-01T12:00:00Z")),
    tanggal_mulai:Timestamp.fromDate(new Date("2026-12-10T12:00:00Z")),
    tanggal_selesai:Timestamp.fromDate(new Date("2026-12-11T12:00:00Z")),
    jumlah_hari:2,alasan:"Keperluan keluarga",penanggung_jawab_tugas:"",
    kota_tujuan:"",kontak_selama_cuti:{nama:"",alamat:"",telepon:""},
    kode_divisi:"TERSUS",nomor_urut:1,tahun_nomor:2026,nomor_dokumen:"1-2026-1",
    bulan_romawi:"",status:"diajukan",created_at:serverTimestamp(),updated_at:serverTimestamp()
  };
  await assertSucceeds(setDoc(requestRef,payload));
  await assertSucceeds(updateDoc(requestRef,{alasan:"Alasan diperbarui",updated_at:serverTimestamp()}));
  await assertSucceeds(deleteDoc(requestRef));
});

test("Super Admin role aktif dengan NIK baru dapat membuat penugasan pemeriksaan Cuti", async () => {
 const n="28B03150562",u="uid-superadmin-baru",e=n.toLowerCase()+"@akun.waini-tersus.firebaseapp.com";
 await env.withSecurityRulesDisabled(async ctx=>{await setDoc(ctx.firestore().doc("pengguna/"+n),{nik:n,nama:"Super Admin Baru",uid_auth:u,status:"aktif",roles:["karyawan","super_admin"],role_aktif:"super_admin"});});
 const db=env.authenticatedContext(u,{email:e}).firestore();
 await assertSucceeds(setDoc(doc(db,"penugasan_karyawan","task-cuti-superadmin-baru"),{nik:APPLICANT,nama_karyawan:"Karyawan Uji",role_tugas:"petugas",menu_id:"menu-cuti-test",nama_tugas:"Pemeriksaan Cuti",halaman_tujuan:"pemeriksaan_cuti.html",aktif:true,assigned_by:n,created_at:serverTimestamp(),updated_at:serverTimestamp(),dicabut_at:null,dicabut_oleh:null,lingkup_tipe:"perorangan",lingkup_nik:[APPLICANT],lingkup_departemen:"",lingkup_shift:""}));
});

test("Super Admin role aktif dapat membaca profil dan daftar penugasan tanpa NIK Super Admin lama", async () => {
 const n="28B03150563",u="uid-superadmin-akses-tugas",e=n.toLowerCase()+"@akun.waini-tersus.firebaseapp.com";
 await env.withSecurityRulesDisabled(async ctx=>{
  await setDoc(ctx.firestore().doc("pengguna/"+n),{nik:n,nama:"Super Admin Akses",uid_auth:u,status:"aktif",roles:["karyawan","super_admin"],role_aktif:"super_admin"});
  await setDoc(ctx.firestore().doc("pengguna/"+APPLICANT),{nik:APPLICANT,nama:"Penerima Uji",uid_auth:APPLICANT_UID,status:"aktif",roles:["karyawan","petugas"],role_aktif:"petugas"});
  await setDoc(ctx.firestore().doc("menu_tugas/menu-uji"),{nama_tugas:"Tugas Uji",deskripsi:"",halaman_tujuan:"pemeriksaan_cuti.html",perlu_lingkup_karyawan:true,aktif:true,dibuat_oleh:n,created_at:Timestamp.now(),updated_at:Timestamp.now()});
 });
 const db=env.authenticatedContext(u,{email:e}).firestore();
 await assertSucceeds(getDoc(doc(db,"pengguna",APPLICANT)));
 await assertSucceeds(getDocs(collection(db,"menu_tugas")));
 await assertSucceeds(getDocs(collection(db,"penugasan_karyawan")));
 await assertSucceeds(getDocs(collection(db,"riwayat_penugasan")));
});

test("pemberian tugas pemeriksaan Cuti menyimpan penugasan, riwayat, dan akses dalam satu batch", async () => {
 const n="28B03150564",u="uid-superadmin-batch-tugas",e=n.toLowerCase()+"@akun.waini-tersus.firebaseapp.com";
 const assignmentId="menu-cuti-atomic__"+APPLICANT;
 await env.withSecurityRulesDisabled(async ctx=>{
  await setDoc(ctx.firestore().doc("pengguna/"+n),{nik:n,nama:"Super Admin Batch",uid_auth:u,status:"aktif",roles:["karyawan","super_admin"],role_aktif:"super_admin"});
  await setDoc(ctx.firestore().doc("pengguna/"+APPLICANT),{nik:APPLICANT,nama:"Penerima Uji",uid_auth:APPLICANT_UID,status:"aktif",roles:["karyawan","petugas"],role_aktif:"petugas"});
 });
 const db=env.authenticatedContext(u,{email:e}).firestore();
 await assertSucceeds(getDoc(doc(db,"pengguna",APPLICANT)));
 const batch=writeBatch(db);
 batch.set(doc(db,"penugasan_karyawan",assignmentId),{
  nik:APPLICANT,nama_karyawan:"Penerima Uji",role_tugas:"petugas",menu_id:"menu-cuti-atomic",
  nama_tugas:"Pemeriksaan Cuti",halaman_tujuan:"pemeriksaan_cuti.html",aktif:true,assigned_by:n,
  created_at:serverTimestamp(),updated_at:serverTimestamp(),dicabut_at:null,dicabut_oleh:null,
  lingkup_tipe:"perorangan",lingkup_nik:[APPLICANT],lingkup_departemen:"",lingkup_shift:""
 });
 batch.set(doc(collection(db,"riwayat_penugasan")),{
  penugasan_id:assignmentId,nik:APPLICANT,nama_karyawan:"Penerima Uji",role_tugas:"petugas",
  menu_id:"menu-cuti-atomic",nama_tugas:"Pemeriksaan Cuti",lingkup_tipe:"perorangan",
  lingkup_departemen:"",lingkup_shift:"",lingkup_nik:[APPLICANT],aksi:"DIBERIKAN",oleh:n,created_at:serverTimestamp()
 });
 batch.set(doc(db,"akses_pemeriksaan_cuti",APPLICANT_UID),{
  uid_auth:APPLICANT_UID,nik:APPLICANT,role_tugas:"petugas",penugasan_id:assignmentId,
  menu_id:"menu-cuti-atomic",aktif:true,lingkup_tipe:"perorangan",lingkup_departemen:"",
  lingkup_shift:"",lingkup_nik:[APPLICANT],updated_at:serverTimestamp(),diperbarui_oleh:n
 });
 await assertSucceeds(batch.commit());
});
test("karyawan dapat membuat pengajuan cuti dan counter dalam satu transaksi", async () => {
  const applicantNik = APPLICANT;
  const db = env.authenticatedContext(APPLICANT_UID,{email:applicantEmail}).firestore();
  await env.withSecurityRulesDisabled(async ctx => {
    await setDoc(ctx.firestore().doc("pengguna/"+applicantNik), {nik:applicantNik,nama:"Karyawan Uji",uid_auth:APPLICANT_UID,status:"aktif",roles:["karyawan"],role_aktif:"karyawan"});
    await setDoc(ctx.firestore().doc("data_karyawan/"+applicantNik), {status_karyawan:"aktif"});
  });
  const counterRef=doc(db,"counter_pengajuan_cuti","2026");
  const requestRef=doc(db,"pengajuan_cuti","new-request-transaction-test");
  await assertSucceeds(runTransaction(db,async tx=>{
    const counter=await tx.get(counterRef);
    const next=Number(counter.exists()?counter.data().nomor_terakhir||0:0)+1;
    tx.set(counterRef,{tahun:2026,nomor_terakhir:next,updated_at:serverTimestamp()},{merge:true});
    tx.set(requestRef,{
      identitas_karyawan:{nik:applicantNik,nama:"Karyawan Uji"},
      penginput_nik:applicantNik,penginput_nama:"Karyawan Uji",penginput_role:"karyawan",
      jenis_cuti:"pp",nama_jenis_cuti:"Cuti PP",
      tanggal_pengajuan:Timestamp.fromDate(new Date("2026-12-01T12:00:00Z")),
      tanggal_mulai:Timestamp.fromDate(new Date("2026-12-10T12:00:00Z")),
      tanggal_selesai:Timestamp.fromDate(new Date("2026-12-11T12:00:00Z")),
      jumlah_hari:2,alasan:"Keperluan keluarga",penanggung_jawab_tugas:"",kota_tujuan:"",
      kontak_selama_cuti:{nama:"",alamat:"",telepon:""},kode_divisi:"TERSUS",
      nomor_urut:next,tahun_nomor:2026,nomor_dokumen:next+"-2026-1",bulan_romawi:"",
      status:"diajukan",created_at:serverTimestamp(),updated_at:serverTimestamp()
    });
  }));
});

test("pemilik dapat mengedit pengajuan yang belum diperiksa", async () => {
  await env.withSecurityRulesDisabled(async ctx => {
    await setDoc(ctx.firestore().doc("pengguna/"+APPLICANT), {nik:APPLICANT,nama:"Karyawan Uji",uid_auth:APPLICANT_UID,status:"aktif",roles:["karyawan"],role_aktif:"karyawan"});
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

test("pemilik dapat mengedit pengajuan berstatus perlu_perbaikan", async () => {
  await env.withSecurityRulesDisabled(async ctx => {
    await setDoc(ctx.firestore().doc("pengguna/"+APPLICANT), {nik:APPLICANT,nama:"Karyawan Uji",uid_auth:APPLICANT_UID,status:"aktif",roles:["karyawan"],role_aktif:"karyawan"});
    await setDoc(ctx.firestore().doc("pengajuan_cuti/"+REQUEST_ID), {...editableApplication(APPLICANT),status:"perlu_perbaikan"});
  });
  const db = env.authenticatedContext(APPLICANT_UID,{email:applicantEmail}).firestore();
  await assertSucceeds(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),editFields()));
});

test("pemilik dapat menghapus pengajuan berstatus diajukan", async () => {
  await env.withSecurityRulesDisabled(async ctx => {
    await setDoc(ctx.firestore().doc("pengguna/"+APPLICANT), {nik:APPLICANT,nama:"Karyawan Uji",uid_auth:APPLICANT_UID,status:"aktif",roles:["karyawan"],role_aktif:"karyawan"});
    await setDoc(ctx.firestore().doc("pengajuan_cuti/"+REQUEST_ID), editableApplication(APPLICANT));
  });
  const db = env.authenticatedContext(APPLICANT_UID,{email:applicantEmail}).firestore();
  await assertSucceeds(deleteDoc(doc(db,"pengajuan_cuti",REQUEST_ID)));
});

test("pemilik dapat menghapus pengajuan berstatus perlu_perbaikan", async () => {
  await env.withSecurityRulesDisabled(async ctx => {
    await setDoc(ctx.firestore().doc("pengguna/"+APPLICANT), {nik:APPLICANT,nama:"Karyawan Uji",uid_auth:APPLICANT_UID,status:"aktif",roles:["karyawan"],role_aktif:"karyawan"});
    await setDoc(ctx.firestore().doc("pengajuan_cuti/"+REQUEST_ID), {...editableApplication(APPLICANT),status:"perlu_perbaikan"});
  });
  const db = env.authenticatedContext(APPLICANT_UID,{email:applicantEmail}).firestore();
  await assertSucceeds(deleteDoc(doc(db,"pengajuan_cuti",REQUEST_ID)));
});

test("pemilik tidak dapat menghapus pengajuan yang sudah diperiksa", async () => {
  await env.withSecurityRulesDisabled(async ctx => {
    await setDoc(ctx.firestore().doc("pengguna/"+APPLICANT), {nik:APPLICANT,nama:"Karyawan Uji",uid_auth:APPLICANT_UID,status:"aktif",roles:["karyawan"],role_aktif:"karyawan"});
    await setDoc(ctx.firestore().doc("pengajuan_cuti/"+REQUEST_ID), {...editableApplication(APPLICANT),status:"diperiksa"});
  });
  const db = env.authenticatedContext(APPLICANT_UID,{email:applicantEmail}).firestore();
  await assertFails(deleteDoc(doc(db,"pengajuan_cuti",REQUEST_ID)));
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


function approvedRealizationApplication(overrides = {}) {
  const base = editableApplication(APPLICANT);
  return {
    ...base,
    status:"disetujui",
    nomor_dokumen:"TERSUS/12/2026/001",
    jumlah_hari:2,
    jumlah_hari_terealisasi:0,
    ...overrides
  };
}
function realizationApplicationPayload(eventId = "realisasi-payload-test") {
  const start=Timestamp.fromDate(new Date("2026-12-10T12:00:00Z"));
  const end=Timestamp.fromDate(new Date("2026-12-11T12:00:00Z"));
  return {
    jumlah_hari_terealisasi:2,
    jumlah_hari_tidak_terealisasi:0,
    status_realisasi:"selesai",
    tanggal_mulai_aktual:start,
    tanggal_selesai_aktual:end,
    realisasi_terakhir:true,
    realisasi_terakhir_id:eventId,
    realisasi_diperbarui_oleh:NIK,
    realisasi_diperbarui_pada:serverTimestamp(),
    updated_at:serverTimestamp()
  };
}
async function seedRealizationApplication(overrides = {}) {
  await env.withSecurityRulesDisabled(async ctx => {
    const db=ctx.firestore();
    await setDoc(db.doc("data_karyawan/"+APPLICANT),{
      nik:APPLICANT,nama:"Karyawan Uji",departemen:"Operasional Pelabuhan",
      divisi:"Terminal Khusus",shift_kerja:"A",status_karyawan:"aktif"
    });
    await setDoc(db.doc("pengajuan_cuti/"+REQUEST_ID),approvedRealizationApplication(overrides));
  });
}
test("DIAG-REALISASI: payload pembaruan persis seperti aplikasi diterima pada data pengajuan lengkap", async () => {
  await seedRealizationApplication();
  const db=env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertSucceeds(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),realizationApplicationPayload()));
});
test("DIAG-REALISASI: pengajuan lama tanpa jumlah_hari_terealisasi diperlakukan sebagai nol", async () => {
  await seedRealizationApplication();
  await env.withSecurityRulesDisabled(ctx=>ctx.firestore().doc("pengajuan_cuti/"+REQUEST_ID).update({jumlah_hari_terealisasi:deleteField()}));
  const db=env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertSucceeds(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),realizationApplicationPayload("realisasi-legacy-missing-used")));
});
test("DIAG-REALISASI: pengajuan lama tanpa updated_at tetap dapat direalisasikan", async () => {
  const legacy=approvedRealizationApplication();
  delete legacy.updated_at;
  await seedRealizationApplication(legacy);
  const db=env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertSucceeds(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),realizationApplicationPayload("realisasi-legacy-no-updated")));
});
test("DIAG-REALISASI: pengajuan tanpa salinan departemen tetap memakai lingkup data_karyawan", async () => {
  const legacy=approvedRealizationApplication();
  delete legacy.identitas_karyawan.departemen;
  await seedRealizationApplication(legacy);
  const db=env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertSucceeds(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),realizationApplicationPayload("realisasi-legacy-no-dept")));
});
test("DIAG-REALISASI: Petugas tidak boleh merealisasikan pengajuan di luar lingkup", async () => {
  await seedRealizationApplication();
  await env.withSecurityRulesDisabled(ctx=>ctx.firestore().doc("data_karyawan/"+APPLICANT).update({departemen:"Departemen Lain"}));
  const db=env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertFails(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),realizationApplicationPayload("realisasi-out-of-scope")));
});
test("DIAG-REALISASI: Petugas tidak boleh merealisasikan pengajuan yang belum disetujui", async () => {
  await seedRealizationApplication({status:"diperiksa"});
  const db=env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertFails(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),realizationApplicationPayload("realisasi-not-approved")));
});
test("DIAG-REALISASI: Petugas tidak boleh melebihi jumlah hari yang disetujui", async () => {
  await seedRealizationApplication();
  const db=env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertFails(updateDoc(doc(db,"pengajuan_cuti",REQUEST_ID),{
    ...realizationApplicationPayload("realisasi-over-approved"),
    jumlah_hari_terealisasi:3
  }));
});

test("Petugas dapat membaca dan memotong saldo, memperbarui pengajuan, serta membuat realisasi dalam satu transaksi", async () => {
  const BALANCE_ID = "saldo-realisasi-test";
  const EVENT_ID = "realisasi-atomic-test";
  await env.withSecurityRulesDisabled(async ctx => {
    const db=ctx.firestore();
    await setDoc(db.doc("data_karyawan/"+APPLICANT),{nik:APPLICANT,nama:"Karyawan Uji",departemen:"Operasional Pelabuhan",status_karyawan:"aktif"});
    await setDoc(db.doc("pengajuan_cuti/"+REQUEST_ID),{
      status:"disetujui",
      identitas_karyawan:{nik:APPLICANT,nama:"Karyawan Uji",departemen:"Operasional Pelabuhan"},
      jumlah_hari:2,
      jumlah_hari_terealisasi:0,
      nomor_dokumen:"TERSUS/12/2026/001",
      updated_at:Timestamp.fromDate(new Date("2026-12-01T12:00:00Z"))
    });
    await setDoc(db.doc("saldo_cuti/"+BALANCE_ID),{
      nik:APPLICANT,nama_karyawan:"Karyawan Uji",jenis_cuti:"pp",dibuat_oleh:"28B03150560",
      hak_awal:5,jumlah_terpakai:0,saldo_sisa:5,status:"aktif"
    });
  });
  const db=env.authenticatedContext(UID,{email:EMAIL}).firestore();
  await assertSucceeds(getDocs(query(collection(db,"saldo_cuti"),where("nik","==",APPLICANT))));
  const balanceRef=doc(db,"saldo_cuti",BALANCE_ID);
  const requestRef=doc(db,"pengajuan_cuti",REQUEST_ID);
  const eventRef=doc(db,"realisasi_cuti",EVENT_ID);
  await assertSucceeds(runTransaction(db,async tx=>{
    const requestSnap=await tx.get(requestRef);
    const balanceSnap=await tx.get(balanceRef);
    assert.equal(requestSnap.exists(),true);
    assert.equal(balanceSnap.exists(),true);
    const updatedAt=serverTimestamp();
    tx.update(balanceRef,{saldo_sisa:3,sisa_saldo:3,saldo_tersisa:3,jumlah_terpakai:2,terpakai:2,saldo_terpakai:2,status:"aktif",updated_at:updatedAt});
    tx.set(eventRef,{
      pengajuan_id:REQUEST_ID,nomor_dokumen:"TERSUS/12/2026/001",nik:APPLICANT,nama_karyawan:"Karyawan Uji",
      jenis_cuti_dipilih:"pp",metode_pemotongan:"jenis_pilihan_karyawan",
      tanggal_mulai_aktual:Timestamp.fromDate(new Date("2026-12-10T12:00:00Z")),
      tanggal_selesai_aktual:Timestamp.fromDate(new Date("2026-12-11T12:00:00Z")),
      jumlah_hari_terealisasi:2,total_hari_terealisasi:2,jumlah_hari_disetujui:2,
      jumlah_hari_tidak_terealisasi:0,catatan:"",direalisasikan_oleh:NIK,
      direalisasikan_oleh_nama:"Petugas Uji",direalisasikan_oleh_role:"petugas",
      alokasi_saldo:[{saldo_id:BALANCE_ID,jenis_cuti:"pp",jumlah_diambil:2,saldo_sebelum:5,saldo_sesudah:3}],
      created_at:serverTimestamp(),updated_at:serverTimestamp()
    });
    tx.update(requestRef,{
      jumlah_hari_terealisasi:2,jumlah_hari_tidak_terealisasi:0,status_realisasi:"selesai",
      tanggal_mulai_aktual:Timestamp.fromDate(new Date("2026-12-10T12:00:00Z")),
      tanggal_selesai_aktual:Timestamp.fromDate(new Date("2026-12-11T12:00:00Z")),
      realisasi_terakhir:true,realisasi_terakhir_id:EVENT_ID,realisasi_diperbarui_oleh:NIK,
      realisasi_diperbarui_pada:serverTimestamp(),updated_at:serverTimestamp()
    });
  }));
});
