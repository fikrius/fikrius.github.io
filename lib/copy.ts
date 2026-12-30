// Every sentence on the page, in both languages. Keep the two in step.

export type Lang = "en" | "id";

const en = {
  chapters: "Chapters",
  language: "Language",
  offWork: "Off work",
  contactNav: "Contact",

  lead: "Software engineer from Klaten, Central Java. I build and look after the backends behind online orders, payments and vendor invoices.",
  open: "Open to remote, freelance and full-time work.",
  cv: "Download CV",
  note: "The cloth is lurik, the striped weave Klaten is known for. Every thread is a tool I have worked with. Scroll, and it is woven again from the first one.",
  portraitAlt: "Fikri Ahmadi, smiling, in a buttoned shirt",

  study: {
    title: "Informatics at Universitas Islam Indonesia",
    when: "Yogyakarta, 2016 to January 2021",
    body: "A bachelor’s degree in informatics engineering, specialising in information systems. I finished with a GPA of 3.54 out of 4.00, and I was already taking client work before I did.",
  },
  press: {
    title: "Writing",
    body: "While I was studying I joined LPM Profesi, the student press of UII’s Faculty of Industrial Technology, and wrote for its site,",
    alt: "Members of LPM Profesi holding the group’s banner",
  },
  freelance: {
    title: "Freelance backend developer",
    when: "Remote, 2019 to 2023",
    body: "I built Laravel applications and REST APIs for clients, from working out what they needed through to delivery.",
    list: [
      "A voter-mapping system for Pilkades, the elections for village heads.",
      "A school health-screening reporting system for the Yogyakarta Health Department.",
      "A tourism website with its own content management system.",
    ],
  },
  k24: {
    title: "Software engineer, K24Klik",
    when: "Yogyakarta, March 2021 to January 2026",
    body: "Almost five years on e-commerce backends, in PHP and Go. I built features and APIs, connected the shop to the services around it, and made it faster.",
    badgeAlt: "Fikri Ahmadi’s K24Klik staff card, with the title Software Engineer",
    queueTitle: "Taking slow work out of the request",
    queueBody:
      "Some API responses took about three seconds because heavy work ran while the shopper waited. I moved that work into a Redis queue, and the response came down to about 300 milliseconds.",
    payTitle: "Getting orders paid and delivered",
    payBody:
      "I integrated Midtrans, DOKU, DANA, ShopeePay, QRIS, GoPay, BCA and OVO, along with courier services and marketplace APIs.",
    safeTitle: "Keeping it quick and safe",
    safeList: [
      "Tuned SQL queries and added Redis caching to take load off the database.",
      "Raised the product page’s PageSpeed score from 40 to 80.",
      "Built and maintained JWT login and token-based access for internal and external APIs.",
      "Tested our own systems with Burp Suite and SQLMap, and fixed what external penetration testers found.",
      "Wrote Python scripts that took over repetitive data work.",
    ],
  },
  demo: {
    before: "Before, the shopper waits for all the work",
    beforeTime: "3 s",
    after: "After, a queue worker finishes it in the background",
    afterTime: "0.3 s",
    send: "Send a request",
    sending: "Sending",
    again: "Send it again",
    caption:
      "Plays at real speed. Response times are the approximate figures I measured; the length of the background work is illustrative.",
  },
  lecture: {
    title: "Back at my university, teaching",
    body: "On 5 July 2022 I gave a public lecture for the application development course: what the SOLID principles mean, and how they hold up in real projects. About 200 students and lecturers joined, a year after I graduated from the same department.",
    watch: "Watch the lecture on YouTube",
    alt: "Announcement for the public lecture Prinsip SOLID: Konsep dan Implementasi di Dunia Industri, Universitas Islam Indonesia, 5 July 2022, with Fikri Ahmadi as the speaker",
  },
  team: {
    title: "The team",
    body: "The people I worked with at K24Klik, in the Yogyakarta office.",
    alt: "The K24Klik team gathered behind their desks, waving and posing for the camera",
  },
  akhdani: {
    title: "Fullstack developer, Akhdani Reka Solusi",
    when: "Yogyakarta, January 2026 to now",
    body: "A new stack, and projects for PLN and Pertamina. I build enterprise features with ASP.NET Core behind and Next.js in front, including the notification workflows that keep systems and people in step.",
    more: "I also trace defects, assess security risks and ship the fixes.",
  },
  tools: {
    title: "Everything I work with",
    areas: ["Languages", "Frameworks", "Data", "Testing", "Delivery"],
    courses: "Courses along the way",
  },
  reading: {
    title: "Reading",
    body: "Away from work I read. Often it is still about software, and this is the stack on my desk.",
    alt: "Five software books stacked on a desk",
    and: "and",
  },
  football: {
    title: "Football",
    body: "And when I have been sitting for too long, I play football.",
    alt: "Fikri Ahmadi on the pitch, about to reach the ball",
  },
  contact: {
    title: "Have something to build? Write to me.",
    open: "I am looking for remote, freelance or full-time work.",
    speak: "I speak Indonesian and English.",
  },
};

