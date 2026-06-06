export const defaultData = {
  personal: {
    name: "Muhammi Dzaky Putra Linsa",
    title: "Full-Stack Developer | Mobile App Developer | AI & IoT Enthusiast",
    email: "mdzakyputra16@gmail.com",
    phone: "+62 812-3456-7890", // Prefilled with a standard format that the user can edit
    github: "https://github.com/Dzee-Dev",
    linkedin: "linkedin.com/in/muhammidzakyputralinsa",
    website: "https://alhidayah-cibugang.my.id"
  },
  profile: "Saya adalah pengembang perangkat lunak yang berfokus pada pembuatan produk digital berbasis web, mobile, AI, dan IoT. Portofolio ini menampilkan proyek yang paling relevan untuk Apple Developer Academy: kemampuan membangun produk, memahami kebutuhan pengguna, merancang pengalaman digital, mengintegrasikan backend, dan melakukan deployment.",
  strengths: [
    {
      title: "Product Development",
      description: "Membangun aplikasi dari ide, database, API, antarmuka pengguna, hingga deployment."
    },
    {
      title: "Mobile & Web Engineering",
      description: "Pengalaman Flutter, Android, React, Next.js, Laravel, Django, dan REST API."
    },
    {
      title: "AI, IoT & Automation",
      description: "Eksperimen backend AI, monitoring sensor, Firebase, ESP32, dan dashboard real-time."
    },
    {
      title: "User-Centered Thinking",
      description: "Membuat sistem untuk sekolah, pariwisata, absensi, monitoring, dan kebutuhan operasional nyata."
    }
  ],
  techStack: [
    { category: "Web & Core", skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5/CSS3"] },
    { category: "Backend & Systems", skills: ["Laravel", "Django", "Python", "PHP", "REST API"] },
    { category: "Mobile Apps", skills: ["Flutter", "Android (Java/Kotlin)"] },
    { category: "Cloud & Databases", skills: ["Firebase", "MySQL", "SQLite"] },
    { category: "Hardware & DevOps", skills: ["ESP32 / C++", "Git & GitHub", "Vercel Deployment"] }
  ],
  projects: [
    {
      id: "proj-1",
      name: "Website Yayasan / Sekolah Al-Hidayah Cibugang",
      type: "Web Project",
      link: "https://alhidayah-cibugang.my.id",
      overview: "Mengembangkan website informasi sekolah/yayasan dengan fokus pada kebutuhan publikasi, profil lembaga, halaman informasi, galeri, pendaftaran/PPDB, dan akses cepat bagi calon siswa atau wali murid.",
      value: "Menunjukkan kemampuan membangun produk web untuk institusi pendidikan dengan struktur informasi yang jelas, navigasi praktis, dan orientasi kebutuhan pengguna.",
      techStack: "Laravel / PHP, Web Frontend, Database, Deployment"
    },
    {
      id: "proj-2",
      name: "Racer Robotik Serang",
      type: "GitHub Repository",
      link: "https://github.com/Dzee-Dev/racer-robotik-serang",
      overview: "Proyek berbasis TypeScript yang dipilih sebagai portofolio karena menunjukkan kemampuan frontend modern, struktur komponen, dan pengembangan aplikasi web dengan pendekatan yang lebih baru.",
      value: "Relevan untuk Apple Developer Academy karena menunjukkan inisiatif membangun aplikasi interaktif dan kesiapan menggunakan teknologi modern.",
      techStack: "TypeScript, Web App Development, UI Engineering"
    },
    {
      id: "proj-3",
      name: "Backend AI",
      type: "GitHub Repository",
      link: "https://github.com/Dzee-Dev/backend-ai",
      overview: "Eksperimen backend berbasis Python untuk kebutuhan AI, integrasi logic server-side, dan pengolahan fitur cerdas dalam aplikasi.",
      value: "Menunjukkan ketertarikan pada AI dan kemampuan menghubungkan model/logic berbasis Python dengan aplikasi nyata.",
      techStack: "Python, Backend, AI Exploration, API"
    },
    {
      id: "proj-4",
      name: "Wisata Bahari Lampung",
      type: "Deployed Web Project",
      link: "https://github.com/Dzee-Dev/wisata-bahari-lampung",
      overview: "Website promosi pariwisata untuk memperkenalkan layanan tour guide dan destinasi wisata bahari Lampung dengan tampilan responsif, animasi, optimasi gambar, dan tombol booking.",
      value: "Membuktikan kemampuan menggabungkan storytelling, UI/UX, kebutuhan bisnis, dan deployment web untuk produk promosi digital.",
      techStack: "React, JavaScript, Tailwind CSS, Vercel, SEO"
    },
    {
      id: "proj-5",
      name: "Gallery UI Component",
      type: "GitHub Repository",
      link: "https://github.com/Dzee-Dev/Gallery",
      overview: "Proyek antarmuka galeri berbasis TypeScript untuk menampilkan konten visual secara rapi, responsif, dan mudah diakses pengguna.",
      value: "Menunjukkan kemampuan membuat pengalaman visual yang bersih dan terstruktur, penting untuk pengembangan produk digital yang user-friendly.",
      techStack: "TypeScript, Frontend, Responsive UI"
    },
    {
      id: "proj-6",
      name: "Smart Home Monitoring",
      type: "GitHub Repository",
      link: "https://github.com/Dzee-Dev/smart-home-monitor",
      overview: "Sistem pemantauan suhu, kelembaban, dan gas menggunakan sensor dan mikrokontroler, dilengkapi integrasi API dan visualisasi data historis pada dashboard/mobile app.",
      value: "Menunjukkan kemampuan menghubungkan hardware, backend, dan antarmuka pengguna untuk menyelesaikan kebutuhan monitoring real-time.",
      techStack: "ESP32, C++, PHP API, MySQL, Flutter, Charting"
    },
    {
      id: "proj-7",
      name: "Aplikasi Absensi QR Code",
      type: "Android Project",
      link: "https://github.com/Dzee-Dev",
      overview: "Aplikasi absensi Android menggunakan pemindaian QR code, autentikasi pengguna, validasi data, dan penyimpanan absensi ke Firebase.",
      value: "Menunjukkan kemampuan membangun aplikasi mobile dengan alur pengguna yang jelas, validasi data, dan integrasi cloud database.",
      techStack: "Android, Java/Kotlin, Firebase Auth, Firebase Realtime Database, QR Scanner"
    },
    {
      id: "proj-8",
      name: "To-Do Project",
      type: "GitHub Repository",
      link: "https://github.com/Dzee-Dev/to-do-project",
      overview: "Aplikasi manajemen tugas berbasis Python/Django dengan fitur CRUD, autentikasi, deadline/reminder, statistik mingguan, dan mode gelap/terang.",
      value: "Menunjukkan pemahaman terhadap CRUD, autentikasi, visualisasi data, dan fitur produktivitas berbasis kebutuhan pengguna.",
      techStack: "Python, Django, Bootstrap, SQLite/MySQL, Chart.js"
    }
  ],
  whyFit: [
    {
      concept: "Creativity",
      description: "Membangun produk dengan tampilan modern, animasi, dan pengalaman pengguna yang jelas."
    },
    {
      concept: "Coding & Problem Solving",
      description: "Mengembangkan frontend, backend, API, database, integrasi cloud, dan debugging error."
    },
    {
      concept: "Collaboration Potential",
      description: "Proyek untuk institusi/sekolah, UMKM/pariwisata, dan kebutuhan operasional menunjukkan kesiapan bekerja pada masalah nyata."
    },
    {
      concept: "Growth Mindset",
      description: "Eksplorasi lintas bidang: web, mobile, AI, IoT, Firebase, dan deployment."
    }
  ]
};
