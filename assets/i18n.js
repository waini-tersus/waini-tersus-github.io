(() => {
  "use strict";
  const KEY = "waini_tersus_language";
  const translations = {
    "Formulir Permohonan Izin / Cuti | WAINI-TERSUS":"请假申请表 | WAINI-TERSUS",
    "Data Karyawan | WAINI-TERSUS":"员工资料 | WAINI-TERSUS",
    "Absensi Karyawan | WAINI-TERSUS":"员工考勤 | WAINI-TERSUS",
    "Manajemen Saldo Cuti | WAINI-TERSUS":"年假余额管理 | WAINI-TERSUS",
    "WAINI-TERSUS | Manajemen Saldo Cuti":"WAINI-TERSUS | 年假余额管理",
    "WAINI-TERSUS | Manajemen Tugas":"WAINI-TERSUS | 任务管理",
    "WAINI-TERSUS | MEMBERI TUGAS":"WAINI-TERSUS | 分配任务",
    "WAINI-TERSUS | MEMBUAT TUGAS":"WAINI-TERSUS | 创建任务",
    "WAINI-TERSUS | Panduan & Bantuan":"WAINI-TERSUS | 指南与帮助",
    "WAINI-TERSUS | Pemeriksaan Cuti":"WAINI-TERSUS | 请假审核",
    "Pendaftaran Akun | WAINI-TERSUS":"账户注册 | WAINI-TERSUS",
    "WAINI-TERSUS | Pengajuan Cuti":"WAINI-TERSUS | 请假申请",
    "Penilaian Kinerja | WAINI-TERSUS":"绩效评估 | WAINI-TERSUS",
    "Pilih Peran | WAINI-TERSUS":"选择角色 | WAINI-TERSUS",
    "Profil Karyawan | WAINI-TERSUS":"员工资料 | WAINI-TERSUS",
    "Riwayat Absen Pribadi | WAINI-TERSUS":"个人考勤记录 | WAINI-TERSUS",
    "Riwayat Pendaftaran | WAINI-TERSUS":"注册记录 | WAINI-TERSUS",
    "Riwayat Pengajuan Cuti | WAINI-TERSUS":"请假申请记录 | WAINI-TERSUS",
    "WAINI-TERSUS | RIWAYAT TUGAS":"WAINI-TERSUS | 任务记录",
    "Saldo Cuti | WAINI-TERSUS":"年假余额 | WAINI-TERSUS",
    "Under Construction | WAINI-TERSUS":"页面建设中 | WAINI-TERSUS",
    "Verifikasi Pendaftaran | WAINI-TERSUS":"注册审核 | WAINI-TERSUS",
    "Bahasa Indonesia":"印度尼西亚语",
    "Indonesia":"印度尼西亚语",
    "Mandarin Sederhana":"简体中文",
    "简体中文":"简体中文",
    "Selamat Datang,":"欢迎，",
    "WAINI-TERSUS | Selamat Datang":"WAINI-TERSUS | 欢迎",
    "MASUK":"登录",
    "MEMERIKSA...":"正在验证...",
    "Sedulur WAINI!":"WAINI 的伙伴们！",
    "Wadah Informasi Internal":"内部信息平台",
    "Terminal Khusus":"专用码头",
    "Masuk":"登录",
    "Pilih Peran Masuk":"选择登录角色",
    "Pengelola utama seluruh sistem":"整个系统的主管理员",
    "Pengelola sistem utama":"系统主管理员",
    "Pengelola seluruh sistem":"整个系统的管理者",
    "Mengelola seluruh sistem":"负责管理整个系统",
    "Mengelola dan mengawasi seluruh aktivitas sistem.":"管理并监督系统的所有活动。",
    "Mengelola data dan hak akses pengguna.":"管理用户数据和访问权限。",
    "Mengelola operasional dan pembagian tugas.":"管理运营和任务分配。",
    "Mengelola kegiatan operasional.":"管理运营活动。",
    "Melaksanakan tugas sesuai penugasan.":"按照分配的任务执行工作。",
    "Akses penuh ke seluruh fitur sistem.":"拥有系统所有功能的完整访问权限。",
    "Akses sesuai jabatan dan tanggung jawab.":"根据职位和职责分配访问权限。",
    "Selamat datang, ":"欢迎，",
    "Memeriksa akun...":"正在检查账户...",
    "Memuat hak akses...":"正在加载访问权限...",
    "Keluar dari akun":"退出账户",
    "Pilihan peran mengikuti hak akses akun yang terdaftar.":"角色选项取决于账户已分配的权限。",
    "Atasan":"主管",
    "Akses sesuai peran yang diberikan pada profil.":"根据个人资料中分配的角色访问。",
    "Menyimpan peran…":"正在保存角色…",
    "Selamat datang,":"欢迎，",
    "Daftar Via Nik":"通过员工编号注册",
    "NIK":"员工编号",
    "Masukkan NIK":"请输入员工编号",
    "Password":"密码",
    "Masukkan password":"请输入密码",
    "Tampilkan password":"显示密码",
    "SEMBUNYI":"隐藏",
    "LIHAT":"显示",
    "Hubungi Buheti":"联系 Buheti",
    "untuk mendapatkan akses":"以获取访问权限",
    "Melihat Riwayat Pendaftaran":"查看注册记录",
    "Created by Buheti":"由 Buheti 创建",
    "Administration Officer Operasional Pelabuhan":"港口运营行政专员",
    "Pengelolaan data induk karyawan akan ditempatkan pada tab ini.":"员工主数据管理功能将在此选项卡中提供。",
    "Pemeriksaan dan verifikasi pendaftaran karyawan akan ditempatkan pada tab ini.":"员工注册检查与审核功能将在此选项卡中提供。",
    "Pengaturan akun pengguna dan hak akses akan ditempatkan pada tab ini.":"用户账户及访问权限设置将在此选项卡中提供。",
    "Pengguna WAINI":"WAINI 用户",
    "Mengisi dan memperbarui catatan absensi karyawan sesuai cakupan NIK yang diberikan.":"根据分配的员工编号（NIK）范围填写并更新员工考勤备注。",
    "Input Presensi":"考勤录入",
    "Presensi":"考勤",
    "Presensi Karyawan":"员工考勤",
    "Input Presensi Karyawan":"员工考勤录入",
    "Input, rekap, dan riwayat menggunakan data absensi serta lingkup penugasan yang sama.":"考勤录入、汇总和记录使用相同的考勤数据及任务范围。",
    "Melakukan input presensi karyawan sesuai penugasan aktif.":"根据当前任务分配录入员工考勤。",
    "Melakukan pencatatan kehadiran karyawan berdasarkan penugasan aktif.":"根据当前任务分配记录员工出勤。",
    "Melakukan input dan pengelolaan data presensi karyawan.":"录入和管理员工考勤数据。",
    "Memasukkan data kehadiran karyawan sesuai penugasan.":"按照任务分配录入员工出勤数据。",
    "Input kode kehadiran karyawan berdasarkan penugasan dan periode aktif.":"根据当前任务分配和期间录入员工出勤代码。",
    "Masukkan kode kehadiran dan catatan karyawan sesuai tanggal input yang dipilih.":"根据所选录入日期填写员工出勤代码和备注。",
    "Membuat, mengubah, dan mengaktifkan master tugas.":"创建、修改并启用任务主数据。",
    "Mencari karyawan berdasarkan nama/NIK dan menetapkan tugas.":"根据姓名/员工编号搜索员工并分配任务。",
    "Melihat catatan pemberian dan pencabutan tugas.":"查看任务分配和撤销记录。",
    "Kelola master tugas, penugasan kepada Super Admin, Leader, Admin, atau Petugas, dan riwayatnya dari satu kelompok menu.":"在同一菜单组中管理任务主数据、分配给超级管理员、组长、管理员或工作人员的任务及其记录。",
    "Pilih tab di atas untuk menjalankan fungsi pengelolaan. Setiap tab merupakan halaman mandiri dengan tampilan yang konsisten, tanpa iframe.":"请选择上方选项卡执行管理功能。每个选项卡都是独立页面，界面保持一致，不使用 iframe。",
    "Buat dan kelola jenis tugas yang nantinya dapat ditugaskan kepada Admin atau Petugas berdasarkan NIK.":"创建和管理任务类型，之后可根据员工编号分配给管理员或工作人员。",
    "Nama tugas wajib diisi. Halaman tujuan opsional dan dapat ditambahkan saat modulnya tersedia.":"必须填写任务名称。目标页面为可选项，可在模块可用时添加。",
    "Jelaskan tanggung jawab atau ruang lingkup tugas…":"请说明任务职责或范围…",
    "Isi nama file halaman internal WAINI dengan akhiran .html. Jangan masukkan alamat website eksternal.":"请输入以 .html 结尾的 WAINI 内部页面文件名。请勿输入外部网站地址。",
    "Aktifkan jika penerima tugas harus diberi daftar NIK karyawan yang menjadi tanggung jawabnya, misalnya untuk input absensi atau pemeriksaan. Lingkup ini diatur saat MEMBERI TUGAS, bukan saat membuat master tugas.":"如果任务接收者需要获得其负责员工的员工编号列表（例如考勤录入或审核），请启用此项。此范围应在“分配任务”时设置，而不是创建任务主数据时设置。",
    "Telusuri, ubah, atau nonaktifkan jenis tugas.":"浏览、修改或停用任务类型。",
    "Nama tugas wajib diisi.":"必须填写任务名称。",
    "Halaman tujuan harus berupa nama file internal berakhiran .html, tanpa alamat website atau folder.":"目标页面必须是以 .html 结尾的内部文件名，不得包含网站地址或文件夹。",
    "Nama tugas tersebut sudah terdaftar. Gunakan nama lain atau ubah data tugas yang sudah ada.":"该任务名称已存在。请使用其他名称或修改现有任务数据。",
    "Input Absensi":"考勤录入",
    "Halaman pelaksanaan belum ditentukan pada Master Tugas.":"任务主数据中尚未指定执行页面。",
    "Dashboard":"控制面板",
    "Beranda":"首页",
    "WAINI-TERSUS / Dashboard":"WAINI-TERSUS / 控制面板",
    "KELUAR":"退出登录",
    "Wadah Informasi Internal · Terminal Khusus":"专用码头内部信息平台",
    "Satu ruang informasi dan koordinasi untuk mendukung kegiatan operasional Terminal Khusus.":"为专用码头运营活动提供信息与协调的一体化平台。",
    "HARI / TANGGAL":"星期 / 日期",
    "WAKTU":"时间",
    "LOKASI":"地点",
    "↔ KEMBALI KE PERAN":"↔ 返回角色选择",
    "DATA UMUM KARYAWAN":"员工基本信息",
    "INPUT PRESENSI":"考勤录入",
    "Profil Karyawan":"员工资料",
    "Lihat data kepegawaian pribadi":"查看个人员工信息",
    "Pengajuan Cuti":"请假申请",
    "Pengajuan Izin":"请假申请",
    "Perjalanan Dinas":"公务出差",
    "Saldo Cuti":"年假余额",
    "Lihat sisa saldo cuti pribadi":"查看个人剩余年假余额",
    "Riwayat Absen Pribadi":"个人考勤记录",
    "Lihat catatan kehadiran pribadi":"查看个人出勤记录",
    "TUGAS HARIAN DAN BULANAN":"每日与每月任务",
    "Memuat tugas…":"正在加载任务…",
    "Daftar penugasan sedang dimuat.":"正在加载任务分配列表。",
    "MONITORING & EVALUASI KARYAWAN":"员工监控与评估",
    "Monitoring":"监控",
    "Evaluasi & Laporan":"评估与报告",
    "MENU SUPER ADMIN":"超级管理员菜单",
    "Manajemen Karyawan":"员工管理",
    "Data karyawan, verifikasi pendaftaran, dan akun & hak akses":"员工资料、注册审核以及账户与访问权限",
    "BUKA MENU":"打开菜单",
    "Manajemen Saldo Cuti":"年假余额管理",
    "Pencarian karyawan dan rincian saldo cuti":"员工搜索及年假余额明细",
    "Manajemen Tugas":"任务管理",
    "Mengelola tugas dan penugasan dalam satu halaman":"在同一页面管理任务与任务分配",
    "Tab menu Super Admin":"超级管理员菜单选项卡",
    "Panduan & Bantuan":"指南与帮助",
    "Panduan penggunaan portal dan solusi kendala":"门户使用指南及问题解决方案",
    "Informasi & Pengumuman":"信息与公告",
    "Selamat datang di WAINI-TERSUS":"欢迎使用 WAINI-TERSUS",
    "Portal informasi internal Divisi Terminal Khusus.":"专用码头部门内部信息门户。",
    "Gunakan menu sesuai kewenangan":"请根据权限使用菜单",
    "Akses setiap fitur mengikuti hak akses akun yang diberikan.":"各项功能的访问权限取决于账户获配的权限。",
    "Periksa informasi secara berkala":"请定期查看信息",
    "Pastikan data dan informasi operasional selalu diperbarui.":"请确保数据和运营信息始终保持最新。",
    "Informasi Sistem":"系统信息",
    "Nama aplikasi":"应用名称",
    "Divisi":"部门",
    "Status tampilan":"显示状态",
    "Siap ditampilkan":"已准备就绪",
    "Slogan":"口号",
    "© WAINI-TERSUS · Divisi Terminal Khusus":"© WAINI-TERSUS · 专用码头部门",
    "Tidak ada daftar tugas":"没有任务列表",
    "Daftar penugasan tidak tersedia untuk peran ini.":"此角色暂无可用的任务分配列表。",
    "NIK tidak tersedia":"员工编号不可用",
    "Silakan keluar dan masuk kembali.":"请退出后重新登录。",
    "Sedang memeriksa penugasan.":"正在检查任务分配。",
    "Belum ada penugasan aktif di seluruh sistem.":"整个系统目前没有有效的任务分配。",
    "Belum ada tugas aktif yang ditetapkan untuk akun ini.":"此账户目前没有被分配有效任务。",
    "Belum ada tugas":"暂无任务",
    "Deskripsi tugas belum diisi.":"尚未填写任务说明。",
    "KERJAKAN TUGAS →":"执行任务 →",
    "Halaman pelaksanaan belum ditentukan pada Master Tugas.":"任务主数据中尚未指定执行页面。",
    "Deskripsi tugas belum dapat dimuat":"无法加载任务说明",
    "Tugas belum dapat dimuat":"无法加载任务",
    "Periksa izin baca koleksi penugasan_karyawan untuk peran ":"请检查该角色读取 penugasan_karyawan 集合的权限：",
    "Memeriksa akun…":"正在检查账户…",
    "Memuat tanggal…":"正在加载日期…",
    "Memuat waktu…":"正在加载时间…",
    "Atasan":"主管",
    "Dashboard":"控制面板",
    "Beranda":"首页",
    "Menu Umum":"常用菜单",
    "Data Umum Karyawan":"员工基本信息",
    "DATA UMUM KARYAWAN":"员工基本信息",
    "Data Karyawan":"员工信息",
    "Manajemen Karyawan":"员工管理",
    "Kelola Karyawan":"管理员工",
    "Kelola Akun & Hak Akses":"账户与权限管理",
    "Verifikasi Pendaftaran":"注册审核",
    "Pendaftaran":"注册",
    "Riwayat Pendaftaran":"注册记录",
    "Input Absensi":"考勤录入",
    "Absensi":"考勤",
    "Rekap Absensi":"考勤汇总",
    "Riwayat Absen":"考勤记录",
    "Riwayat Absen Pribadi":"个人考勤记录",
    "Tugas Aktif":"当前任务",
    "Penugasan Aktif":"当前派工",
    "Membuat Tugas":"创建任务",
    "Memberi Tugas":"分配任务",
    "Riwayat Tugas":"任务记录",
    "Manajemen Tugas":"任务管理",
    "Formulir Pemberian Tugas":"任务分配表",
    "Pengajuan Cuti":"请假申请",
    "Pemeriksaan Cuti":"请假审核",
    "Review Pengajuan Cuti":"请假申请审核",
    "Saldo Cuti":"年假余额",
    "Manajemen Saldo Cuti":"年假余额管理",
    "Melakukan penilaian kinerja karyawan berdasarkan indikator jabatan, mencatat kejadian, alasan penilaian, dan poin.":"根据岗位指标对员工绩效进行评估，并记录相关事件、评估理由和分数。",
    "Penilaian Kinerja":"绩效评估",
    "Monitoring & Evaluasi":"监控与评估",
    "MONITORING & EVALUASI KARYAWAN":"员工监控与评估",
    "Evaluasi & Laporan":"评估与报告",
    "Informasi Sistem":"系统信息",
    "Panduan Bantuan":"帮助指南",
    "Profil Karyawan":"员工资料",
    "Under Construction":"建设中",
    "Cari Karyawan":"搜索员工",
    "Cari":"搜索",
    "Pilih":"选择",
    "Pilih Karyawan":"选择员工",
    "Pilih Penugasan":"选择任务",
    "Pilih Departemen":"选择部门",
    "Pilih Shift Kerja":"选择工作班次",
    "Simpan":"保存",
    "Simpan Perubahan":"保存更改",
    "Batal":"取消",
    "Kembali":"返回",
    "Tutup":"关闭",
    "Tambah":"添加",
    "Tambah Karyawan":"添加员工",
    "Edit":"编辑",
    "Hapus":"删除",
    "Detail":"详情",
    "Lihat":"查看",
    "Lihat Semua":"查看全部",
    "Kirim":"提交",
    "Ajukan":"申请",
    "Setujui":"批准",
    "Tolak":"拒绝",
    "Disetujui":"已批准",
    "Ditolak":"已拒绝",
    "Menunggu":"待处理",
    "Aktif":"启用",
    "Tidak Aktif":"未启用",
    "Status":"状态",
    "Tanggal":"日期",
    "Tanggal Acuan":"参考日期",
    "Tanggal Input Absen":"考勤录入日期",
    "Nama":"姓名",
    "Jabatan":"职位",
    "Departemen":"部门",
    "Shift Kerja":"工作班次",
    "Kode Absensi":"考勤代码",
    "No":"序号",
    "NIK":"员工编号",
    "Catatan":"备注",
    "Keterangan":"说明",
    "Deskripsi":"描述",
    "Alasan":"原因",
    "Mulai":"开始",
    "Selesai":"结束",
    "Periode":"期间",
    "Buka Periode":"开启期间",
    "Tugas":"任务",
    "Karyawan":"员工",
    "Petugas":"工作人员",
    "Leader":"组长",
    "Admin":"管理员",
    "Super Admin":"超级管理员",
    "Keluar":"退出登录",
    "Logout":"退出登录",
    "Cetak":"打印",
    "Cetak / Simpan PDF":"打印 / 保存为 PDF",
    "Simpan PDF":"保存为 PDF",
    "Ekspor Excel":"导出 Excel",
    "Export Excel":"导出 Excel",
    "Download Excel":"下载 Excel",
    "Preview Excel":"预览 Excel",
    "Unduh":"下载",
    "Unduh Excel":"下载 Excel",
    "Excel":"Excel",
    "No data":"暂无数据",
    "Data tidak ditemukan":"未找到数据",
    "Memuat...":"正在加载...",
    "Loading...":"正在加载...",
    "Pilih tanggal":"选择日期",
    "Pilih tanggal acuan":"选择参考日期",
    "Cari karyawan":"搜索员工",
    "Nama Karyawan":"员工姓名",
    "Kode":"代码",
    "Jumlah":"数量",
    "Jumlah Data":"数据总数",
    "Jumlah Baris":"行数",
    "Jumlah Karyawan":"员工人数",
    "Total Data":"数据总计",
    "Total Baris":"总行数",
    "Baris per Halaman":"每页行数",
    "Tampilkan":"显示",
    "Menampilkan":"显示",
    "Halaman":"页码",
    "Sebelumnya":"上一页",
    "Berikutnya":"下一页",
    "Pertama":"首页",
    "Terakhir":"末页",
    "Nama Lengkap":"全名",
    "Tanggal Lahir":"出生日期",
    "Tanggal Masuk":"入职日期",
    "Tanggal Keluar":"离职日期",
    "Waktu":"时间",
    "Jam":"小时",
    "Keterangan":"说明",
    "Catatan":"备注",
    "Total":"总计",
    "Aksi":"操作",
    "Aksi":"操作",
    "Ya":"是",
    "Tidak":"否",
    "Perhatian":"注意",
    "Berhasil":"成功",
    "Gagal":"失败",
    "Terjadi kesalahan":"发生错误",
    "Mohon tunggu":"请稍候",
    "Selesai":"完成",
    "NIK dan password wajib diisi.":"员工编号和密码均为必填项。",
    "NIK belum terdaftar atau belum memiliki akses. Periksa kembali NIK atau hubungi administrator.":"员工编号尚未注册或尚无访问权限。请检查员工编号或联系管理员。",
    "Data identitas akun belum lengkap. Hubungi administrator.":"账户身份信息不完整。请联系管理员。",
    "Profil pengguna tidak ditemukan. Hubungi administrator.":"未找到用户资料。请联系管理员。",
    "Identitas akun tidak cocok dengan profil pegawai. Hubungi administrator.":"账户身份与员工资料不匹配。请联系管理员。",
    "Akun belum aktif. Silakan hubungi administrator.":"账户尚未启用。请联系管理员。",
    "Akun belum memiliki hak akses. Hubungi administrator.":"账户尚未分配访问权限。请联系管理员。",
    "NIK atau password tidak sesuai.":"员工编号或密码不正确。",
    "Terlalu banyak percobaan. Coba kembali beberapa saat lagi.":"尝试次数过多。请稍后再试。",
    "Login gagal. Silakan coba kembali.":"登录失败。请重试。",
    "HAPUS PESAN DIAGNOSIS":"清除诊断信息",
    "DIAGNOSIS LOGIN TERSIMPAN":"已保存登录诊断信息",
    "DIAGNOSIS LOGIN":"登录诊断信息",
    "Jumlah":"数量",
    "Jumlah Data":"数据总数",
    "Jumlah Baris":"行数",
    "Jumlah Karyawan":"员工人数",
    "Total Data":"数据总计",
    "Total Baris":"总行数",
    "Baris per Halaman":"每页行数",
    "Data per Halaman":"每页数据",
    "Tampilkan":"显示",
    "Menampilkan":"显示",
    "Halaman":"页码",
    "Halaman Pertama":"第一页",
    "Halaman Terakhir":"最后一页",
    "Sebelumnya":"上一页",
    "Berikutnya":"下一页",
    "Pertama":"首页",
    "Terakhir":"末页",
    "No":"序号",
    "Nomor":"序号",
    "Nomor.":"序号",
    "Kode":"代码",
    "Kode Absensi":"考勤代码",
    "Kode Absen":"考勤代码",
    "Nama":"姓名",
    "Nama Karyawan":"员工姓名",
    "Nama Lengkap":"全名",
    "NIK":"员工编号",
    "Jabatan":"职位",
    "Departemen":"部门",
    "Department":"部门",
    "Divisi":"部门",
    "Shift":"班次",
    "Shift Kerja":"工作班次",
    "Tanggal":"日期",
    "Tanggal Input":"录入日期",
    "Tanggal Acuan":"基准日期",
    "Hari":"星期",
    "Waktu":"时间",
    "Jam":"小时",
    "Status":"状态",
    "Keterangan":"说明",
    "Catatan":"备注",
    "Aksi":"操作",
    "Tindakan":"操作",
    "Pilihan":"选项",
    "Pilih":"选择",
    "Pilih Semua":"全选",
    "Alamat":"地址",
    "Telepon":"电话",
    "Email":"电子邮件",
    "Jenis Kelamin":"性别",
    "Tempat Lahir":"出生地",
    "Tanggal Lahir":"出生日期",
    "Tanggal Masuk":"入职日期",
    "Masa Kerja":"工作年限",
    "Atasan":"主管",
    "Petugas":"工作人员",
    "Penugasan":"任务分配",
    "Tugas":"任务",
    "Periode":"期间",
    "Bulan":"月份",
    "Tahun":"年份",
    "Total":"总计",
    "Sub Total":"小计",
    "Jumlah Hadir":"出勤人数",
    "Hadir":"出勤",
    "Izin":"请假",
    "Sakit":"病假",
    "Cuti":"休假",
    "Alpa":"旷工",
    "Terlambat":"迟到",
    "Tidak Hadir":"缺勤",
    "Belum Ada Data":"暂无数据",
    "Tidak ada data":"暂无数据",
    "Data tidak ditemukan":"未找到数据",
    "Cari":"搜索",
    "Cari Data":"搜索数据",
    "Filter":"筛选",
    "Reset":"重置",
    "Ekspor":"导出",
    "Export":"导出",
    "Unduh":"下载",
    "Cetak":"打印",
    "Simpan":"保存",
    "Batal":"取消",
    "Detail":"详情",
    "Lihat":"查看",
    "Edit":"编辑",
    "Hapus":"删除",
    "Aktif":"启用",
    "Tidak Aktif":"未启用",
    "Aktifkan":"启用",
    "Nonaktifkan":"停用",
    "Verifikasi":"审核",
    "Disetujui":"已批准",
    "Ditolak":"已拒绝",
    "Menunggu":"待处理",
    "Dibuat Pada":"创建时间",
    "Diperbarui Pada":"更新时间",
    "Diperbarui":"已更新",
    "Dibuat":"已创建",
    "Mulai":"开始",
    "Selesai":"结束",
    "Dari":"从",
    "Sampai":"至",
    "Rentang Tanggal":"日期范围",
    "Pencarian":"搜索",
    "Tampilkan Semua":"显示全部",
    "Per Halaman":"每页",
    "Pesan diagnosis dihapus.":"诊断信息已清除。",
    "Pesan ini tidak akan hilang sampai kamu menekan tombol HAPUS PESAN.":"此信息将保留，直到您点击“清除诊断信息”按钮。",
    "Waktu:":"时间：",
    "Tahap:":"阶段：",
    "Kode:":"代码：",
    "Pesan:":"信息：",
    "Firestore menolak ":"Firestore 拒绝了",
    ". Periksa Rules dan dokumen yang sesuai.":"。请检查相应的规则和文档。",
    "Diagnosis tersimpan tidak dapat dibaca: ":"无法读取已保存的诊断信息：",
    "Pesan diagnosis dihapus.":"诊断信息已清除。",
    "Absensi Karyawan":"员工考勤",
    "Input, rekap, dan riwayat menggunakan data absensi serta lingkup penugasan yang sama.":"考勤录入、汇总和记录使用相同的考勤数据及任务范围。",
    "INPUT ABSEN":"录入考勤",
    "REKAP ABSEN":"考勤汇总",
    "RIWAYAT":"记录",
    "Penugasan dan Periode":"任务分配与期间",
    "Belum dipilih":"尚未选择",
    "PENUGASAN AKTIF":"当前任务分配",
    "TANGGAL ACUAN":"参考日期",
    "Memuat penugasan…":"正在加载任务分配…",
    "Memeriksa sesi pengguna…":"正在检查用户会话…",
    "MUAT ULANG":"重新加载",
    "Periksa sesi pengguna…":"正在检查用户会话…",
    "Pilih penugasan dan tanggal acuan.":"请选择任务分配和参考日期。",
    "BUKA PERIODE":"开启期间",
    "TANGGAL INPUT ABSEN":"考勤录入日期",
    "CARI KARYAWAN":"搜索员工",
    "Nama atau NIK":"姓名或员工编号",
    "Periode absensi berjalan dari tanggal 11 sampai tanggal 10 bulan berikutnya. Tanggal 1–10 termasuk periode yang dimulai tanggal 11 bulan sebelumnya. Data karyawan mengikuti daftar NIK yang sudah dibentuk pada penugasan.":"考勤期间为每月11日至次月10日。每月1日至10日属于上月11日开始的期间。员工数据依据任务分配中已建立的员工编号名单。",
    "Input Kode Kehadiran":"录入出勤代码",
    "0 karyawan":"0 名员工",
    "DALAM LINGKUP TUGAS":"任务范围内",
    "SUDAH DIISI HARI INI":"今日已填写",
    "MASUK / HADIR":"出勤 / 到岗",
    "BELUM DIISI":"尚未填写",
    "NOTE":"备注",
    "Catatan sakit, surat dokter…":"病假说明、医生证明…",
    "Halaman 1/1":"第 1/1 页",
    "Belum ada perubahan.":"暂无更改。",
    "Tidak ada perubahan yang menunggu disimpan.":"没有待保存的更改。",
    "SIMPAN ABSENSI":"保存考勤",
    "Keterangan Kode Absensi":"考勤代码说明",
    "Rekap Absensi Periode":"期间考勤汇总",
    "PERBARUI":"更新",
    "PENUGASAN":"任务分配",
    "Pilih penugasan…":"选择任务分配…",
    "BUKA / MUAT ULANG PERIODE":"开启 / 重新加载期间",
    "Pilih penugasan dan periode pada tab Input Absen terlebih dahulu.":"请先在“录入考勤”选项卡中选择任务分配和期间。",
    "JUMLAH KARYAWAN":"员工人数",
    "SEL TERISI":"已填写单元格",
    "MASUK / DIHITUNG HADIR":"出勤 / 计为出勤",
    "LWOP + MANGKIR":"无薪缺勤 + 旷工",
    "NIK":"员工编号",
    "NAMA":"姓名",
    "TERISI":"已填写",
    "1 MASUK":"1 出勤",
    "1A DINAS":"1A 出差",
    "2 CUTI":"2 休假",
    "3 SAKIT":"3 病假",
    "4/4A/4B IZIN":"4/4A/4B 请假",
    "5 TERLAMBAT":"5 迟到",
    "6 LIBUR NASIONAL":"6 国家节假日",
    "7 LWOP":"7 无薪缺勤",
    "9 MANGKIR":"9 旷工",
    "Belum ada data rekap.":"暂无考勤汇总数据。",
    "↓ EXPORT KE EXCEL":"↓ 导出到 Excel",
    "Rekap dihitung dari seluruh kode harian dalam periode yang dipilih. Perubahan yang belum disimpan ditandai sebagai data sementara pada sesi ini.":"汇总根据所选期间内的所有每日代码计算。尚未保存的更改将在当前会话中标记为临时数据。",
    "Riwayat Perubahan Absensi":"考勤变更记录",
    "WAKTU":"时间",
    "TANGGAL":"日期",
    "NIK / NAMA":"员工编号 / 姓名",
    "SEBELUMNYA":"变更前",
    "MENJADI":"变更后",
    "PENGUBAH":"修改人",
    "Belum ada riwayat yang cocok.":"没有符合条件的记录。",
    "Riwayat belum dimuat.":"记录尚未加载。",
    "Memuat riwayat…":"正在加载记录…",
    "Memuat riwayat pribadi…":"正在加载个人记录…",
    "Tidak ada karyawan sesuai pencarian.":"没有符合搜索条件的员工。",
    "← SEBELUMNYA":"← 上一页",
    "BERIKUTNYA →":"下一页 →",
    "EXPORT REKAP ABSENSI":"导出考勤汇总",
    "TUTUP ✕":"关闭 ✕",
    "Pilih cakupan data yang akan dimasukkan ke template rekap.":"选择要纳入汇总模板的数据范围。",
    "DIVISI":"事业部",
    "DEPARTEMEN":"部门",
    "SHIFT KERJA":"工作班次",
    "PERORANGAN":"个人",
    "JENIS REKAP PERIODE":"期间汇总类型",
    "PERPERIODE":"按期间",
    "PERSEMESTER":"按学期",
    "PERTAHUN":"按年度",
    "TAHUN ACUAN":"参考年份",
    "PILIH RENTANG PERIODE":"选择期间范围",
    "PILIH DATA":"选择数据",
    "PILIH DIVISI":"选择事业部",
    "PILIH DEPARTEMEN":"选择部门",
    "PILIH DIVISI / DEPARTEMEN":"选择事业部 / 部门",
    "PILIH SHIFT KERJA":"选择工作班次",
    "PILIH DIVISI / DEPARTEMEN / SHIFT":"选择事业部 / 部门 / 班次",
    "PILIH KARYAWAN":"选择员工",
    "Pilih…":"选择…",
    "TAMPILKAN PREVIEW":"显示预览",
    "Pilih jenis rekap terlebih dahulu.":"请先选择汇总类型。",
    "Pilih jenis rekap, tahun, rentang periode, dan cakupan data.":"请选择汇总类型、年份、期间范围和数据范围。",
    "UBAH PILIHAN":"更改选择",
    "↓ DOWNLOAD EXCEL":"↓ 下载 Excel",
    "RESET":"重置",
    "Cubit dua jari untuk zoom · geser satu jari untuk berpindah":"双指缩放 · 单指拖动",
    "Preview template siap · ":"模板预览已就绪 · ",
    " karyawan · kolom BO dan BQ disembunyikan · rekap AR:BC mengikuti kode header baris 16.":" 名员工 · BO和BQ列已隐藏 · AR:BC汇总依据第16行的代码标题。",
    "Summary Absensi":"考勤汇总",
    "CATATAN KODE ABSENSI":"考勤代码说明",
    "RENTANG WAKTU":"时间范围",
    "CUT-OFF DATE":"截止日期",
    "Absence Code":"缺勤代码",
    "Total Potongan Absensi & Insentif Tanggal Merah":"考勤扣款及法定节假日津贴总计",
    "Hari kerja":"工作日",
    "Kehadiran kerja":"出勤",
    "Kehadiran kerja\n(%)":"出勤率\n(%)",
    "Masa Kerja":"工龄",
    "Bonus Kehadiran Pribadi":"个人出勤奖金",
    "Bonus Kehadiran Team":"团队出勤奖金",
    "Total Bonus Kehadiran":"出勤奖金总额",
    "Masuk Kerja":"工作出勤",
    "Potongan Absensi":"考勤扣款",
    "Insentif Tanggal Merah":"法定节假日津贴",
    "Cut-Off Date":"截止日期",
    "Tahun":"年",
    "Bulan":"月",
    "Amount":"金额",
    "Total":"总计",
    "Jumlah Karyawan Aktif":"在职员工人数",
    "Tidak diisi":"未填写",
    "Catatan: ":"备注：",
    "Preview Excel":"Excel预览",
    "Download Excel":"下载 Excel",
    "Filter Riwayat":"记录筛选",
    "0 catatan":"0 条记录",
    "DARI TANGGAL":"开始日期",
    "SAMPAI TANGGAL":"结束日期",
    "CARI KODE / KETERANGAN":"搜索代码 / 说明",
    "Contoh: Masuk, Cuti, 1A":"例如：出勤、休假、1A",
    "KODE":"代码",
    "KETERANGAN":"说明",
    "PERIODE":"期间",
    "Riwayat Absen Pribadi":"个人考勤记录",
    "Lihat catatan kehadiran yang tersimpan untuk akun Anda.":"查看为您的账户保存的出勤记录。",
    "JUMLAH PERIODE":"期间数量",
    "TANGGAL TERCATAT":"记录日期数",
    "HADIR / MASUK":"出勤 / 到岗",
    "IZIN / TIDAK HADIR":"请假 / 缺勤",
    "Ringkasan Per Periode":"每期间汇总",
    "0 riwayat":"0 条记录",
    "tanggal tercatat":"个已记录日期",
    "hari masuk/dinas/libur nasional":"天出勤/出差/国家节假日",
    "Belum ada ringkasan periode.":"暂无期间汇总。",
    "Tidak ada catatan absensi yang cocok dengan filter.":"没有符合筛选条件的考勤记录。",
    "Riwayat absensi pribadi berhasil dimuat. Data dibatasi pada NIK akun yang sedang login.":"个人考勤记录已成功加载。数据仅限于当前登录账户的员工编号。",
    "Belum ada data absensi tersimpan untuk NIK akun ini.":"此账户员工编号尚无已保存的考勤数据。",
    "BERANDA":"首页",
    "KELUAR":"退出登录",
    "DATA UMUM / TUGAS HARIAN":"基本信息 / 每日任务",
    "DATA UMUM / ABSENSI PRIBADI":"基本信息 / 个人考勤",
    "Perjalanan dinas":"出差",
    "Cuti roster / mingguan / tahunan / 13:1":"排班休假 / 周休 / 年假 / 13:1",
    "Sakit dengan surat dokter":"持医生证明病假",
    "Izin resmi":"正式请假",
    "Izin panggilan negara":"国家征召请假",
    "Tidak masuk pada libur nasional sesuai ketentuan roster":"根据排班规定在国家节假日休息",
    "Terlambat / pulang cepat disetujui":"迟到 / 经批准提前下班",
    "Masuk kerja pada libur nasional":"国家节假日出勤",
    "LWOP":"无薪缺勤",
    "Mangkir":"旷工",
    "Periode berhasil dimuat. Input, rekap, dan riwayat terhubung ke data periode ini.":"期间加载成功。录入、汇总和记录已连接到该期间的数据。",
    "Absensi tersimpan untuk ":"考勤已保存，员工人数：",
    " perubahan dicatat pada riwayat.":" 项变更已记录在历史记录中。",
      /^(\d+)\s+karyawan\s+berubah,\s+belum\s+disimpan$/i,
    "Jumlah Karyawan Aktif":"在职员工人数",
    "SUMMARY ABSENSI":"考勤汇总",
    "PERIODE":"期间",
    "DETAIL ABSENSI HARIAN":"每日考勤明细",
    "Position":"职位",
    "Date of Joint":"入职日期",
    "Dept":"部门",
    "Roster / Lokal":"排班 / 本地",
    "Description":"说明",
    "Total Potongan Absensi & Insentif Tanggal Merah":"考勤扣款及法定节假日津贴总计",
    "Absence Code":"缺勤代码",
    "Date":"日期",
    "Employee":"员工",
    "Name":"姓名",
    "Department":"部门",
    "Work Shift":"工作班次",
    "Attendance Code":"考勤代码",
    "Remarks":"备注",
    "Attendance Summary":"考勤汇总",
    "Attendance History":"考勤记录",
    "Previous":"变更前",
    "New Value":"变更后",
    "Changed By":"修改人",
    "Assignment":"任务分配",
    "NO.":"序号",
    "KODE ABSENSI":"考勤代码",
    "NAMA KARYAWAN":"员工姓名",
    "JABATAN":"职位",
    "DEPARTEMEN":"部门",
    "SHIFT KERJA":"工作班次",
    "NOTE":"备注",
    "WAKTU":"时间",
    "SEBELUMNYA":"变更前",
    "MENJADI":"变更后",
    "PENGUBAH":"修改人",
    "CATATAN KODE ABSENSI":"考勤代码说明",
    "CUT-OFF DATE":"截止日期",
    "RENTANG WAKTU":"时间范围",
    "SUMMARY ABSENSI":"考勤汇总",
    "DETAIL ABSENSI HARIAN":"每日考勤明细",
    "PERIODE":"期间",
    "TOTAL POTONGAN ABSENSI & INSENTIF TANGGAL MERAH":"考勤扣款及法定节假日津贴总计",
    "BONUS KEHADIRAN PRIBADI":"个人出勤奖金",
    "BONUS KEHADIRAN TEAM":"团队出勤奖金",
    "TOTAL BONUS KEHADIRAN":"出勤奖金总额",
    "HARI KERJA":"工作日",
    "MASUK KERJA":"工作出勤",
    "POTONGAN ABSENSI":"考勤扣款",
    "INSENTIF TANGGAL MERAH":"法定节假日津贴",
    "JUMLAH KARYAWAN AKTIF":"在职员工人数",
    "PERIODE ABSENSI":"考勤期间",
    "MASUK":"出勤",
    "PERJALANAN DINAS":"出差",
    "CUTI ROSTER / MINGGUAN / TAHUNAN / 13:1":"排班休假 / 周休 / 年假 / 13:1",
    "SAKIT DENGAN SURAT DOKTER":"持医生证明病假",
    "IZIN RESMI":"正式请假",
    "IZIN PANGGILAN NEGARA":"国家征召请假",
    "TERLAMBAT / PULANG CEPAT DISETUJUI":"迟到 / 经批准提前下班",
    "MASUK KERJA PADA LIBUR NASIONAL":"国家节假日出勤",
    "MANGKIR":"旷工",
  };
  const reverse = Object.fromEntries(Object.entries(translations).map(([id, zh]) => [zh, id]));
  const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
  let savedLanguage = "id";
  try { savedLanguage = localStorage.getItem(KEY) === "zh" ? "zh" : "id"; } catch (_) {}
  if (requestedLanguage === "zh" || requestedLanguage === "id") {
    try { localStorage.setItem(KEY, requestedLanguage); } catch (_) {}
  }
  let language = requestedLanguage === "zh" || requestedLanguage === "id"
    ? requestedLanguage
    : savedLanguage;
  const originalTitle = document.title;
  const norm = s => String(s || "").trim();
  function translateText(value, target = language) {
    const key = norm(value);
    if (!key) return value;
    if (target === "zh" && key.startsWith("Selamat datang,")) return "欢迎，" + key.slice("Selamat datang,".length).trimStart();
    if (target !== "zh" && key.startsWith("欢迎，")) return "Selamat datang, " + key.slice("欢迎，".length).trimStart();
    // Terjemahkan label jumlah/paginasi tabel yang memuat angka dinamis.
    const countPatterns = [
      /^Menampilkan\s+(\d+)\s*[-–]\s*(\d+)\s+dari\s+(\d+)\s+(data|baris|entri)$/i,
      /^Menampilkan\s+(\d+)\s+sampai\s+(\d+)\s+dari\s+(\d+)\s+(data|baris|entri)$/i,
      /^Showing\s+(\d+)\s+to\s+(\d+)\s+of\s+(\d+)\s+entries$/i
    ];
    const dynamicPatterns = [
      /^(\d+)\s+karyawan(?:\s+dalam\s+lingkup)?$/i,
      /^(\d+)\s+riwayat$/i,
      /^(\d+)\s+catatan$/i,
      /^(\d+)\s+tanggal\s+tercatat\s+·\s+(\d+)\s+hari\s+masuk\/dinas\/libur\s+nasional$/i,
      /^(\d+)\s*[–-]\s*(\d+)\s+dari\s+(\d+)\s+karyawan$/i,
      /^(\d+)\s+karyawan\s+berubah,\s+belum\s+disimpan$/i,
      /^Halaman\s+(\d+)\/(\d+)$/i,
      /^(\d+)\s+perubahan\s+dicatat\s+pada\s+riwayat\.?$/i
    ];
    for (const pattern of countPatterns) {
      const m = key.match(pattern);
      if (m) return target === "zh"
        ? `显示第 ${m[1]}-${m[2]} 条，共 ${m[3]} 条数据`
        : `Menampilkan ${m[1]}-${m[2]} dari ${m[3]} data`;
    }
    if (target === "zh") {
      let m;
      if ((m = key.match(dynamicPatterns[0]))) return `${m[1]} 名员工${/dalam lingkup/i.test(key) ? "（任务范围内）" : ""}`;
      if ((m = key.match(dynamicPatterns[1]))) return `${m[1]} 条记录`;
      if ((m = key.match(dynamicPatterns[2]))) return `${m[1]} 条记录`;
      if ((m = key.match(dynamicPatterns[3]))) return `${m[1]} 个已记录日期 · ${m[2]} 天出勤/出差/国家节假日`;
      if ((m = key.match(dynamicPatterns[4]))) return `第 ${m[1]}-${m[2]} 名，共 ${m[3]} 名员工`;
      if ((m = key.match(dynamicPatterns[5]))) return `${m[1]} 名员工已更改，尚未保存`;
      if ((m = key.match(dynamicPatterns[6]))) return `第 ${m[1]} 页，共 ${m[2]} 页`;
      if ((m = key.match(dynamicPatterns[7]))) return `${m[1]} 项变更已记录在历史记录中`;
    } else {
      let m;
      if ((m = key.match(dynamicPatterns[0]))) return `${m[1]} karyawan${/任务范围内/.test(key) ? " dalam lingkup" : ""}`;
      if ((m = key.match(dynamicPatterns[1]))) return `${m[1]} riwayat`;
      if ((m = key.match(dynamicPatterns[2]))) return `${m[1]} catatan`;
      if ((m = key.match(dynamicPatterns[3]))) return `${m[1]} tanggal tercatat · ${m[2]} hari masuk/dinas/libur nasional`;
      if ((m = key.match(dynamicPatterns[4]))) return `${m[1]}–${m[2]} dari ${m[3]} karyawan`;
      if ((m = key.match(dynamicPatterns[5]))) return `${m[1]} karyawan berubah, belum disimpan`;
      if ((m = key.match(dynamicPatterns[6]))) return `Halaman ${m[1]}/${m[2]}`;
      if ((m = key.match(dynamicPatterns[7]))) return `${m[1]} perubahan dicatat pada riwayat`;
    }
    const translated = target === "zh" ? (translations[key] || key) : (reverse[key] || key);
    if (translated === key) return value;
    const lead = String(value).match(/^\s*/)?.[0] || "";
    const tail = String(value).match(/\s*$/)?.[0] || "";
    return lead + translated + tail;
  }
  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (!parent || parent.closest("script,style,textarea,pre,code,[data-no-translate]")) return;
      if (!Object.prototype.hasOwnProperty.call(node, "__wtOriginalText")) node.__wtOriginalText = node.nodeValue;
      if (language !== "zh") {
        if (node.nodeValue !== node.__wtOriginalText) node.nodeValue = node.__wtOriginalText;
      } else {
        const newText = translateText(node.nodeValue);
        if (newText !== node.nodeValue) node.nodeValue = newText;
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node;
      if (el.matches("input,select,option,button")) {
        ["placeholder","title","aria-label"].forEach(attr => {
          if (el.hasAttribute(attr)) el.setAttribute(attr, translateText(el.getAttribute(attr)));
        });
      } else {
        ["title","aria-label"].forEach(attr => {
          if (el.hasAttribute(attr)) el.setAttribute(attr, translateText(el.getAttribute(attr)));
        });
      }
      if (el.matches("input[type=button],input[type=submit]") && el.hasAttribute("value")) {
        el.setAttribute("value", translateText(el.getAttribute("value")));
      }
    }
  }
  function translateTree(root = document.body) {
    if (!root) return;
    translateNode(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateNode(node);
    if (root.querySelectorAll) root.querySelectorAll("[placeholder],[title],[aria-label]").forEach(translateNode);
  }
  function addLanguageControl() {
    if (!document.documentElement) return;
    const existing = document.getElementById("wt-language-switch");
    if (existing) {
      existing.querySelectorAll("button[data-lang]").forEach(button => {
        if (button.dataset.wtBound === "1") return;
        button.dataset.wtBound = "1";
        button.type = "button";
        button.addEventListener("click", event => {
          event.preventDefault();
          event.stopPropagation();
          setLanguage(button.dataset.lang);
        });
      });
      return;
    }
    const wrap = document.createElement("div");
    wrap.id = "wt-language-switch";
    wrap.setAttribute("data-no-translate", "");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Pilih bahasa");
    wrap.style.cssText = "position:fixed!important;left:50%!important;top:12px!important;right:auto!important;bottom:auto!important;transform:translateX(-50%)!important;z-index:2147483647!important;background:#ffffff!important;border:1px solid #cfd5df!important;border-radius:28px!important;padding:5px!important;box-shadow:0 4px 18px rgba(0,0,0,.28)!important;display:flex!important;flex-direction:row!important;gap:6px!important;align-items:center!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;isolation:isolate!important";
    [["id","🇮🇩","Bahasa Indonesia"],["zh","🇨🇳","简体中文"]].forEach(([code,flag,label]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = flag;
      button.title = label;
      button.setAttribute("aria-label", label);
      button.dataset.lang = code;
      button.style.cssText = "appearance:none!important;-webkit-appearance:none!important;width:42px!important;height:42px!important;min-width:42px!important;min-height:42px!important;border:0!important;border-radius:50%!important;padding:0!important;margin:0!important;display:flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;font-family:Arial,sans-serif!important;font-size:25px!important;line-height:1!important;background:" + (language === code ? "#c9000b" : "#eef1f5") + "!important;color:#111!important;opacity:1!important;visibility:visible!important;box-shadow:" + (language === code ? "0 1px 5px #0003" : "none") + "!important";
      button.addEventListener("click", () => setLanguage(code));
      wrap.appendChild(button);
    });
    (document.body || document.documentElement).appendChild(wrap);
  }
  function setLanguage(next) {
    language = next === "zh" ? "zh" : "id";
    try { localStorage.setItem(KEY, language); } catch (_) {}
    document.documentElement.lang = language === "zh" ? "zh-CN" : "id";
    document.documentElement.dataset.language = language;
    document.title = translateText(originalTitle);
    const control = document.getElementById("wt-language-switch");
    if (control) control.remove();
    // Revert known translations before applying the selected language.
    translateTree(document.body);
    addLanguageControl();
    translateTree(document.body);
    if (typeof window.wtLanguageChanged === "function") window.wtLanguageChanged(language);
    document.dispatchEvent(new CustomEvent("wt-language-change", {detail:{language}}));
  }
  function patchXlsx() {
    const XLSX = window.XLSX;
    if (!XLSX || !XLSX.utils || XLSX.utils.__wtI18nPatched) return;
    const utils = XLSX.utils;
    ["table_to_sheet","table_to_book"].forEach(name => {
      if (typeof utils[name] !== "function") return;
      const original = utils[name];
      utils[name] = function(table, ...args) {
        if (table && table.cloneNode) {
          table = table.cloneNode(true);
          translateTree(table);
        }
        return original.call(this, table, ...args);
      };
    });
    ["aoa_to_sheet","aoa_to_book"].forEach(name => {
      if (typeof utils[name] !== "function") return;
      const original = utils[name];
      utils[name] = function(data, ...args) {
        if (Array.isArray(data)) data = data.map(row => Array.isArray(row) ? row.map(cell => typeof cell === "string" ? translateText(cell) : cell) : row);
        return original.call(this, data, ...args);
      };
    });
    if (typeof utils.json_to_sheet === "function") {
      const original = utils.json_to_sheet;
      utils.json_to_sheet = function(data, ...args) {
        if (Array.isArray(data)) data = data.map(row => {
          if (!row || typeof row !== "object") return row;
          return Object.fromEntries(Object.entries(row).map(([k,v]) => [translateText(k), typeof v === "string" ? translateText(v) : v]));
        });
        return original.call(this, data, ...args);
      };
    }
    utils.__wtI18nPatched = true;
  }
  function init() {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "id";
    document.title = translateText(document.title);
    document.documentElement.dataset.language = language;
    addLanguageControl();
    // Tangani pilihan bahasa secara delegated pada fase capture agar tetap bekerja
    // untuk tombol yang sudah ada di HTML maupun tombol yang dibuat ulang.
    document.addEventListener("click", event => {
      const target = event.target && event.target.closest
        ? event.target.closest("#wt-language-switch [data-lang]") : null;
      if (!target) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      setLanguage(target.dataset.lang);
    }, true);
    translateTree(document.body);
    const observer = new MutationObserver(records => records.forEach(record => {
      record.addedNodes.forEach(node => { if (node.nodeType === 1 || node.nodeType === 3) translateTree(node); });
    }));
    observer.observe(document.body, {childList:true,subtree:true});
    patchXlsx();
    // Excel libraries are often loaded later by page-specific scripts.
    const originalAppend = document.head.appendChild.bind(document.head);
    document.head.appendChild = function(node) {
      const result = originalAppend(node);
      if (node && node.tagName === "SCRIPT") node.addEventListener("load", patchXlsx, {once:true});
      return result;
    };
    window.wtSetLanguage = setLanguage;
    window.wtTranslate = translateText;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();