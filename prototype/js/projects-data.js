/* ==========================================================================
   Structured Portfolio Data: Yoga Setyawan Purwanto
   ========================================================================== */

window.PORTFOLIO_DATA = {
  projects: [
    {
      id: 'vetra',
      name: 'Vetra',
      subtitle: 'Atelier Garage Vehicle Care Suite',
      year: '2026',
      category: 'mobile',
      categoryLabel: 'Mobile & Fullstack',
      featured: true,
      logo: 'assets/brands/vetra.svg',
      summary:
        'Aplikasi manajemen perawatan sepeda motor, mobil, hybrid, dan kendaraan listrik secara offline-first dengan Flutter, Kotlin Native GPS Foreground Service, FastAPI, PostgreSQL 16, dan Astro 5.',
      stack: ['Flutter', 'Drift SQLite', 'Kotlin Native', 'FastAPI', 'PostgreSQL 16', 'ML Kit OCR', 'Astro 5'],
      highlights: [
        '11 pure domain engines: dual-interval odometer & waktu, Smart Prediction servis, service replay, serta analitik konsumsi BBM.',
        'Kotlin Native Android Foreground GPS Service untuk pelacakan perjalanan akurat plus Android Home Screen Widget.',
        'Backend FastAPI + SQLAlchemy 2.0 + Alembic dengan 33 tabel PostgreSQL 16 terisolasi per pengguna dan Pytest suite.',
        'Pipeline rilis signed APK/AAB mandiri, website Astro 5 (10 halaman), dan pengujian Playwright E2E.'
      ],
      stageScreens: [
        { label: 'Garasi Gelap', main: 'assets/screens/vetra-garage-dark.png', left: 'assets/screens/vetra-component-map.png', right: 'assets/screens/vetra-gps.png' },
        { label: 'Garasi Terang', main: 'assets/screens/vetra-garage-light.png', left: 'assets/screens/vetra-garage-dark.png', right: 'assets/screens/vetra-component-map.png' },
        { label: 'Peta Komponen', main: 'assets/screens/vetra-component-map.png', left: 'assets/screens/vetra-garage-light.png', right: 'assets/screens/vetra-gps.png' },
        { label: 'Live GPS Trip', main: 'assets/screens/vetra-gps.png', left: 'assets/screens/vetra-garage-dark.png', right: 'assets/screens/vetra-garage-light.png' }
      ],
      screenshots: [
        { src: 'assets/screens/vetra-garage-dark.png', alt: 'Vetra Garage Dark Mode' },
        { src: 'assets/screens/vetra-garage-light.png', alt: 'Vetra Garage Light Mode' },
        { src: 'assets/screens/vetra-component-map.png', alt: 'Vetra Component Health Map' },
        { src: 'assets/screens/vetra-gps.png', alt: 'Vetra Live GPS Trip Tracking' }
      ],
      links: [
        { label: 'Website Resmi', url: 'https://vpshub.my.id/vetra/', icon: 'globe' },
        { label: 'Unduh APK v1.0.0', url: 'https://vpshub.my.id/vetra-api/api/v1/releases/1.0.0/download', icon: 'download' },
        { label: 'OpenAPI Docs', url: 'https://vpshub.my.id/vetra-api/docs', icon: 'file-code' }
      ]
    },
    {
      id: 'nomi',
      name: 'Nomi',
      subtitle: 'Personal Finance Tracker (Morning Mist)',
      year: '2026',
      category: 'mobile',
      categoryLabel: 'Mobile & Fullstack',
      featured: true,
      logo: 'assets/brands/nomi.svg',
      summary:
        'Pencatat keuangan pribadi full-stack (v1.1.0+2) dengan identitas visual Morning Mist, pemindaian struk Google ML Kit OCR, multi-rekening kartu fisik, FastAPI, dan portal distribusi Astro.',
      stack: ['Flutter', 'SQLite Offline-First', 'Google ML Kit OCR', 'FL Chart', 'FastAPI', 'PostgreSQL', 'Astro'],
      highlights: [
        'Offline-first SQLite dengan sinkronisasi Google Sign-In ke backend FastAPI + SQLAlchemy 2.0 + Alembic.',
        'Pemindaian nota otomatis berbasis Google ML Kit OCR langsung di perangkat untuk percepat input transaksi.',
        'Visualisasi dompet Stacked-Card, anggaran bulanan, target tabungan, cicilan, dan grafik FL Chart.',
        'Automasi release.sh dengan signed Android APK/AAB, checksum SHA-256, dan portal nomiapp.my.id.'
      ],
      stageScreens: [
        { label: 'Beranda Terang', main: 'assets/screens/nomi-beranda-light.webp', left: 'assets/screens/nomi-rekening.webp', right: 'assets/screens/nomi-ocr.webp' },
        { label: 'Beranda Gelap', main: 'assets/screens/nomi-beranda-dark.webp', left: 'assets/screens/nomi-beranda-light.webp', right: 'assets/screens/nomi-rekening.webp' },
        { label: 'Dompet Kartu', main: 'assets/screens/nomi-rekening.webp', left: 'assets/screens/nomi-beranda-dark.webp', right: 'assets/screens/nomi-ocr.webp' },
        { label: 'Scan Nota OCR', main: 'assets/screens/nomi-ocr.webp', left: 'assets/screens/nomi-beranda-light.webp', right: 'assets/screens/nomi-beranda-dark.webp' }
      ],
      screenshots: [
        { src: 'assets/screens/nomi-beranda-light.webp', alt: 'Nomi Beranda Morning Mist Light' },
        { src: 'assets/screens/nomi-beranda-dark.webp', alt: 'Nomi Beranda Dark Mode' },
        { src: 'assets/screens/nomi-rekening.webp', alt: 'Nomi Rekening Stacked Card' },
        { src: 'assets/screens/nomi-ocr.webp', alt: 'Nomi Scan Nota OCR Review' }
      ],
      links: [
        { label: 'Website Produksi', url: 'https://nomiapp.my.id', icon: 'globe' },
        { label: 'GitHub Mobile', url: 'https://github.com/grsll/NomiApp', icon: 'github' },
        { label: 'GitHub Web', url: 'https://github.com/grsll/NomiWeb', icon: 'code-2' }
      ]
    },
    {
      id: 'kivlo',
      name: 'Kivlo',
      subtitle: 'All-in-One Digital Marketplace Platform',
      year: '2026',
      category: 'web',
      categoryLabel: 'Fullstack Web & FinTech',
      featured: true,
      logo: 'assets/brands/kivlo.svg',
      summary:
        'Marketplace digital all-in-one (Top Up Game, Aplikasi Premium, Pulsa/Data, Gift Card, PPOB, dan Kivlo AI Gateway) berbasis Next.js 15, NestJS 11, 61 tabel PostgreSQL 16, dan BullMQ.',
      stack: ['Next.js 15', 'NestJS 11', 'Prisma 6', 'PostgreSQL 16', 'Redis 7', 'BullMQ', 'Docker Compose'],
      highlights: [
        'Arsitektur modular monolith NestJS 11 dengan 61 tabel PostgreSQL 16, immutable ledger, dan 6 fulfillment state machine.',
        'Adapter pembayaran (Midtrans, QRIS Rp0 surcharge) dan smart supplier routing (Digiflazz Buyer API) via BullMQ worker.',
        'Keamanan aplikasi: scrypt password hashing, enkripsi AES-256-GCM, proteksi CSRF, RBAC, dan 2FA TOTP.',
        '21 skenario pengujian E2E & Browser QA dengan lingkungan staging Docker terisolasi di vpshub.my.id/kivlo.'
      ],
      stageViews: [
        {
          label: 'Storefront',
          img: 'assets/screens/kivlo-marketplace.webp',
          layers: [
            { title: 'Next.js 15 App Router', desc: 'Storefront katalog produk digital (Top Up Game, Aplikasi Premium, Pulsa/Data, Gift Card, PPOB) dengan performa server-side.' },
            { title: 'Midtrans & QRIS Rp0 Surcharge', desc: 'Adapter pembayaran modular dengan pemisahan kalkulasi biaya bersih dan status transaksi real-time.' }
          ]
        },
        {
          label: 'Ledger & Queue',
          img: 'assets/screens/kivlo-marketplace.webp',
          layers: [
            { title: '61 Tabel PostgreSQL 16 + Prisma 6', desc: 'Skema database modular monolith NestJS 11 dengan immutable ledger dan isolasi finansial yang ketat.' },
            { title: 'Redis 7 + BullMQ Fulfillment', desc: 'State machine 6 tahap dan smart routing ke Digiflazz Buyer API dengan retry otomatis terkontrol.' }
          ]
        },
        {
          label: 'AI & Security',
          img: 'assets/screens/kivlo-ai-chip.webp',
          layers: [
            { title: 'Kivlo AI Gateway Core', desc: 'Fondasi routing layanan AI terukur dengan pencatatan kuota, billing, dan audit log terpusat.' },
            { title: 'scrypt + AES-256-GCM + 2FA TOTP', desc: 'Enkripsi kredensial supplier, RBAC admin, proteksi CSRF, anti-IDOR, dan 21 skenario uji E2E QA.' }
          ]
        }
      ],
      screenshots: [
        { src: 'assets/screens/kivlo-marketplace.webp', alt: 'Kivlo 3D Marketplace Visual' },
        { src: 'assets/screens/kivlo-ai-chip.webp', alt: 'Kivlo AI Gateway Architecture' }
      ],
      links: [
        { label: 'Storefront Staging', url: 'https://vpshub.my.id/kivlo', icon: 'globe' },
        { label: 'Admin Staging', url: 'https://vpshub.my.id/kivlo/admin', icon: 'shield-check' },
        { label: 'API Health', url: 'https://vpshub.my.id/kivlo-api/api/health', icon: 'activity' }
      ]
    },
    {
      id: 'noxint',
      name: 'Noxint',
      subtitle: 'Modular OSINT Research CLI & Textual TUI',
      year: '2026',
      category: 'security',
      categoryLabel: 'OSINT & Research Tooling',
      featured: true,
      logo: null,
      icon: 'radar',
      summary:
        'Perangkat riset data terbuka berbasis Python CLI dan Textual TUI dengan pengecekan lintas 109+ platform publik, lookup prefix operator lokal, audit DNS/TLS domain, dan ekspor laporan terstruktur.',
      stack: ['Python', 'Textual TUI', 'Async HTTPX', 'SQLite Cache', 'Rich Console', 'Mermaid Graph'],
      highlights: [
        'Arsitektur modular dengan pengecekan konkuren 109+ sumber publik disertai klasifikasi status transparan dan cache SQLite.',
        'Lookup prefix operator telekomunikasi Indonesia offline (2.378 entri HLR), validasi format E.164, dan sumber data eksplisit.',
        'Audit konfigurasi DNS (A, AAAA, MX, TXT, SPF, DMARC), inspeksi sertifikat TLS, RDAP, serta metadata EXIF foto.',
        'Antarmuka interaktif Textual TUI, pelacakan perubahan antar-sesi (diff), dan ekspor laporan JSON, Markdown, HTML, serta Mermaid.'
      ],
      stageRuns: [
        {
          label: 'Domain & TLS',
          cmd: 'noxint domain example.com --report html',
          lines: [
            '[engine] Loading async DNS & RDAP resolver (workers=16)',
            '[dns]    A / AAAA / MX / NS records verified | SPF & DMARC active',
            '[tls]    Certificate valid | TLS 1.3 | Issuer & SAN chain parsed',
            '[cache]  Snapshot saved to .workdir/cache/noxint.db (0 diffs)',
            '[export] Structured report generated -> reports/example_com.html'
          ]
        },
        {
          label: 'Multi-Source',
          cmd: 'noxint user sample_handle --workers 24',
          lines: [
            '[engine] Querying 109 public profile endpoints concurrently',
            '[verify] Strict HTTP status & response-body marker matching enabled',
            '[cache]  Comparing against previous SQLite run for NEW/GONE delta',
            '[tui]    Interactive filter table ready (JSON / Markdown / Obsidian)'
          ]
        },
        {
          label: 'Case Graph',
          cmd: 'noxint case workspace_audit --export mermaid',
          lines: [
            '[graph]  Correlating verified public entities and DNS attributes',
            '[source] All data origins explicitly tagged (no guessed values)',
            '[export] Mermaid relation diagram & summary report written cleanly'
          ]
        }
      ],
      screenshots: [],
      links: [
        { label: 'Profil GitHub', url: 'https://github.com/grsll', icon: 'github' }
      ]
    },
    {
      id: 'vulnex',
      name: 'Vulnex v3.0',
      subtitle: 'Modular Web Security Assessment Engine',
      year: '2026',
      category: 'security',
      categoryLabel: 'Security Audit & Automation',
      featured: true,
      logo: null,
      icon: 'shield-check',
      summary:
        'Platform audit keamanan web modular (20+ engine Python) untuk pengujian berizin dengan Textual TUI, deteksi stack adaptif, analisis arsip URL, filter ML pure-Python, dan ekspor SARIF 2.1.0.',
      stack: ['Python Async', 'Textual TUI', 'Playwright SPA', 'Pure-Python ML', 'SQLite History', 'SARIF 2.1.0'],
      highlights: [
        '20+ modul pemeriksaan konfigurasi header, TLS/cipher, endpoint API, otorisasi, serta deteksi stack adaptif dengan mode read-only (--safe).',
        'Pure-Python ML Engine tanpa dependency berat: Naive Bayes classifier, Welford Z-score anomaly detector, dan deteksi entropi secret.',
        'Integrasi checkpoint (--resume), riwayat diff di SQLite, impor format HAR, dan aturan deteksi deklaratif berbasis template YAML/JSON.',
        'Ekspor laporan audit siap CI/CD dalam format SARIF 2.1.0, HTML deliverable, Markdown, dan JSON.'
      ],
      stageRuns: [
        {
          label: 'Safe Audit',
          cmd: 'vulnex https://staging.app.local --safe --tui',
          lines: [
            '[init]   Vulnex v3.0 | Mode: Read-Only Safe Assessment',
            '[stack]  Adaptive fingerprint: Nginx + REST API + SPA Frontend',
            '[tls]    TLS 1.3 cipher suite & security headers audited',
            '[ml]     Pure-Python classifier filtered low-confidence noise',
            '[report] Exported SARIF 2.1.0 & HTML deliverable to .workdir/reports/'
          ]
        },
        {
          label: 'SPA & Archive',
          cmd: 'vulnex https://staging.app.local --browser --ml-filter-fp',
          lines: [
            '[crawl]  Headless SPA route & JS bundle endpoint inventory complete',
            '[rules]  Declarative YAML/JSON templates evaluated against targets',
            '[store]  Diffed against .workdir/vulnex.db baseline snapshot',
            '[done]   0 regressions | Summary ready for CI pipeline'
          ]
        },
        {
          label: 'HAR & Resume',
          cmd: 'vulnex -r staging_flow.har --resume',
          lines: [
            '[import] Parsed HTTP request definitions from staging_flow.har',
            '[state]  Restored checkpoint state cleanly without duplicate probes',
            '[export] Structured audit trail saved in JSON + Markdown format'
          ]
        }
      ],
      screenshots: [],
      links: [
        { label: 'Profil GitHub', url: 'https://github.com/grsll', icon: 'github' }
      ]
    },
    {
      id: 'odoo-suite',
      name: 'Odoo 18 Enterprise Suite (cdn_*)',
      subtitle: 'Modular ERP Architecture at PT Karyatama Solusindo',
      year: '2025 - 2026',
      category: 'erp',
      categoryLabel: 'Enterprise ERP',
      featured: false,
      icon: 'layers',
      summary:
        'Pengembangan 15+ custom addons Odoo 18 produksi untuk manajemen siklus aset, proyek EPC, tier validation approval bertingkat, cost control, pengadaan, dan gateway WhatsApp.',
      stack: ['Odoo 18', 'Python ORM', 'PostgreSQL 17', 'XML / QWeb', 'Docker Compose', 'OCA'],
      highlights: [
        'cdn_asset_management: inventarisasi, mutasi aset, perawatan, kalibrasi alat, penghapusan, dan integrasi jurnal akuntansi otomatis.',
        'cdn_epc_project & cdn_cost_control: struktur WBS, milestone billing, dan pemantauan realisasi biaya terhadap anggaran proyek.',
        'cdn_tier_validation_extension: mesin persetujuan bertingkat dinamis lintas dokumen pengadaan, kas bon, dan cash disbursement.',
        'Optimasi recordset ORM, indexing PostgreSQL, serta sinkronisasi jembatan data dari SQL Server ODBC ke Odoo.'
      ],
      screenshots: [],
      links: []
    },
    {
      id: 'vps-hub-mobile',
      name: 'VPS Hub Mobile',
      subtitle: 'Minimalist Utilitarian Infrastructure Cockpit',
      year: '2026',
      category: 'mobile',
      categoryLabel: 'Mobile DevOps',
      featured: false,
      icon: 'server',
      summary:
        'Aplikasi mobile Flutter utilitarian untuk memantau dan mengelola server vpshub.my.id: telemetri CPU per-core, RAM, disk, kontrol proses PM2, terminal, dan modul sistem secara responsif.',
      stack: ['Flutter', 'Dart', 'REST API', 'Adaptive Layout', 'PM2 Control'],
      highlights: [
        'Desain flat utilitarian ber-kontras tinggi untuk keterbacaan instan di layar 320px hingga tablet.',
        'HubResponsiveGrid berbasis IntrinsicHeight agar kartu metrik tidak pernah terpotong pada font scale besar.',
        'Navigasi adaptif otomatis: bottom bar 5 tab di ponsel (<840px) dan sidebar telemetri permanen di tablet/desktop.'
      ],
      screenshots: [],
      links: [
        { label: 'VPS Hub', url: 'https://vpshub.my.id', icon: 'globe' }
      ]
    },
    {
      id: 'laundrytrack',
      name: 'LaundryTrack SaaS',
      subtitle: 'Multi-Tenant Smart Laundry Operations',
      year: '2026',
      category: 'web',
      categoryLabel: 'SaaS & Operations',
      featured: false,
      icon: 'package-check',
      summary:
        'Sistem manajemen operasional laundry multi-tenant berbasis FastAPI Async, PostgreSQL 16, dan Flutter Web/PWA dengan pelacakan status QR publik dan cetak nota thermal 58mm/80mm.',
      stack: ['FastAPI Async', 'SQLAlchemy 2.0', 'PostgreSQL 16', 'Flutter PWA', 'Riverpod v2', 'ReportLab PDF'],
      highlights: [
        'Arsitektur modular monolith FastAPI dengan isolasi tenant, autentikasi berbasis peran, dan migrasi Alembic.',
        'Halaman tracking pesanan publik via QR code tanpa login untuk transparansi progres cucian pelanggan.',
        'Dukungan cetak struk thermal 58mm & 80mm melalui print CSS serta ekspor laporan PDF ReportLab.'
      ],
      screenshots: [],
      links: []
    },
    {
      id: 'scanner-odoo',
      name: 'Scanner Odoo Mobile',
      subtitle: 'Field Asset Barcode & Audit Companion',
      year: '2025',
      category: 'erp',
      categoryLabel: 'Mobile & Odoo ERP',
      featured: false,
      icon: 'scan-barcode',
      summary:
        'Aplikasi Flutter pemindai barcode aset lapangan yang tersinkronisasi langsung dengan modul Odoo 18 cdn_asset_management dilengkapi umpan balik haptic dan audio beep untuk lingkungan gudang.',
      stack: ['Flutter', 'Dart', 'Odoo RPC / REST', 'Barcode Scanner', 'Haptic Feedback'],
      highlights: [
        'Target sentuh ergonomis >= 48dp untuk penggunaan satu tangan oleh teknisi lapangan saat stock opname aset.',
        'Umpan balik haptic dan beep sukses/gagal secara instan untuk mengurangi kesalahan baca di area bising.',
        'Penyajian tag barcode monospace ber-kontras tinggi disertai status semantik aset (Aktif, Mutasi, Maintenance).'
      ],
      screenshots: [],
      links: []
    },
    {
      id: 'website-catalog',
      name: 'Website Catalog & Sales CRM',
      subtitle: 'Interactive Housing Siteplan & KPR Simulator',
      year: '2025',
      category: 'web',
      categoryLabel: 'Web & CRM',
      featured: false,
      icon: 'building-2',
      summary:
        'Katalog perumahan dan Sales CRM berbasis Next.js 16 dan Microsoft SQL Server di Docker, dilengkapi peta kavling SVG interaktif, kalkulator simulasi KPR, dan booking atomik anti-bentrok.',
      stack: ['Next.js 16', 'TypeScript', 'Prisma ORM', 'MSSQL Docker', 'Interactive SVG'],
      highlights: [
        'Denah perumahan SVG interaktif dengan status unit real-time (tersedia, terbooking, terjual).',
        'Transaksi database atomik di Microsoft SQL Server untuk mencegah double-booking saat trafik tinggi.',
        'Kalkulator simulasi KPR dinamis terintegrasi langsung ke pipeline lead Sales CRM.'
      ],
      screenshots: [],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/grsll/Website_catalog', icon: 'github' }
      ]
    },
    {
      id: 'usframe',
      name: 'USFRAME',
      subtitle: 'Browser 4-Photo Photobooth & Memory Vault',
      year: '2026',
      category: 'web',
      categoryLabel: 'Creative Web App',
      featured: false,
      icon: 'camera',
      summary:
        'Photobooth 4-pose berbasis browser dengan live camera switcher, countdown otomatis, 6 template editorial, 6 filter warna analog, ekspor canvas 300DPI, dan ruang memori privat.',
      stack: ['HTML5 Canvas', 'WebRTC Camera API', 'Web Audio Synthesis', 'Responsive CSS'],
      highlights: [
        'Countdown 3-2-1 otomatis untuk 4 pose beruntun lengkap dengan efek flash dan sintesis suara shutter taktil.',
        '6 template bingkai editorial dan 6 profil warna analog dengan ekspor resolusi tinggi 300DPI langsung di sisi klien.',
        'Fitur Together Space: pertanyaan harian terkunci dua arah, timeline cerita, dan pelacak countdown momen.'
      ],
      screenshots: [],
      links: []
    },
    {
      id: 'finora-weather',
      name: 'Finora & Liquid Weather',
      subtitle: 'Flutter Clean Architecture & Native Android Widget',
      year: '2024',
      category: 'mobile',
      categoryLabel: 'Mobile Flutter',
      featured: false,
      icon: 'smartphone',
      summary:
        'Dua aplikasi Flutter unggulan awal: Finora (pelacak keuangan Clean Architecture + SQLite terenkripsi) dan Liquid Weather (cuaca real-time Open-Meteo + native Android XML/Kotlin widget).',
      stack: ['Flutter', 'Riverpod', 'Clean Architecture', 'Kotlin Widget', 'SQLite', 'Open-Meteo API'],
      highlights: [
        'Liquid Weather menghadirkan grafik kurva bezier suhu 24 jam serta widget homescreen native Android (XML/Kotlin).',
        'Finora menerapkan pemisahan layer domain/data/presentation murni dengan database lokal terenkripsi.',
        'Teruji pada skenario offline-first dengan performa rendering 60fps yang stabil di perangkat kelas menengah.'
      ],
      screenshots: [],
      links: [
        { label: 'Finora GitHub', url: 'https://github.com/grsll/finora', icon: 'github' },
        { label: 'Liquid Weather GitHub', url: 'https://github.com/grsll/weather-apps', icon: 'github' }
      ]
    }
  ],

  domains: {
    erp: {
      title: 'Odoo ERP & Sistem Enterprise',
      badge: 'Produksi @ PT Karyatama Solusindo',
      description:
        'Merancang modul bisnis kompleks yang tahan upgrade versi, bebas bottleneck query, dan sinkron lintas divisi operasional hingga akuntansi.',
      points: [
        {
          title: 'Odoo 16 & 18 Custom Addons',
          text: 'Model inheritance bersih, XML views (<list>, inline modifiers), wizard, cron, dan QWeb PDF dinamis.'
        },
        {
          title: 'Optimasi PostgreSQL & Recordset',
          text: 'Indexing terukur, penghindaran N+1 ORM query, dan migrasi skema aman pada database bervolume besar.'
        },
        {
          title: 'Workflow & Governance',
          text: 'Tier validation approval bertingkat, kontrol anggaran proyek EPC, dan jejak audit aset end-to-end.'
        },
        {
          title: 'Integrasi Lintas Sistem',
          text: 'Jembatan ODBC SQL Server, webhook WhatsApp, REST/JSON-RPC API, serta aplikasi scanner mobile.'
        }
      ],
      proofIds: ['odoo-suite', 'scanner-odoo']
    },
    security: {
      title: 'Security Tooling & OSINT Automation',
      badge: 'Authorized Research & Audit',
      description:
        'Membangun perangkat audit keamanan web dan intelijen sumber terbuka yang cepat, dapat diaudit, minim false positive, dan siap diotomasi.',
      points: [
        {
          title: 'Modular Assessment Engine',
          text: 'Mesin audit asinkron berbasis Python dengan mode read-only aman, template YAML/JSON, dan laporan SARIF/HTML.'
        },
        {
          title: 'OSINT & Korelasi Data',
          text: 'Pengecekan lintas 109+ sumber publik, dataset HLR lokal, audit DNS/TLS, dan grafik relasi entitas.'
        },
        {
          title: 'Headless SPA & History Diff',
          text: 'Crawling rute SPA berbasis Playwright serta penyimpanan snapshot baseline SQLite untuk deteksi perubahan.'
        },
        {
          title: 'Pure-Python ML & Terminal UI',
          text: 'Klasifikasi temuan dan deteksi anomali statistik dalam antarmuka Textual TUI yang responsif.'
        }
      ],
      proofIds: ['noxint', 'vulnex']
    },
    mobile: {
      title: 'Mobile Engineering (Flutter & Kotlin)',
      badge: 'Offline-First & Native Bridge',
      description:
        'Mengembangkan aplikasi mobile yang tetap andal tanpa sinyal, memiliki umpan balik taktil halus, dan memanfaatkan fitur native Android.',
      points: [
        {
          title: 'Arsitektur Offline-First',
          text: 'Drift & SQLite lokal sebagai sumber kebenaran utama dengan sinkronisasi terstruktur ke REST API.'
        },
        {
          title: 'Native Android Capabilities',
          text: 'Foreground GPS Service (Kotlin), Home Screen Widget (XML/Kotlin), dan Google ML Kit OCR on-device.'
        },
        {
          title: 'Clean State & Testing',
          text: 'Riverpod, pure domain engines yang mudah diuji unit, serta analisis statis ketat sebelum rilis.'
        },
        {
          title: 'Release & Distribution Pipeline',
          text: 'Automasi build signed APK/AAB, checksum SHA-256, dan portal distribusi web mandiri.'
        }
      ],
      proofIds: ['vetra', 'nomi', 'vps-hub-mobile', 'finora-weather']
    },
    fullstack: {
      title: 'Fullstack Web, API & Infrastruktur',
      badge: 'Next.js, NestJS, FastAPI, Docker',
      description:
        'Menyatukan antarmuka responsif, backend transaksional yang aman, antrean pekerja terdistribusi, dan deployment VPS berbasis container.',
      points: [
        {
          title: 'Backend Transaksional & Queue',
          text: 'NestJS 11, FastAPI Async, Prisma 6, SQLAlchemy 2.0, Redis + BullMQ untuk alur fulfillment & ledger.'
        },
        {
          title: 'Frontend Modern & Cepat',
          text: 'Next.js 15/16, Astro 5, TypeScript, dan antarmuka responsif bebas CLS dengan standar kontras WCAG AA.'
        },
        {
          title: 'Keamanan Aplikasi Web',
          text: 'Enkripsi AES-256-GCM, hashing scrypt, RBAC, 2FA TOTP, CSRF guard, rate limiting, dan anti-IDOR.'
        },
        {
          title: 'Docker & VPS Operations',
          text: 'Docker Compose network isolation, reverse proxy Nginx, skrip backup/restore PostgreSQL otomatis.'
        }
      ],
      proofIds: ['kivlo', 'laundrytrack', 'website-catalog', 'usframe']
    }
  }
};