export type Copy = typeof en;

const id: Copy = {
  chapters: "Bab",
  language: "Bahasa",
  offWork: "Di luar kerja",
  contactNav: "Kontak",

  lead: "Software engineer dari Klaten, Jawa Tengah. Saya membangun dan merawat backend di balik pesanan online, pembayaran, dan invoice vendor.",
  open: "Terbuka untuk kerja remote, freelance, dan full-time.",
  cv: "Unduh CV",
  note: "Kain ini adalah lurik, tenun bergaris khas Klaten. Setiap benangnya adalah tool yang pernah saya pakai. Gulir ke bawah, dan kain ini ditenun lagi dari benang pertama.",
  portraitAlt: "Fikri Ahmadi tersenyum, mengenakan kemeja",

  study: {
    title: "Informatika di Universitas Islam Indonesia",
    when: "Yogyakarta, 2016 sampai Januari 2021",
    body: "Sarjana Teknik Informatika dengan konsentrasi sistem informasi. Saya lulus dengan IPK 3,54 dari 4,00, dan sudah mengerjakan proyek klien sebelum wisuda.",
  },
  press: {
    title: "Menulis",
    body: "Semasa kuliah saya bergabung dengan LPM Profesi, lembaga pers mahasiswa Fakultas Teknologi Industri UII, dan menulis untuk situsnya,",
    alt: "Anggota LPM Profesi memegang spanduk lembaga",
  },
  freelance: {
    title: "Backend developer freelance",
    when: "Remote, 2019 sampai 2023",
    body: "Saya membangun aplikasi Laravel dan REST API untuk klien, dari menggali kebutuhan mereka sampai serah terima.",
    list: [
      "Sistem pemetaan pemilih untuk Pilkades.",
      "Sistem pelaporan skrining kesehatan sekolah untuk Dinas Kesehatan Yogyakarta.",
      "Situs pariwisata dengan CMS sendiri.",
    ],
  },
  k24: {
    title: "Software engineer, K24Klik",
    when: "Yogyakarta, Maret 2021 sampai Januari 2026",
    body: "Hampir lima tahun mengerjakan backend e-commerce dengan PHP dan Go. Saya membangun fitur dan API, menghubungkan toko dengan layanan di sekitarnya, dan membuatnya lebih cepat.",
    badgeAlt: "Kartu karyawan K24Klik milik Fikri Ahmadi dengan jabatan Software Engineer",
    queueTitle: "Memindahkan proses berat dari request",
    queueBody:
      "Beberapa respons API butuh sekitar tiga detik karena proses berat berjalan selagi pembeli menunggu. Saya memindahkan proses itu ke antrean Redis, dan waktu responsnya turun menjadi sekitar 300 milidetik.",
    payTitle: "Memastikan pesanan terbayar dan terkirim",
    payBody:
      "Saya mengintegrasikan Midtrans, DOKU, DANA, ShopeePay, QRIS, GoPay, BCA, dan OVO, juga layanan kurir dan API marketplace.",
    safeTitle: "Menjaganya tetap cepat dan aman",
    safeList: [
      "Mengoptimalkan query SQL dan menambahkan cache Redis untuk meringankan beban database.",
      "Menaikkan skor PageSpeed halaman produk dari 40 menjadi 80.",
      "Membangun dan merawat login JWT serta akses berbasis token untuk API internal dan eksternal.",
      "Menguji sistem kami sendiri dengan Burp Suite dan SQLMap, lalu memperbaiki temuan penetration tester eksternal.",
      "Menulis skrip Python yang mengambil alih pekerjaan data yang berulang.",
    ],
  },
  demo: {
    before: "Sebelum, pembeli menunggu semua proses selesai",
    beforeTime: "3 dtk",
    after: "Sesudah, queue worker menyelesaikannya di latar belakang",
    afterTime: "0,3 dtk",
    send: "Kirim request",
    sending: "Mengirim",
    again: "Kirim lagi",
    caption:
      "Diputar dengan kecepatan asli. Waktu respons adalah angka perkiraan yang saya ukur; lama proses di latar belakang hanya ilustrasi.",
  },
  lecture: {
    title: "Kembali ke kampus, untuk mengajar",
    body: "Pada 5 Juli 2022 saya mengisi kuliah umum untuk mata kuliah Fundamen Pengembangan Aplikasi: apa arti prinsip SOLID dan bagaimana penerapannya di proyek nyata. Sekitar 200 mahasiswa dan dosen hadir, setahun setelah saya lulus dari jurusan yang sama.",
    watch: "Tonton kuliahnya di YouTube",
    alt: "Poster kuliah umum Prinsip SOLID: Konsep dan Implementasi di Dunia Industri, Universitas Islam Indonesia, 5 Juli 2022, dengan pembicara Fikri Ahmadi",
  },
  team: {
    title: "Tim",
    body: "Orang-orang yang bekerja bersama saya di K24Klik, di kantor Yogyakarta.",
    alt: "Tim K24Klik berkumpul di belakang meja kerja dan berpose ke kamera",
  },
  akhdani: {
    title: "Fullstack developer, Akhdani Reka Solusi",
    when: "Yogyakarta, Januari 2026 sampai sekarang",
    body: "Stack baru, dengan proyek untuk PLN dan Pertamina. Saya membangun fitur enterprise dengan ASP.NET Core di backend dan Next.js di frontend, termasuk alur notifikasi yang menjaga sistem dan penggunanya tetap selaras.",
    more: "Saya juga menelusuri bug, menilai risiko keamanan, dan merilis perbaikannya.",
  },
  tools: {
    title: "Semua yang saya pakai",
    areas: ["Bahasa", "Framework", "Data", "Pengujian", "Rilis"],
    courses: "Kursus yang pernah saya ikuti",
  },
  reading: {
    title: "Membaca",
    body: "Di luar kerja saya membaca. Sering kali masih tentang software, dan inilah tumpukan buku di meja saya.",
    alt: "Lima buku tentang software bertumpuk di atas meja",
    and: "dan",
  },
  football: {
    title: "Sepak bola",
    body: "Dan kalau sudah terlalu lama duduk, saya main bola.",
    alt: "Fikri Ahmadi di lapangan, hendak menjangkau bola",
  },
  contact: {
    title: "Ada yang ingin dibangun? Hubungi saya.",
    open: "Saya mencari pekerjaan remote, freelance, atau full-time.",
    speak: "Saya berbahasa Indonesia dan Inggris.",
  },
};

export const copy: Record<Lang, Copy> = { en, id };
