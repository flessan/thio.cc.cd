export type BlogPost = {
  slug: string
  title: string
  date: string
  description: string
  category: string
  image: string
  imageAlt: string
  language: 'en' | 'id'
  topics: string[]
}

export const blogPosts: BlogPost[] = ([
  {
    slug: 'yazi-file-openers-and-exit-codes',
    title: 'Yazi, tombol buka, dan arti exit code 127',
    date: '2026-12-11',
    description: 'Catatan membedakan aturan opener di Yazi, asosiasi MIME Linux, dan perintah yang benar-benar tersedia di PATH saat file dibuka.',
    category: 'Linux & desktop software',
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A Linux terminal showing commands',
    language: 'id',
    topics: ['Yazi', 'Linux', 'MIME', 'file associations', 'terminal']
  },
  {
    slug: 'template-harus-siap-sebelum-dipakai-ulang',
    title: 'Template yang belum siap bukan template',
    date: '2026-12-13',
    description: 'Tentang memisahkan repository dasar yang reusable dari instance pribadi yang akan dideploy, tanpa mengunci template terlalu cepat.',
    category: 'Open source & project workflow',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A developer workspace with a laptop and code editor',
    language: 'id',
    topics: ['GitHub template', 'Cloudflare Pages', 'deployment', 'open source', 'project structure']
  },
  {
    slug: 'registry-proyek-adalah-peta',
    title: 'Registry proyek seharusnya menjadi peta, bukan kuburan repository',
    date: '2026-12-22',
    description: 'Catatan tentang membuat katalog proyek yang membantu menemukan apa yang sedang dibangun, mana yang aktif, dan ke mana harus melangkah berikutnya.',
    category: 'Open source & project workflow',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A network of connected points on a digital map',
    language: 'id',
    topics: ['project registry', 'open source', 'documentation', 'project management', 'developer workflow']
  },
  {
    slug: 'from-local-package-to-aur',
    title: 'Paket lokal belum berarti sudah terbit di AUR',
    date: '2026-12-20',
    description: 'Catatan dari proses merapikan rilis aplikasi Linux: membedakan build lokal, PKGBUILD yang dapat direproduksi, dan publikasi paket ke AUR.',
    category: 'Linux & desktop software',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A computer screen showing source code in an editor',
    language: 'id',
    topics: ['Arch Linux', 'AUR', 'PKGBUILD', 'makepkg', 'release workflow']
  },
  {
    slug: 'alamat-bitcoin-dan-rahasia-wallet',
    title: 'Alamat penerimaan boleh dibagikan, rahasia dompet jangan',
    date: '2026-12-21',
    description: 'Catatan sederhana setelah menyiapkan dompet Bitcoin: memahami alamat publik, private key, seed phrase, dan batas informasi yang aman dibagikan.',
    category: 'Security & digital ownership',
    image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A close-up of a physical Bitcoin coin',
    language: 'id',
    topics: ['Bitcoin', 'Electrum', 'wallet security', 'private key', 'digital ownership']
  },
  {
    slug: 'kita-berdua-dari-prompt-ke-commit',
    title: 'Kita berdua, dari prompt ke satu commit',
    date: '2026-12-22',
    description: 'Catatan kecil tentang proses membangun proyek lewat percakapan dengan asisten AI: ide, koreksi, eksperimen, dan keputusan yang tetap berada di tangan manusia.',
    category: 'Personal notes',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A collaborative workspace with people discussing ideas',
    language: 'id',
    topics: ['AI collaboration', 'pair programming', 'open source', 'creative process', 'personal notes']
  },
  {
    slug: 'minimalist-terminal-task-ux',
    title: 'A terminal task manager should make the next action obvious',
    date: '2026-12-21',
    description: 'Notes from refining a keyboard-first Todoist TUI on Linux: clearer focus, faster task actions, trustworthy sync, and settings that belong in the interface.',
    category: 'Linux & desktop software',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A laptop screen displaying source code',
    language: 'en',
    topics: ['Linux', 'TUI', 'Todoist', 'keyboard UX', 'Hyprland']
  },
  {
    slug: 'qr-code-is-the-main-action',
    title: 'The QR code is the main action, not the whole screen',
    date: '2026-12-16',
    description: 'A follow-up to a streaming overlay design: making the QR code easy to scan, keeping its instructions visible, and avoiding controls viewers do not need.',
    category: 'Streaming & community tools',
    image: 'https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A QR code printed on a small card',
    language: 'en',
    topics: ['OBS', 'streaming', 'QR code', 'overlay design', 'accessibility']
  },
  {
    slug: 'streaming-overlay-live-state',
    title: 'A streaming overlay needs a clear live state',
    date: '2026-12-12',
    description: 'Design notes for a small OBS community-share tool: separate submission and overlay surfaces, explicit live and offline states, and a hosting stack that stays simple.',
    category: 'Streaming & community tools',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'Stage lighting at a live music event',
    language: 'en',
    topics: ['OBS', 'streaming', 'Cloudflare Pages', 'community', 'moderation']
  },
  {
    slug: 'aku-menjalani-satu-kehidupan-lalu-terbangun',
    title: 'Aku menjalani satu kehidupan, lalu terbangun',
    date: '2026-11-29',
    description: 'Tentang mimpi buruk yang tidak menghadirkan hantu, tetapi meninggalkan perasaan seolah-olah aku baru saja menjalani satu kehidupan penuh sebelum akhirnya terbangun.',
    category: 'Personal notes',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'Pegunungan gelap di bawah langit malam yang dipenuhi bintang',
    language: 'id',
    topics: ['mimpi buruk', 'pengalaman mimpi', 'tidur', 'emosi', 'cerita pribadi']
  },
  {
    slug: 'browser-authenticator',
    title: 'Could an authenticator live in the browser?',
    date: '2026-11-03',
    description: 'A small design exploration into browser-based OTP apps, extension portability, secret storage, and the difference between a working code generator and a trustworthy authenticator.',
    category: 'Web security & tooling',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A person using a mobile device while working at a desk',
    language: 'en',
    topics: ['authenticator', 'OTP', 'browser extension', 'cross-platform', 'security']
  },
  {
    slug: '8css-shipping-a-fork',
    title: 'Making an old desktop style reusable on the web',
    date: '2026-11-03',
    description: 'What building and publishing 8.css has taught me about visual details, maintaining a fork, documentation, package names, and the unglamorous work of shipping.',
    category: 'Frontend & packaging',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A laptop displaying source code on a desk',
    language: 'en',
    topics: ['CSS', '8.css', 'npm', 'packaging', 'windows 8', 'open source']
  },
  {
    slug: 'goampp-linux-cross-platform',
    title: 'Porting GoAMPP to Linux without leaving Windows behind',
    date: '2026-11-03',
    description: 'A practical reflection on cross-platform desktop development: preserving the existing Windows build while giving the Linux version its own sensible behavior and packaging.',
    category: 'Linux & desktop software',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A close-up of a circuit board and electronic components',
    language: 'en',
    topics: ['Linux', 'GoAMPP', 'cross-platform', 'desktop', 'release engineering']
  },
  {
    slug: 'compact-mode-is-not-the-layout',
    title: 'Compact mode is not the whole interface',
    date: '2026-11-03',
    description: 'A desktop UI lesson from AdbPureFlow: a layout that looks good in a compact window still needs to work at normal sizes, when resized, and when content grows.',
    category: 'UI & desktop UX',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'A collection of interface layouts and design elements on a screen',
    language: 'en',
    topics: ['AdbPureFlow', 'Fyne', 'desktop UI', 'responsive layout', 'UX']
  },
  {
    slug: 'erd-without-database',
    title: 'ERD tetap berguna meski aplikasinya tanpa database',
    date: '2026-11-03',
    description: 'Catatan singkat dari tugas kejuruan: mengapa rancangan ERD tetap masuk akal ketika aplikasi Android memakai data konstan dan tidak menyimpan data ke database.',
    category: 'Programming & education',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'Catatan dan dokumen perencanaan di atas meja kerja',
    language: 'id',
    topics: ['ERD', 'Android Studio', 'education', 'data modeling', 'Indonesian']
  },
  {
    slug: 'kontekstual-language',
    title: 'Kontekstual: Indonesian programming language experiment',
    date: '2026-10-18',
    description: 'The story behind Kontekstual, an Indonesian-syntax programming language experiment inspired by a school programming lesson and a goal of exploring classroom use.',
    category: 'Programming & education',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'Computer screen showing source code in a development environment',
    language: 'en',
    topics: ['programming', 'language design', 'education', 'Indonesian', 'learning']
  },
  {
    slug: 'telegraph-cloud',
    title: 'Telegraph Cloud: Telegram-backed storage and APIs',
    date: '2026-10-18',
    description: 'Telegraph Cloud is a Cloudflare-native storage project with Telegram-backed files, documented APIs, and a JSON document API for small web projects.',
    category: 'Backend & APIs',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'Server racks representing the infrastructure behind a cloud service',
    language: 'en',
    topics: ['storage', 'APIs', 'Cloudflare', 'developer tools']
  },
  {
    slug: 'admin-panel-everywhere',
    title: 'Admin Panel Everywhere: API workspace and JSON editor',
    date: '2026-10-18',
    description: 'Admin Panel Everywhere is a self-hostable API workspace for OpenAPI import, CRUD operations, and editing structured JSON data.',
    category: 'Developer tools',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'Data visualizations displayed on a computer monitor',
    language: 'en',
    topics: ['APIs', 'developer tools', 'Telegraph Cloud', 'OpenAPI']
  },
  {
    slug: 'anto-ltg-toolkit',
    title: 'ANTO-LTG: Windows repair toolkit for drivers and software',
    date: '2026-10-18',
    description: 'ANTO-LTG is a Windows maintenance toolkit in development, focused on drivers, trusted installers, compatibility notes, and repair workflows.',
    category: 'Windows & repair',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1600&h=840&q=85',
    imageAlt: 'Computer components arranged on a repair workbench',
    language: 'en',
    topics: ['Windows', 'drivers', 'maintenance', 'developer tools']
  },
  {
    slug: 'hello-internet',
    title: 'hello, internet: meet Flessan, developer and student',
    date: '2026-09-08',
    description: 'Meet Thio Saputra, known as Flessan: a student developer in Banjarmasin building web apps, community tools, Linux experiments, and personal websites.',
    category: 'Personal notes',
    image: '/images/covers/hello-internet.webp',
    imageAlt: 'Cover artwork for the hello internet introduction',
    language: 'en',
    topics: ['personal', 'web', 'learning', 'story']
  },
  {
    slug: 'slate-de',
    title: 'slate-de: Rust and Wayland desktop environment experiment',
    date: '2026-09-04',
    description: 'slate-de is an early Rust and Wayland desktop environment experiment that explores terminal-first, keyboard-driven workspaces built around panes.',
    category: 'Linux & systems',
    image: '/images/covers/slate-de.webp',
    imageAlt: 'Cover artwork for the slate-de terminal-focused desktop experiment',
    language: 'en',
    topics: ['Linux', 'Rust', 'Wayland', 'desktop', 'learning']
  },
  {
    slug: 'teksreceh',
    title: 'teksreceh: Indonesian internet text generator',
    date: '2026-09-01',
    description: 'teksreceh is an Indonesian internet text generator for alay, UwU, Rimsvek, binary text, and other playful ways of typing online.',
    category: 'Internet culture',
    image: '/images/covers/teksreceh.webp',
    imageAlt: 'Cover artwork for teksreceh, a collection of Indonesian internet text styles',
    language: 'id',
    topics: ['Indonesian internet', 'text tools', 'web toy', 'React', 'web']
  },
  {
    slug: 'gdips-reborn',
    title: 'GDIPS: Geometry Dash Indonesia Private Server',
    date: '2026-08-28',
    description: 'The story of GDIPS, the Geometry Dash Indonesia Private Server, from a free-server directory to an open-source community project.',
    category: 'Community & games',
    image: '/images/covers/gdips-campfire.webp',
    imageAlt: 'Cover artwork for the GDIPS Geometry Dash community project',
    language: 'en',
    topics: ['Geometry Dash', 'community', 'open source', 'story']
  },
  {
    slug: 'internet-of-thio',
    title: 'Many small sites: a personal web development ecosystem',
    date: '2026-08-24',
    description: 'Why Flessan keeps multiple small websites for different projects, how each site serves a purpose, and what building them teaches along the way.',
    category: 'Personal notes',
    image: '/images/covers/internet-of-thio.webp',
    imageAlt: 'Cover artwork representing the collection of small websites in the Flessan ecosystem',
    language: 'id',
    topics: ['personal', 'web', 'learning', 'story']
  }
] satisfies BlogPost[]).sort((a, b) => b.date.localeCompare(a.date))
