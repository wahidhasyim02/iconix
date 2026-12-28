import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataIconsDir = path.resolve(__dirname, '../data/icons');
const files = fs.readdirSync(dataIconsDir).filter((f) => f.endsWith('.json'));

const TAG_DICTIONARY = {
  // Devices & Tech
  chart: ['chart', 'graph', 'analytics', 'statistics', 'diagram', 'data', 'metrics', 'report', 'visual', 'grafik', 'statistik', 'data'],
  candlestick: ['candlestick', 'crypto', 'stocks', 'trading', 'finance', 'forex', 'market', 'chart', 'saham', 'trading'],
  cctv: ['cctv', 'surveillance', 'camera', 'security', 'monitor', 'protection', 'video', 'kamera-keamanan', 'pengawas'],
  gauge: ['gauge', 'meter', 'speed', 'performance', 'indicator', 'dashboard', 'speedometer'],
  speedometer: ['speedometer', 'speed', 'velocity', 'gauge', 'meter', 'fast', 'performance', 'kecepatan'],
  kanban: ['kanban', 'board', 'tasks', 'scrum', 'agile', 'project', 'workflow', 'cards'],
  'case-lower': ['case-lower', 'lowercase', 'small', 'letter', 'font', 'typography', 'text', 'huruf-kecil'],
  'case-upper': ['case-upper', 'uppercase', 'capital', 'caps', 'letter', 'font', 'typography', 'text', 'huruf-besar'],
  'letter-spacing': ['letter-spacing', 'tracking', 'kerning', 'typography', 'font', 'spacing', 'spasi-huruf'],
  'whole-word': ['whole-word', 'word', 'search', 'match', 'find', 'text', 'typography', 'kata'],
  arrow: ['arrow', 'pointer', 'direction', 'navigation', 'move', 'point', 'long', 'panah', 'arah', 'petunjuk'],
  arrows: ['arrows', 'arrow', 'direction', 'navigation', 'move', 'panah', 'arah', 'petunjuk'],
  'arrow-line': ['arrow', 'arrow-line', 'line-arrow', 'pointer', 'direction', 'navigation', 'panah', 'panah-garis', 'garis'],
  'arrow-big': ['arrow', 'arrow-big', 'big-arrow', 'bold', 'thick', 'pointer', 'panah', 'panah-besar', 'tebal'],
  'arrow-long': ['arrow', 'arrow-long', 'long-arrow', 'extended', 'pointer', 'panah', 'panah-panjang', 'panjang'],
  'user-open': ['user', 'user-open', 'profile', 'avatar', 'account', 'person', 'people', 'pengguna', 'akun', 'profil', 'orang', 'terbuka'],
  'users-open': ['users', 'users-open', 'team', 'group', 'people', 'community', 'anggota', 'tim', 'komunitas', 'kelompok', 'pengguna'],
  calendar: ['calendar', 'date', 'schedule', 'event', 'month', 'year', 'day', 'planner', 'agenda', 'kalender', 'jadwal'],
  lens: ['lens', 'camera', 'optic', 'glass', 'zoom', 'focus', 'photo'],
  bot: ['bot', 'robot', 'ai', 'artificial-intelligence', 'assistant', 'chat', 'automation', 'agent', 'machine'],
  tv: ['television', 'screen', 'display', 'monitor', 'media', 'broadcast', 'entertainment', 'video'],
  monitor: ['screen', 'display', 'desktop', 'computer', 'pc', 'hardware', 'workstation'],
  'monitor-high': ['monitor', 'screen', 'display', 'desktop', 'computer', 'stand', 'hardware', 'layar', 'komputer', 'workstation'],
  laptop: ['notebook', 'computer', 'pc', 'macbook', 'portable', 'device', 'screen', 'hardware', 'work'],
  smartphone: ['phone', 'mobile', 'cellphone', 'device', 'iphone', 'android', 'touchscreen', 'responsive'],
  tablet: ['ipad', 'tablet', 'screen', 'device', 'touchscreen', 'portable', 'mobile'],
  pc: ['computer', 'tower', 'desktop', 'workstation', 'system-unit', 'cpu', 'hardware'],
  speaker: ['audio', 'sound', 'volume', 'music', 'multimedia', 'acoustic', 'stereo', 'hardware'],
  audio: ['audio', 'sound', 'waveform', 'frequency', 'music', 'volume', 'voice', 'suara', 'gelombang-suara', 'bunyi'],
  waveform: ['waveform', 'audio', 'sound', 'frequency', 'spectrum', 'equalizer', 'gelombang'],
  headphones: ['headphones', 'headset', 'audio', 'music', 'sound', 'earphones', 'listen', 'headphone', 'musik', 'dengar'],
  headset: ['headset', 'headphones', 'customer-service', 'support', 'call-center', 'operator', 'mic', 'gaming', 'bantuan'],
  microphone: ['microphone', 'mic', 'audio', 'record', 'voice', 'speech', 'sound', 'podcast', 'suara', 'rekam'],
  image: ['image', 'photo', 'picture', 'graphic', 'gallery', 'media', 'thumbnail', 'foto', 'gambar'],
  images: ['images', 'photos', 'pictures', 'gallery', 'media', 'collection', 'album', 'galeri', 'gambar'],
  upscale: ['upscale', 'enhance', 'high-resolution', 'super-resolution', 'hd', 'ai', 'perjelas', 'perbesar', 'resolusi-tinggi'],
  braces: ['braces', 'curly-brackets', 'code', 'json', 'syntax', 'programming', 'developer', 'kurung-kurawal'],
  brackets: ['brackets', 'square-brackets', 'code', 'array', 'syntax', 'programming', 'developer', 'kurung-siku'],
  spreadsheet: ['spreadsheet', 'excel', 'sheets', 'table', 'data', 'cells', 'csv', 'tabel'],
  terminal: ['terminal', 'cli', 'console', 'bash', 'command', 'prompt', 'developer', 'perintah'],
  corrupted: ['corrupted', 'broken', 'error', 'damaged', 'invalid', 'rusak'],
  'text-cursor': ['cursor', 'pointer', 'text', 'caret', 'i-beam', 'typing', 'ketik'],
  type: ['type', 'typography', 'font', 'text', 'letter', 'character', 'huruf', 'teks'],
  airplay: ['stream', 'cast', 'screen-share', 'wireless', 'audio', 'video', 'apple', 'connect', 'tv'],
  camera: ['photo', 'photography', 'lens', 'shutter', 'picture', 'capture', 'snapshot'],
  videocamera: ['video', 'camera', 'record', 'movie', 'film', 'camcorder', 'cinema', 'broadcast', 'stream'],

  // Emergency & Alerts
  siren: ['siren', 'emergency', 'police', 'ambulance', 'alert', 'warning', 'alarm', 'light', 'beacon', 'flasher', 'security'],
  sirine: ['siren', 'emergency', 'police', 'ambulance', 'alert', 'warning', 'alarm', 'light', 'beacon', 'flasher'],
  ambulance: ['ambulance', 'hospital', 'emergency', 'medical', 'doctor', 'healthcare', 'rescue', 'paramedic', 'clinic', 'vehicle'],
  bell: ['bell', 'notification', 'alert', 'alarm', 'reminder', 'chime', 'ring', 'lonceng', 'bel', 'notifikasi'],
  alarm: ['alarm', 'clock', 'time', 'timer', 'wake', 'watch', 'alert', 'bell', 'morning', 'schedule'],
  clock: ['clock', 'time', 'watch', 'timer', 'hour', 'minute', 'schedule', 'history', 'recent', 'countdown'],
  'alarm-smoke': ['smoke', 'fire', 'detector', 'sensor', 'safety', 'emergency', 'hazard', 'alert'],

  // Objects & Geometry
  bottle: ['bottle', 'drink', 'water', 'wine', 'glass', 'beverage', 'alcohol', 'container', 'botol', 'minuman'],
  milk: ['milk', 'dairy', 'drink', 'beverage', 'calcium', 'food', 'carton', 'susu', 'minuman'],
  'tube-lotion': ['tube', 'lotion', 'cream', 'cosmetic', 'skincare', 'beauty', 'ointment', 'krim', 'losion'],
  tube: ['tube', 'lotion', 'cream', 'cosmetic', 'skincare', 'beauty', 'ointment', 'krim', 'losion'],
  mirror: ['mirror', 'reflection', 'glass', 'surface', 'optics', 'vanity', 'look'],
  amphora: ['amphora', 'vase', 'pottery', 'antique', 'greek', 'roman', 'jar', 'ceramic', 'ancient', 'vessel', 'museum'],
  anchor: ['anchor', 'sea', 'ship', 'boat', 'marine', 'ocean', 'harbor', 'nautical', 'port', 'sail'],
  anvil: ['anvil', 'blacksmith', 'forge', 'heavy', 'craft', 'iron', 'metal', 'tool', 'workshop', 'steel'],
  angle: ['angle', 'degree', 'geometry', 'math', 'measure', 'corner', 'triangle'],
  antenna: ['antenna', 'signal', 'radio', 'wireless', 'broadcast', 'receiver', 'transmission', 'connectivity', 'telecom'],
  aperture: ['aperture', 'camera', 'lens', 'photo', 'photography', 'shutter', 'focus', 'iris', 'exposure', 'optic'],
  apple: ['apple', 'fruit', 'food', 'healthy', 'diet', 'organic', 'nutrition', 'snack'],
  cloud: ['cloud', 'clouds', 'weather', 'storage', 'server', 'sync', 'awan', 'cuaca', 'langit', 'mendung'],
  clouds: ['cloud', 'clouds', 'weather', 'overcast', 'awan', 'cuaca', 'langit', 'mendung'],
  rain: ['rain', 'rainfall', 'water', 'precipitation', 'weather', 'hujan', 'air', 'cuaca', 'gerimis'],
  snow: ['snow', 'snowfall', 'cold', 'winter', 'ice', 'weather', 'salju', 'dingin', 'es', 'musim-dingin'],
  fog: ['fog', 'mist', 'haze', 'weather', 'kabut', 'asap', 'cuaca'],
  drizzle: ['drizzle', 'rain', 'light-rain', 'weather', 'gerimis', 'rintik', 'hujan'],
  hail: ['hail', 'hailstorm', 'ice', 'weather', 'hujan-es', 'es', 'badai'],
  lightning: ['lightning', 'thunder', 'storm', 'electricity', 'power', 'weather', 'petir', 'kilat', 'badai', 'guntur'],
  wind: ['wind', 'breeze', 'storm', 'weather', 'angin', 'badai', 'hembusan'],
  triangle: ['triangle', 'triangel', 'delta', 'shape', 'segitiga', 'bentuk', 'geometri'],
  'exclamation-point': ['exclamation', 'alert', 'warning', 'important', 'caution', 'notice', 'attention', 'mark', 'point', 'tanda-seru', 'peringatan', 'perhatian', 'bahaya'],
  'question-mark': ['question', 'help', 'faq', 'ask', 'query', 'support', 'info', 'tanda-tanya', 'bantuan', 'tanya'],
  code: ['code', 'developer', 'coding', 'html', 'bracket', 'syntax', 'programming', 'dev', 'script', 'source', 'koding', 'pemrograman', 'kode', 'sumber'],
  'line-height': ['line-height', 'leading', 'spacing', 'typography', 'text', 'font', 'jarak-baris', 'spasi-baris', 'teks'],
  'air-vent': ['air-vent', 'ac', 'hvac', 'cooling', 'ventilation', 'fan', 'airflow', 'climate', 'temperature'],
  truck: ['truck', 'delivery', 'cargo', 'shipping', 'logistics', 'freight', 'transport', 'vehicle', 'haul'],
  car: ['car', 'automobile', 'vehicle', 'drive', 'transport', 'sedan', 'auto', 'road', 'mobil', 'kendaraan'],
  bus: ['bus', 'transit', 'public-transport', 'commute', 'vehicle', 'transportation', 'bis', 'angkutan'],
  funnel: ['funnel', 'filter', 'sort', 'refine', 'filter-list', 'saring', 'penyaring'],
  between: ['between', 'align', 'spacing', 'distribution', 'layout', 'margin', 'gap'],
  'message-square': ['message', 'square', 'chat', 'bubble', 'comment', 'dialog', 'text', 'sms', 'conversation', 'talk', 'pesan', 'obrolan'],
  'messages-square': ['messages', 'square', 'chat', 'bubble', 'comment', 'dialog', 'text', 'sms', 'conversation', 'talk', 'threads', 'pesan', 'obrolan'],

  // Design & Editing
  pen: ['pen', 'write', 'edit', 'draw', 'sketch', 'design', 'create', 'tool', 'author', 'compose'],
  pencil: ['pencil', 'write', 'edit', 'draw', 'sketch', 'design', 'create', 'tool', 'draft'],
  save: ['save', 'disk', 'floppy', 'storage', 'store', 'download', 'keep', 'backup', 'file'],
  trash: ['trash', 'delete', 'remove', 'bin', 'garbage', 'rubbish', 'waste', 'clear', 'recycle'],

  // Health & UI
  accessibility: ['accessibility', 'a11y', 'handicap', 'disabled', 'universal', 'inclusion', 'user', 'human', 'body'],
  activity: ['activity', 'pulse', 'heartbeat', 'ecg', 'cardio', 'fitness', 'health', 'vital', 'wave', 'monitor'],
  'app-window': ['window', 'application', 'browser', 'software', 'desktop', 'interface', 'ui', 'frame', 'screen'],
  'case-sensitive': ['case-sensitive', 'font', 'letter', 'caps', 'capital', 'typography', 'text', 'search', 'match'],

  // Search & Exploration
  search: ['search', 'find', 'query', 'magnifier', 'magnifying-glass', 'explore', 'lookup', 'seek', 'inspect', 'scan', 'filter', 'cari', 'temukan'],

  // Users & Profiles
  user: ['user', 'person', 'account', 'profile', 'member', 'avatar', 'human', 'people', 'individual', 'pengguna', 'akun'],
  users: ['users', 'people', 'team', 'group', 'crowd', 'members', 'community', 'pengguna'],
  group: ['group', 'team', 'users', 'people', 'community', 'organization', 'members', 'kelompok', 'tim'],

  // Home & Architecture
  house: ['house', 'home', 'building', 'dashboard', 'homepage', 'estate', 'property', 'residence', 'rumah', 'beranda'],
  houses: ['houses', 'village', 'neighborhood', 'homes', 'community', 'residence', 'estate'],

  // Security & Locks
  shield: ['shield', 'security', 'protect', 'protection', 'guard', 'defense', 'safety', 'secure', 'safe', 'tameng', 'keamanan'],
  lock: [
    'lock',
    'security',
    'keyhole',
    'secure',
    'padlock',
    'private',
    'privacy',
    'protect',
    'protection',
    'safety',
    'auth',
    'kunci',
    'gembok',
    'terkunci',
    'aman',
  ],
  key: [
    'key',
    'lock',
    'access',
    'secret',
    'password',
    'passkey',
    'passcode',
    'pin',
    'credential',
    'token',
    'security',
    'auth',
    'authentication',
    'login',
    'signin',
    'unlock',
    'permission',
    'license',
    'encryption',
    'private-key',
    'api-key',
    'kata-sandi',
    'sandi',
    'kunci',
    'akses',
  ],

  // Travel & Transport
  plane: ['plane', 'airplane', 'aeroplane', 'flight', 'fly', 'airport', 'travel', 'transport', 'pesawat', 'terbang'],
  airlines: ['airlines', 'airline', 'airplane', 'plane', 'flight', 'travel', 'aviation', 'wings', 'maskapai', 'pesawat', 'terbang', 'penerbangan', 'bandara', 'sayap'],

  // Layout, Grid & UI Containers
  grid: ['grid', 'layout', 'table', 'matrix', 'cells', 'kotak', 'susunan', 'tabel', 'petak', 'spreadsheet', 'baris-kolom', 'widget'],
  layout: ['layout', 'dashboard', 'template', 'view', 'workspace', 'interface', 'structure', 'tata-letak', 'kerangka', 'struktur', 'wireframe', 'desain', 'panel', 'widget', 'modul'],
  panel: ['panel', 'sidebar', 'drawer', 'sheet', 'dock', 'window', 'bilah', 'jendela', 'kompartemen', 'kolom', 'layout', 'widget', 'kontainer'],
  panels: ['panels', 'sidebar', 'drawer', 'sheet', 'dock', 'windows', 'bilah', 'jendela', 'multi-panel', 'kompartemen', 'layout', 'widget', 'modul'],
  columns: ['columns', 'grid', 'vertical', 'split', 'divide', 'layout', 'kolom', 'tata-letak', 'pembagian', 'multi-kolom'],
  gallery: ['gallery', 'images', 'photos', 'media', 'carousel', 'slider', 'thumbnails', 'showcase', 'galeri', 'gambar', 'foto', 'pratinjau', 'portofolio'],
  grip: ['grip', 'drag', 'handle', 'reorder', 'move', 'grab', 'sort', 'dots', 'geser', 'tarik', 'pegangan', 'urutkan'],
  gap: ['gap', 'spacing', 'margin', 'padding', 'space', 'distance', 'jarak', 'spasi', 'renggang', 'pemisah'],
  notification: ['notification', 'alert', 'notice', 'reminder', 'bell', 'pemberitahuan', 'notifikasi', 'pengingat'],

  // Power & Tech
  plug: ['plug', 'power', 'cable', 'connect', 'connection', 'electric', 'energy', 'socket', 'colokan', 'listrik'],

  // UI Elements & Badges
  heart: ['heart', 'love', 'like', 'favorite', 'health', 'romance', 'suka', 'favorit', 'hati'],
  flag: ['flag', 'mark', 'bookmark', 'report', 'banner', 'pennant', 'golf', 'triangle', 'country', 'bendera'],

  // Art & Design
  brush: ['brush', 'paint', 'draw', 'art', 'color', 'tool', 'kuas', 'lukis', 'design'],
  highlighter: ['highlighter', 'marker', 'pen', 'draw', 'highlight', 'text', 'stabilo', 'mark', 'color'],

  // Marketing & Commerce
  ad: ['ad', 'advertisement', 'advertising', 'promo', 'sponsor', 'marketing', 'campaign', 'commercial', 'iklan', 'promosi'],

  // Vehicles & Logistics
  van: ['van', 'vehicle', 'car', 'delivery', 'transport', 'cargo', 'shipping', 'automobile', 'mobil', 'kendaraan', 'kurir', 'ekspedisi'],

  // Files & Folders
  file: ['file', 'document', 'page', 'doc', 'paper', 'berkas', 'dokumen', 'sheet', 'draft'],
  files: ['files', 'documents', 'pages', 'docs', 'papers', 'berkas', 'dokumen', 'collection'],
  folder: ['folder', 'directory', 'archive', 'storage', 'files', 'map', 'direktori', 'arsip'],

  // Communication, Social & UI
  message: ['message', 'chat', 'comment', 'bubble', 'conversation', 'talk', 'sms', 'pesan', 'obrolan', 'komentar', 'diskusi'],
  mail: ['mail', 'email', 'envelope', 'letter', 'inbox', 'message', 'surat', 'pesan', 'surel', 'kirim', 'kontak'],
  phone: ['phone', 'telephone', 'call', 'contact', 'dial', 'telepon', 'panggilan', 'hubungi', 'kontak', 'ring'],
  send: ['send', 'paper-plane', 'flight', 'message', 'kirim', 'pesan', 'share'],
  reply: ['reply', 'back', 'respond', 'arrow', 'balas', 'kembali', 'respon'],
  share: ['share', 'sharing', 'connect', 'social', 'bagikan', 'sebar', 'network', 'tautan'],
  download: ['download', 'unduh', 'save', 'get', 'arrow-down', 'file', 'ambil', 'simpan'],
  upload: ['upload', 'unggah', 'send', 'arrow-up', 'file', 'kirim'],
  menu: ['menu', 'hamburger', 'navigation', 'options', 'lines', 'navigasi', 'daftar', 'opsi'],
  moon: ['moon', 'night', 'dark', 'dark-mode', 'crescent', 'malam', 'bulan', 'gelap', 'tidur'],
  sun: ['sun', 'sunny', 'light', 'brightness', 'day', 'solar', 'warmth', 'matahari', 'siang', 'terang', 'cerah'],
  star: ['star', 'favorite', 'rating', 'vip', 'premium', 'bintang', 'ulasan', 'favorit'],
  bookmark: ['bookmark', 'save', 'favorite', 'ribbon', 'mark', 'tag', 'baca', 'tandai', 'simpan'],
  charging: ['charging', 'charge', 'battery', 'power', 'electric', 'isi-daya', 'baterai', 'listrik'],
  text: ['text', 'typography', 'font', 'align', 'paragraph', 'teks', 'tulisan', 'huruf', 'format'],
  log: ['log', 'sign', 'account', 'auth', 'access', 'masuk', 'keluar'],
  wifi: ['wifi', 'wireless', 'network', 'internet', 'connection', 'hotspot', 'sinyal', 'jaringan', 'nirkabel', 'koneksi'],
  power: ['power', 'turn-off', 'on-off', 'shutdown', 'daya', 'listrik', 'daya-listrik', 'tombol-daya', 'energi'],
  medal: ['medal', 'award', 'trophy', 'winner', 'champion', 'achievement', 'badge', 'ribbon', 'medali', 'juara', 'penghargaan'],
  blocks: ['blocks', 'cube', 'modular', 'shapes', 'toy', 'balok', 'kotak', 'komponen', 'kubus', 'balok-susun'],
  refresh: ['refresh', 'reload', 'sync', 'repeat', 'putar', 'muat-ulang', 'segarkan', 'putar-balik', 'ulang'],
  play: ['play', 'start', 'resume', 'media', 'player', 'video', 'audio', 'putar', 'mulai'],
  pause: ['pause', 'hold', 'break', 'player', 'media', 'jeda', 'berhenti-sebentar'],
  fast: ['fast', 'forward', 'fast-forward', 'speed', 'cepat', 'maju-cepat'],
  skip: ['skip', 'jump', 'next', 'previous', 'lompat', 'lewati'],
  step: ['step', 'frame', 'advance', 'langkah'],

  // Shapes, Boxes, Packages & Tags (New Batch + Indonesian Synonyms)
  square: ['square', 'box', 'shape', 'rectangle', 'frame', 'kotak', 'persegi', 'bentuk', 'bingkai'],
  squares: ['squares', 'boxes', 'shapes', 'layers', 'overlap', 'kotak', 'persegi', 'bentuk', 'gabung', 'iris'],
  squircle: ['squircle', 'rounded-square', 'shape', 'kotak-tumpul', 'persegi-tumpul', 'bentuk'],
  circle: ['circle', 'round', 'ring', 'dot', 'shape', 'lingkaran', 'bulat', 'bundar', 'bentuk'],
  package: ['package', 'box', 'parcel', 'delivery', 'shipping', 'cargo', 'product', 'npm', 'library', 'paket', 'kotak', 'kardus', 'kirim', 'pengiriman'],
  archive: ['archive', 'box', 'storage', 'backup', 'history', 'save', 'arsip', 'simpan', 'kotak', 'penyimpanan'],
  box: ['box', 'cube', 'package', 'container', 'parcel', '3d', 'storage', 'kotak', 'kubus', 'kardus', 'paket', 'wadah'],
  boxes: ['boxes', 'cubes', 'packages', 'inventory', 'warehouse', 'cargo', 'storage', 'kotak', 'tumpukan-kotak', 'kardus', 'gudang', 'paket'],
  tag: ['tag', 'label', 'badge', 'price', 'category', 'keyword', 'ticket', 'label-harga', 'penanda', 'kategori', 'etiket'],
  tags: ['tags', 'labels', 'badges', 'categories', 'keywords', 'label-harga', 'penanda', 'kategori', 'banyak-tag'],
  barcode: ['barcode', 'scan', 'sku', 'product', 'code', 'retail', 'price', 'barkode', 'pindai', 'kode-batang', 'produk'],
  hash: ['hash', 'hashtag', 'number', 'pound', 'symbol', 'tag', 'pagar', 'tagar', 'nomor', 'simbol'],
  timer: ['timer', 'stopwatch', 'countdown', 'clock', 'time', 'watch', 'schedule', 'pengatur-waktu', 'hitungan-mundur', 'waktu', 'jam'],
  cable: ['cable', 'wire', 'cord', 'usb', 'connect', 'plug', 'hardware', 'kabel', 'colokan', 'sambungan'],
  'switch-camera': ['switch', 'flip', 'rotate', 'camera', 'photo', 'selfie', 'balik-kamera', 'ganti-kamera', 'kamera'],
  'thumbs-up': ['thumbs-up', 'like', 'approve', 'good', 'agree', 'vote', 'upvote', 'positive', 'suka', 'jempol', 'bagus', 'setuju'],
  'thumbs-down': ['thumbs-down', 'dislike', 'reject', 'bad', 'disagree', 'downvote', 'negative', 'tidak-suka', 'jempol-bawah', 'buruk', 'tolak'],
  'credit-card': ['credit-card', 'card', 'payment', 'pay', 'bank', 'debit', 'finance', 'checkout', 'wallet', 'kartu', 'kartu-kredit', 'pembayaran', 'bayar', 'bank'],
  'id-card': ['id-card', 'identity', 'badge', 'profile', 'card', 'member', 'pass', 'ktp', 'kartu-identitas', 'tanda-pengenal', 'kartu'],
  paperclip: ['paperclip', 'attach', 'attachment', 'clip', 'file', 'document', 'klip', 'lampiran', 'sematkan'],
  signal: ['signal', 'network', 'bars', 'wifi', 'cellular', 'connection', 'antenna', 'sinyal', 'jaringan', 'koneksi'],
  spline: ['spline', 'curve', 'bezier', 'vector', 'path', 'pen-tool', 'kurva', 'vektor', 'garis-lengkung'],
  workflow: ['workflow', 'flowchart', 'nodes', 'pipeline', 'automation', 'process', 'diagram', 'alur-kerja', 'proses', 'otomatisasi'],
  luggage: ['luggage', 'suitcase', 'baggage', 'travel', 'trip', 'vacation', 'koper', 'tas', 'perjalanan', 'liburan'],
  lightbulb: ['lightbulb', 'bulb', 'idea', 'lamp', 'light', 'bright', 'tip', 'lampu', 'bohlam', 'ide', 'terang'],
  space: ['space', 'spacebar', 'keyboard', 'gap', 'spasi', 'jarak'],
  calendars: ['calendar', 'calendars', 'dates', 'schedule', 'planner', 'agenda', 'kalender', 'jadwal'],
  mails: ['mail', 'mails', 'emails', 'inbox', 'messages', 'letters', 'surat', 'pesan', 'surel'],
  messages: ['messages', 'chat', 'comments', 'bubbles', 'conversation', 'talk', 'pesan', 'obrolan', 'komentar'],
  database: ['database', 'db', 'storage', 'server', 'data', 'sql', 'basis-data', 'penyimpanan', 'server'],
  eye: ['eye', 'view', 'show', 'visible', 'preview', 'watch', 'privacy', 'mata', 'lihat', 'tampilkan', 'intip'],
  scan: ['scan', 'scanner', 'qr', 'barcode', 'inspect', 'detect', 'camera', 'pindai', 'pemindai', 'deteksi'],
  volume: ['volume', 'audio', 'sound', 'speaker', 'loud', 'suara', 'audio', 'suara-keras'],
  repeat: ['repeat', 'loop', 'replay', 'cycle', 'ulang', 'putar-ulang', 'siklus'],
  rotate: ['rotate', 'turn', 'spin', 'refresh', 'undo', 'redo', 'putar', 'balik', 'rotasi'],
  shuffle: ['shuffle', 'random', 'mix', 'music', 'acak', 'campur'],
  crop: ['crop', 'trim', 'cut', 'resize', 'image', 'potong', 'pangkas', 'gambar'],
  eraser: ['eraser', 'erase', 'clear', 'remove', 'rubber', 'penghapus', 'hapus', 'bersihkan'],
  flatten: ['flatten', 'layers', 'merge', 'combine', 'vector', 'ratakan', 'gabung-layer'],
  combine: ['combine', 'merge', 'join', 'unite', 'group', 'gabung', 'satukan'],
  merge: ['merge', 'combine', 'join', 'git', 'branch', 'gabung', 'satukan'],
  convert: ['convert', 'transform', 'morph', 'change', 'shape', 'ubah', 'konversi', 'ganti-bentuk'],
  expand: ['expand', 'enlarge', 'maximize', 'fullscreen', 'zoom-in', 'perbesar', 'lebarkan', 'penuh'],
  shrink: ['shrink', 'collapse', 'minimize', 'zoom-out', 'perkecil', 'ciutkan'],
  maximize: ['maximize', 'fullscreen', 'enlarge', 'expand', 'perbesar', 'layar-penuh'],
  fullscreen: ['fullscreen', 'maximize', 'expand', 'screen', 'layar-penuh', 'perbesar'],
  frame: ['frame', 'artboard', 'crop', 'border', 'grid', 'bingkai', 'kerangka'],
  scale: ['scale', 'resize', 'transform', '3d', 'measure', 'skala', 'ukuran', 'ubah-ukuran'],
  scaling: ['scaling', 'resize', 'expand', 'ratio', 'skala', 'perbesar', 'rasio'],
  slice: ['slice', 'cut', 'knife', 'trim', 'export', 'iris', 'potong'],
  loader: ['loader', 'loading', 'spinner', 'wait', 'progress', 'memuat', 'proses', 'tunggu'],
  eject: ['eject', 'remove', 'unmount', 'disc', 'media', 'keluarkan', 'copot'],
  forward: ['forward', 'next', 'share', 'skip', 'teruskan', 'maju'],
  delete: ['delete', 'backspace', 'remove', 'clear', 'erase', 'hapus', 'batal'],
  'external-link': ['external-link', 'open', 'new-tab', 'url', 'redirect', 'tautan-luar', 'buka-tab'],
  presentation: ['presentation', 'slides', 'deck', 'chart', 'meeting', 'presentasi', 'slide', 'rapat'],
  baseline: ['baseline', 'typography', 'text', 'font', 'underline', 'teks', 'tipografi', 'garis-bawah'],
  italic: ['italic', 'slant', 'typography', 'text', 'font', 'huruf-miring', 'miring', 'teks'],
  underline: ['underline', 'text', 'font', 'typography', 'garis-bawah', 'teks'],
  subscript: ['subscript', 'typography', 'text', 'math', 'subskrip', 'indeks-bawah'],
  superscript: ['superscript', 'typography', 'text', 'exponent', 'math', 'superskrip', 'pangkat'],
  'a-large-small': ['font-size', 'text-size', 'typography', 'scale', 'ukuran-huruf', 'teks'],
  ampersand: ['ampersand', 'and', 'symbol', 'typography', 'dan', 'simbol'],
  ampersands: ['ampersand', 'ampersands', 'and', 'logic', 'dan', 'simbol'],
  decimals: ['decimals', 'number', 'digits', 'math', 'float', 'desimal', 'angka'],
  git: ['git', 'version-control', 'code', 'repository', 'developer', 'repositori', 'kode'],
  'pull-request': ['pull-request', 'pr', 'git', 'merge', 'code', 'kode'],
  graph: ['graph', 'network', 'nodes', 'hub', 'diagram', 'grafik', 'jaringan', 'node'],
  clef: ['clef', 'music', 'note', 'melody', 'sound', 'musik', 'nada', 'kunci-nada'],
  eighth: ['note', 'music', 'melody', 'song', 'sound', 'nada', 'not-balok', 'musik'],
  half: ['note', 'music', 'melody', 'song', 'sound', 'nada', 'not-balok', 'musik'],
  sixteenth: ['note', 'music', 'melody', 'song', 'sound', 'nada', 'not-balok', 'musik'],
  door: ['door', 'entrance', 'exit', 'room', 'building', 'pintu', 'masuk', 'keluar'],
  'serving-dome': ['serving-dome', 'cloche', 'food', 'restaurant', 'service', 'menu', 'makanan', 'restoran', 'sajian'],
  info: ['info', 'information', 'about', 'details', 'help', 'informasi', 'tentang', 'detail'],
  list: ['list', 'items', 'menu', 'rows', 'daftar', 'baris'],
  chevron: ['chevron', 'arrow', 'caret', 'direction', 'navigation', 'panah', 'arah'],
  stop: ['stop', 'halt', 'end', 'square', 'berhenti', 'kotak', 'selesai'],
  locate: ['locate', 'location', 'gps', 'target', 'crosshair', 'pin', 'position', 'find-me', 'lokasi', 'posisi', 'titik-lokasi', 'lacak'],
  mailbox: ['mailbox', 'mail', 'postbox', 'letterbox', 'inbox', 'post', 'kotak-surat', 'kotak-pos', 'surat'],
  map: ['map', 'location', 'navigation', 'gps', 'directions', 'place', 'world', 'peta', 'lokasi', 'navigasi', 'tempat', 'arah'],
  martini: ['martini', 'cocktail', 'drink', 'bar', 'glass', 'beverage', 'party', 'nightlife', 'gelas', 'minuman', 'koktail', 'pesta'],
  coffee: ['coffee', 'cup', 'mug', 'drink', 'cafe', 'espresso', 'java', 'gelas', 'cangkir', 'kopi', 'minuman'],
  'cup-soda': ['cup', 'soda', 'drink', 'beverage', 'straw', 'cold-drink', 'takeaway', 'gelas', 'sedotan', 'minuman', 'soda'],
  mug: ['mug', 'cup', 'coffee', 'tea', 'hot-drink', 'ceramic', 'gelas', 'cangkir', 'kopi', 'teh', 'minuman'],
  'tea-cup': ['tea', 'tea-cup', 'cup', 'hot-drink', 'cafe', 'saucer', 'gelas', 'cangkir', 'teh', 'minuman'],
  wine: ['wine', 'glass', 'drink', 'alcohol', 'bar', 'beverage', 'cocktail', 'gelas', 'anggur', 'minuman'],
  wineglass: ['wineglass', 'wine', 'glass', 'fragile', 'drink', 'triangle', 'gelas', 'gelas-kaca', 'pecah-belah', 'minuman'],
  baggage: ['baggage', 'luggage', 'suitcase', 'airport', 'claim', 'travel', 'bagasi', 'koper', 'bandara', 'perjalanan'],
  ban: ['ban', 'block', 'forbidden', 'prohibit', 'stop', 'disable', 'larangan', 'blokir', 'dilarang'],
  binary: ['binary', 'code', 'data', '01', 'programming', 'computer', 'biner', 'kode', 'koding'],
  blend: ['blend', 'mix', 'gradient', 'layers', 'design', 'color', 'campur', 'gradasi', 'warna'],
  bluetooth: ['bluetooth', 'wireless', 'connect', 'device', 'pairing', 'nirkabel', 'koneksi', 'perangkat'],
  bolt: ['bolt', 'nut', 'screw', 'hardware', 'settings', 'tool', 'baut', 'mur', 'perkakas'],
  'bring-to-front': ['bring-to-front', 'front', 'layers', 'arrange', 'order', 'z-index', 'bawa-ke-depan', 'depan', 'susun'],
  building: ['building', 'office', 'architecture', 'company', 'apartment', 'city', 'gedung', 'bangunan', 'kantor', 'perusahaan'],
  buildings: ['buildings', 'offices', 'city', 'skyline', 'architecture', 'complex', 'gedung', 'bangunan', 'kota', 'perkantoran'],
  'circuit-board': ['circuit', 'pcb', 'electronics', 'chip', 'hardware', 'board', 'papan-sirkuit', 'elektronik', 'chip'],
  citrus: ['citrus', 'orange', 'lemon', 'lime', 'fruit', 'food', 'fresh', 'jeruk', 'lemon', 'buah', 'segar'],
  clapperboard: ['clapperboard', 'movie', 'film', 'cinema', 'video', 'shoot', 'director', 'film', 'video', 'bioskop', 'syuting'],
  command: ['command', 'cmd', 'mac', 'keyboard', 'shortcut', 'key', 'perintah', 'tombol', 'pintas'],
  compass: ['compass', 'navigation', 'direction', 'explore', 'north', 'map', 'kompas', 'arah', 'navigasi', 'jelajah'],
  cone: ['cone', '3d', 'shape', 'geometry', 'traffic', 'kerucut', 'geometri', 'bentuk'],
  construction: ['construction', 'barrier', 'work', 'building', 'roadblock', 'maintenance', 'konstruksi', 'pembangunan', 'perbaikan'],
  contact: ['contact', 'address-book', 'profile', 'user', 'card', 'phone', 'kontak', 'kartu-nama', 'profil'],
  container: ['container', 'shipping', 'cargo', 'docker', 'box', 'logistics', 'kontainer', 'peti-kemas', 'logistik', 'kargo'],
  contrast: ['contrast', 'brightness', 'theme', 'color', 'half', 'edit', 'kontras', 'kecerahan', 'tema', 'warna'],
  cookie: ['cookie', 'biscuit', 'privacy', 'browser', 'food', 'snack', 'kue', 'biskuit', 'kuki', 'privasi'],
  cooking: ['cooking', 'pot', 'kitchen', 'food', 'boil', 'culinary', 'panci', 'masak', 'dapur', 'makanan'],
  copyleft: ['copyleft', 'license', 'open-source', 'copyright', 'free', 'lisensi', 'hak-cipta', 'terbuka'],
  cpu: ['cpu', 'processor', 'chip', 'computer', 'hardware', 'compute', 'prosesor', 'chip', 'komputer', 'perangkat-keras'],
  'creative-commons': ['creative-commons', 'cc', 'license', 'copyright', 'open', 'lisensi', 'hak-cipta'],
  cross: ['cross', 'plus', 'medical', 'health', 'hospital', 'aid', 'salib', 'palang', 'medis', 'kesehatan'],
  crosshair: ['crosshair', 'target', 'aim', 'focus', 'gps', 'cursor', 'bidik', 'target', 'fokus'],
  crown: ['crown', 'king', 'queen', 'royal', 'vip', 'premium', 'winner', 'mahkota', 'raja', 'vip', 'juara'],
  cuboid: ['cuboid', 'box', '3d', 'cube', 'geometry', 'shape', 'balok', 'kubus', 'geometri'],
  currency: ['currency', 'money', 'finance', 'exchange', 'cash', 'payment', 'mata-uang', 'uang', 'keuangan'],
  cylinder: ['cylinder', 'tube', '3d', 'database', 'geometry', 'shape', 'silinder', 'tabung', 'geometri'],
  'dollar-sign': ['dollar', 'usd', 'money', 'currency', 'finance', 'price', 'payment', 'dolar', 'uang', 'mata-uang', 'harga'],
  euro: ['euro', 'eur', 'money', 'currency', 'finance', 'payment', 'uang', 'mata-uang', 'keuangan'],
  donut: ['donut', 'doughnut', 'cake', 'food', 'snack', 'sweet', 'ring', 'donat', 'kue', 'makanan'],
  droplet: ['droplet', 'water', 'drop', 'liquid', 'rain', 'humidity', 'tetes', 'tetes-air', 'air', 'cairan'],
  droplets: ['droplets', 'water', 'drops', 'liquid', 'rain', 'wet', 'tetes-air', 'air', 'cairan'],
  egg: ['egg', 'food', 'breakfast', 'kitchen', 'fried', 'telur', 'makanan', 'sarapan', 'dapur'],
  ellipse: ['ellipse', 'oval', 'shape', 'geometry', 'egg-shaped', 'elips', 'oval', 'lonjong', 'bentuk'],
  ellipsis: ['ellipsis', 'dots', 'more', 'menu', 'options', 'elipsis', 'titik-tiga', 'opsi', 'lainnya'],
  equal: ['equal', 'equals', 'math', 'same', 'approximate', 'not-equal', 'sama-dengan', 'matematika', 'tidak-sama'],
  exclamation: ['exclamation', 'exclamation-mark', 'exclamation-point', 'alert', 'warning', 'important', 'caution', 'notice', 'attention', 'tanda-seru', 'peringatan', 'perhatian', 'bahaya'],
  hd: ['hd', 'high-definition', 'resolution', 'video', 'quality', 'screen', 'resolusi-tinggi', 'video', 'kualitas'],
  hexagon: ['hexagon', 'polygon', 'shape', 'geometry', '6-sided', 'segi-enam', 'heksagon', 'bentuk', 'geometri'],
  megaphone: ['megaphone', 'loudspeaker', 'announcement', 'broadcast', 'bullhorn', 'promo', 'marketing', 'campaign', 'toa', 'pengeras-suara', 'pengumuman', 'kampanye'],
  mouse: ['mouse', 'cursor', 'pointer', 'click', 'hardware', 'scroll', 'tetikus', 'kursor', 'klik'],
  'pen-tool': ['pen', 'pen-tool', 'vector', 'bezier', 'path', 'curve', 'illustrator', 'figma', 'vektor', 'kurva', 'desain'],
  scroll: ['scroll', 'parchment', 'document', 'script', 'paper', 'history', 'certificate', 'gulungan', 'naskah', 'dokumen', 'sertifikat'],
  dock: ['dock', 'taskbar', 'panel', 'bar', 'layout', 'window', 'bilah', 'dok', 'panel-bawah'],
  hand: ['hand', 'palm', 'grab', 'drag', 'cursor', 'pointer', 'gesture', 'touch', 'tangan', 'pegang', 'geser', 'tunjuk'],
  'line-dot': ['line-dot', 'line', 'dot', 'align', 'divider', 'marker', 'garis', 'titik', 'penanda', 'pembatas'],
  margin: ['margin', 'spacing', 'padding', 'border', 'bounds', 'layout', 'jarak', 'tepi', 'batas', 'spasi'],
  parentheses: ['parentheses', 'brackets', 'code', 'math', 'syntax', 'grouping', 'tanda-kurung', 'kurung-biasa', 'kode'],
  phi: ['phi', 'greek', 'golden-ratio', 'diameter', 'math', 'symbol', 'simbol-phi', 'matematika', 'rasio-emas'],
  'remove-background': ['remove-background', 'cutout', 'transparent', 'mask', 'isolate', 'ai', 'photo', 'hapus-latar', 'hapus-background', 'transparan', 'potong-latar'],
  replace: ['replace', 'find-replace', 'swap', 'substitute', 'text', 'edit', 'ganti', 'tukar', 'ubah-teks'],
  rewind: ['rewind', 'back', 'previous', 'media', 'player', 'video', 'audio', 'mundur', 'mundur-cepat', 'putar-balik'],
  eject: ['eject', 'remove', 'unmount', 'disc', 'media', 'player', 'keluarkan', 'copot'],
  route: ['route', 'path', 'navigation', 'directions', 'gps', 'map', 'journey', 'rute', 'jalur', 'navigasi', 'arah'],
  rss: ['rss', 'feed', 'subscribe', 'podcast', 'blog', 'news', 'syndication', 'umpan', 'berita', 'langganan'],
  section: ['section', 'frame', 'group', 'container', 'layout', 'figma', 'area', 'bagian', 'seksi', 'area', 'grup'],
  'select-area': ['select-area', 'marquee', 'selection', 'crop', 'region', 'box', 'cursor', 'pilih-area', 'seleksi', 'blok'],
  armchair: ['armchair', 'chair', 'seat', 'furniture', 'lounge', 'sofa', 'kursi', 'kursi-santai', 'mebel', 'furnitur'],
  sofa: ['sofa', 'couch', 'chair', 'furniture', 'living-room', 'seat', 'sofa', 'kursi', 'mebel', 'furnitur', 'ruang-tamu'],
  'armenian-dram': ['armenian-dram', 'dram', 'currency', 'money', 'finance', 'amd', 'mata-uang', 'uang', 'keuangan'],
  'azerbaijani-manat': ['azerbaijani-manat', 'manat', 'currency', 'money', 'finance', 'azn', 'mata-uang', 'uang', 'keuangan'],
  asterisk: ['asterisk', 'star', 'required', 'wildcard', 'password', 'symbol', 'bintang', 'tanda-bintang', 'wajib'],
  asterism: ['asterism', 'stars', 'punctuation', 'typography', 'symbol', 'bintang', 'simbol', 'tipografi'],
  astroid: ['astroid', 'star', 'diamond', 'sparkle', 'geometry', 'shape', 'bintang', 'belah-ketupat', 'geometri'],
  atom: ['atom', 'science', 'chemistry', 'physics', 'molecule', 'nuclear', 'react', 'sains', 'kimia', 'fisika', 'molekul'],
  avocado: ['avocado', 'fruit', 'food', 'healthy', 'vegan', 'diet', 'alpukat', 'buah', 'makanan', 'sehat'],
  award: ['award', 'medal', 'trophy', 'prize', 'winner', 'achievement', 'badge', 'penghargaan', 'juara', 'prestasi', 'medali', 'piala'],
  axe: ['axe', 'hatchet', 'wood', 'chop', 'tool', 'lumber', 'craft', 'kapak', 'alat', 'kayu', 'tebang', 'perkakas'],
  axis: ['axis', '3d', 'coordinates', 'geometry', 'space', 'xyz', 'sumbu', 'koordinat', 'geometri', 'ruang'],
  letter: ['letter', 'alphabet', 'character', 'text', 'font', 'typography', 'huruf', 'abjad', 'karakter'],
  rocket: ['rocket', 'launch', 'space', 'spaceship', 'startup', 'fast', 'boost', 'roket', 'luncur', 'antariksa', 'cepat'],
  scissors: ['scissors', 'scissor', 'cut', 'trim', 'crop', 'clip', 'snips', 'gunting', 'potong', 'pangkas'],
  spaceship: ['spaceship', 'rocket', 'space', 'ufo', 'sci-fi', 'launch', 'pesawat-luar-angkasa', 'antariksa', 'roket', 'luar-angkasa'],
  variable: ['variable', 'math', 'algebra', 'code', 'function', 'x', 'variabel', 'aljabar', 'matematika', 'kode'],
};

// Suffix modifier tags
const SUFFIX_DICTIONARY = {
  text: ['text', 'lines', 'content', 'tulisan', 'teks', 'paragraf', 'write'],
  closed: ['closed', 'locked', 'folder-closed', 'tertutup'],
  keyhole: ['keyhole', 'lock', 'security', 'access', 'auth', 'lubang-kunci', 'kunci'],
  check: ['check', 'done', 'success', 'verified', 'approved', 'ok', 'completed', 'tick', 'confirm', 'centang', 'selesai', 'benar', 'sukses', 'setuju', 'checklist'],
  plus: ['plus', 'add', 'create', 'new', 'insert', 'more', 'tambah', 'baru', 'buat'],
  minus: ['minus', 'remove', 'delete', 'exclude', 'reduce', 'less', 'kurang', 'hapus'],
  off: ['off', 'slash', 'disabled', 'turn-off', 'inactive', 'mute', 'mati', 'nonaktif', 'garis-miring', 'strip'],
  off2: ['off', 'disabled', 'silent', 'slash'],
  dot: ['dot', 'status', 'indicator', 'online', 'badge'],
  play: ['play', 'start', 'resume', 'video', 'player'],
  pause: ['pause', 'hold', 'break', 'player'],
  stop: ['stop', 'halt', 'end', 'square'],
  cloud: ['cloud', 'server', 'network', 'storage', 'sync', 'remote'],
  cog: ['cog', 'gear', 'settings', 'configuration', 'preferences', 'options', 'setup'],
  up: ['up', 'upload', 'arrow', 'outbound', 'send', 'atas', 'naik'],
  down: ['down', 'download', 'arrow', 'inbound', 'receive', 'bawah', 'turun'],
  left: ['left', 'kiri', 'barat', 'kembali', 'mundur', 'undo'],
  right: ['right', 'kanan', 'timur', 'maju', 'lanjut', 'next'],
  'down-left': ['down-left', 'southwest', 'diagonal', 'bawah-kiri', 'serong-bawah-kiri', 'panah-serong'],
  'down-right': ['down-right', 'southeast', 'diagonal', 'bawah-kanan', 'serong-bawah-kanan', 'panah-serong'],
  'up-left': ['up-left', 'northwest', 'diagonal', 'atas-kiri', 'serong-atas-kiri', 'panah-serong'],
  'up-right': ['up-right', 'northeast', 'diagonal', 'atas-kanan', 'serong-atas-kanan', 'panah-serong'],
  dash: ['dash', 'dashed', 'strip', 'garis-putus', 'putus-putus'],
  wide: ['wide', 'lebar', 'broad', 'panah-lebar'],
  dots: ['dots', 'pin', 'code', 'titik', 'titik-titik', 'digit', 'kunci-titik'],
  group: ['group', 'users', 'team', 'community', 'people', 'kelompok', 'grup', 'tim'],
  x: ['x', 'cancel', 'close', 'error', 'dismiss', 'reject', 'remove', 'delete', 'clear', 'silang', 'batal', 'tutup', 'hapus'],
  mac: ['mac', 'apple', 'imac', 'desktop', 'retina'],
  camera: ['camera', 'webcam', 'video', 'optic'],
  activity: ['activity', 'pulse', 'graph', 'health', 'vital'],
  sleep: ['sleep', 'night', 'snooze', 'bed', 'rest', 'nap', 'zzz'],
  ring: ['ring', 'alerting', 'vibrate', 'chime', 'active'],
  sparkles: ['sparkles', 'ai', 'magic', 'generate', 'prompt', 'assist', 'smart'],
  ruler: ['ruler', 'measure', 'precision', 'blueprint', 'draft'],
  square: ['square', 'form', 'document', 'note'],
  line: ['line', 'stroke', 'underline'],
  round: ['round', 'circle', 'circular'],
  oval: ['oval', 'ellipse', 'egg-shaped'],
  record: ['record', 'recording', 'dot', 'live', 'on-air'],
  'screen-share': ['screen-share', 'share', 'cast', 'stream', 'broadcast', 'airplay'],
  'screen-share-off': ['screen-share-off', 'stop-sharing', 'disabled'],
  code: ['code', 'developer', 'coding', 'html', 'bracket', 'syntax', 'programming', 'dev', 'script', 'source'],
  'exclamation-point': ['exclamation', 'alert', 'warning', 'important', 'caution', 'notice', 'attention', 'mark', 'point', 'peringatan'],
  fading: ['fading', 'history', 'recent', 'countdown', 'expire', 'expired', 'temporary', 'fade', 'schedule'],
  slash: ['slash', 'off', 'disabled', 'clear', 'cancel', 'strip', 'garis-miring', 'nonaktif', 'batal', 'mati', 'inactive'],
  dashed: ['dashed', 'dotted', 'placeholder', 'border', 'garis-putus', 'putus-putus'],
  close: ['close', 'hide', 'collapse', 'tutup', 'sembunyikan'],
  open: ['open', 'show', 'expand', 'buka', 'tampilkan'],
  start: ['start', 'first', 'left', 'beginning', 'awal', 'kiri'],
  end: ['end', 'last', 'right', 'akhir', 'kanan'],
  horizontal: ['horizontal', 'landscape', 'row', 'mendatar', 'baris', 'horizontal'],
  vertical: ['vertical', 'portrait', 'column', 'tegak', 'vertikal'],
  thumbnails: ['thumbnails', 'preview', 'grid', 'gallery', 'pratinjau', 'foto-kecil'],
  circles: ['circles', 'round', 'geometric', 'lingkaran', 'bulat'],
  'squares-circles': ['squares', 'circles', 'geometric', 'shapes', 'kotak-lingkaran'],
  clover: ['clover', 'flower', 'leaf', 'shape', 'daun', 'kelopak'],
  freeform: ['freeform', 'canvas', 'board', 'bebas', 'kanvas'],
  dashboard: ['dashboard', 'admin', 'panel', 'overview', 'ringkasan', 'dasbor'],
  template: ['template', 'preset', 'boilerplate', 'layout', 'cetak-biru'],
  'arrow-down': ['arrow-down', 'down', 'decrease', 'countdown'],
  'arrow-up': ['arrow-up', 'up', 'increase', 'fast-forward'],
  'arrow-left': ['arrow-left', 'left', 'rewind', 'back', 'undo', 'past'],
  'arrow-right': ['arrow-right', 'right', 'forward', 'next', 'future'],
  landing: ['landing', 'arrive', 'arrival', 'mendarat'],
  takeoff: ['takeoff', 'departure', 'depart', 'lepas-landas'],
  taxi: ['taxi', 'runway', 'ground', 'roll'],
  tilt: ['tilt', 'angle', 'maneuver', 'rotate'],
  side: ['side', 'profile', 'horizontal'],
  ban: ['ban', 'block', 'forbidden', 'prohibit', 'blokir'],
  half: ['half', 'split', 'partial', 'separuh'],
  corner: ['corner', 'edge', 'sudut'],
  'question-mark': ['question', 'help', 'faq', 'ask', 'query', 'bantuan', 'tanya'],
  ellipsis: ['ellipsis', 'more', 'options', 'dots', 'menu'],
  open: ['open', 'unlocked', 'access', 'terbuka'],
  collaboration: ['collaboration', 'collab', 'partnership', 'teamwork', 'cooperation', 'kerjasama'],
  star: ['star', 'favorite', 'rating', 'vip', 'premium', 'bintang'],
  golf: ['golf', 'sport', 'hole', 'green'],
  triangle: ['triangle', 'triangel', 'delta', 'shape'],
  triangel: ['triangle', 'triangel', 'delta', 'shape'],
  pen: ['pen', 'write', 'edit', 'draw', 'sketch', 'design', 'tulis', 'edit-user'],
  lock: ['lock', 'security', 'secure', 'protect', 'kunci', 'gembok'],
  key: ['key', 'access', 'secret', 'password', 'passkey', 'credential', 'auth', 'token', 'kunci', 'sandi'],
  shield: ['shield', 'security', 'protect', 'protection', 'guard', 'safety', 'tameng', 'keamanan'],
  search: ['search', 'find', 'query', 'explore', 'lookup', 'cari'],
  house: ['house', 'home', 'building', 'property', 'rumah'],
  plug: ['plug', 'power', 'connect', 'electric', 'colokan', 'listrik'],
  crack: ['crack', 'broken', 'broken-heart', 'damage', 'split', 'patah', 'kecewa'],
  pulse: ['pulse', 'heartbeat', 'activity', 'ecg', 'cardio', 'health', 'vital', 'detak-jantung'],
  brush: ['brush', 'paint', 'draw', 'kuas', 'lukis'],
  drizzle: ['drizzle', 'rain', 'weather', 'gerimis', 'rintik'],
  fog: ['fog', 'mist', 'haze', 'weather', 'kabut'],
  hail: ['hail', 'ice', 'weather', 'hujan-es'],
  lightning: ['lightning', 'storm', 'petir', 'kilat', 'badai'],
  snow: ['snow', 'cold', 'winter', 'ice', 'salju', 'dingin'],
  rain: ['rain', 'water', 'weather', 'hujan', 'air'],
  wind: ['wind', 'storm', 'weather', 'angin', 'badai'],
  'rain-wind': ['rain', 'wind', 'storm', 'hujan-angin', 'badai'],
  'cloud-lightning': ['lightning', 'storm', 'thunder', 'petir', 'kilat', 'badai'],
  xml: ['xml', 'html', 'markup', 'code', 'syntax'],
  indent: ['indent', 'tab', 'spacing', 'paragraph', 'paragraf'],
  'indent-increase': ['indent', 'increase', 'margin', 'tab', 'geser-kanan'],
  'indent-decrease': ['indent', 'decrease', 'margin', 'tab', 'geser-kiri'],
  axis: ['axis', 'center', 'align', 'sumbu', 'pusat'],
  'from-axis': ['from-axis', 'expand', 'diverge', 'luar', 'keluar'],
  'to-axis': ['to-axis', 'collapse', 'converge', 'dalam', 'masuk'],
  right: ['right', 'outgoing', 'send', 'kanan', 'keluar'],
  forwarded: ['forwarded', 'forward', 'teruskan'],
  incoming: ['incoming', 'inbound', 'masuk', 'panggilan-masuk'],
  outgoing: ['outgoing', 'outbound', 'keluar', 'panggilan-keluar'],
  missed: ['missed', 'unanswered', 'tak-terjawab', 'terlewat'],
  high: ['high', 'strong', 'penuh', 'tinggi', 'kuat'],
  low: ['low', 'weak', 'rendah', 'lemah'],
  zero: ['zero', 'none', 'empty', 'kosong', 'nol'],
  ccw: ['ccw', 'counter-clockwise', 'berlawanan-arah-jarum-jam'],
  cw: ['cw', 'clockwise', 'searah-jarum-jam'],
  equal: ['equal', 'equals', 'math', 'same', 'balance', 'sama-dengan', 'seimbang'],
  divide: ['divide', 'division', 'math', 'split', 'bagi', 'pembagian'],
  dimensions: ['dimensions', 'size', 'measure', 'width', 'height', 'scale', 'ukuran', 'dimensi', 'skala'],
  'mouse-pointer': ['cursor', 'mouse', 'pointer', 'click', 'select', 'kursor', 'klik', 'pilih'],
  'mouse-pointer-dashed': ['cursor', 'mouse', 'pointer', 'select', 'area', 'kursor', 'pilih', 'garis-putus'],
  chevrons: ['chevrons', 'double-arrow', 'arrows', 'panah-ganda', 'arah'],
  reset: ['reset', 'restart', 'undo', 'refresh', 'ulang', 'atur-ulang', 'muat-ulang'],
  kanban: ['kanban', 'board', 'tasks', 'scrum', 'project', 'papan', 'proyek'],
  'top-solid': ['top-solid', 'border', 'header', 'atas-penuh', 'garis-putus'],
  bottom: ['bottom', 'footer', 'under', 'bawah'],
  one: ['one', 'single', '1', 'satu', 'tunggal'],
  collapse: ['collapse', 'fold', 'minimize', 'ciutkan', 'lipat'],
  expand: ['expand', 'unfold', 'maximize', 'lebarkan', 'buka'],
  lanyard: ['lanyard', 'badge', 'strap', 'id', 'tali-id', 'kartu-nama'],
  squiggle: ['squiggle', 'wave', 'typo', 'grammar', 'underline', 'gelombang', 'ejaan'],
  pointer: ['pointer', 'cursor', 'pen', 'select', 'kursor', 'penunjuk'],
  broken: ['broken', 'corrupted', 'error', 'damaged', 'missing', 'fail', 'rusak', 'pecah', 'gagal', 'gambar-rusak'],
  '0-1': ['sort', 'numeric', 'ascending', 'order', 'filter', 'urut', 'urutan', 'angka', 'naik'],
  '1-0': ['sort', 'numeric', 'descending', 'order', 'filter', 'urut', 'urutan', 'angka', 'turun'],
  'a-z': ['sort', 'alphabetical', 'ascending', 'order', 'filter', 'urut', 'urutan', 'abjad', 'naik'],
  'z-a': ['sort', 'alphabetical', 'descending', 'order', 'filter', 'urut', 'urutan', 'abjad', 'turun'],
  'narrow-wide': ['sort', 'ascending', 'filter', 'narrow', 'wide', 'urut', 'urutan', 'kecil-ke-besar'],
  'wide-narrow': ['sort', 'descending', 'filter', 'wide', 'narrow', 'urut', 'urutan', 'besar-ke-kecil'],
  'from-dot': ['from-dot', 'start', 'origin', 'point', 'dari-titik', 'mulai'],
  'from-line': ['from-line', 'start', 'margin', 'upload', 'dari-garis', 'mulai'],
  'to-dot': ['to-dot', 'target', 'end', 'point', 'ke-titik', 'tujuan'],
  'to-line': ['to-line', 'end', 'limit', 'download', 'ke-garis', 'batas'],
  fixed: ['fixed', 'locked', 'gps', 'accurate', 'terkunci', 'akurat'],
  pinned: ['pin', 'pinned', 'marker', 'location', 'place', 'gps', 'penanda', 'lokasi', 'tersemat'],
  inside: ['inside', 'within', 'inner', 'dalam'],
  click: ['click', 'tap', 'select', 'press', 'pointer', 'klik', 'tekan', 'pilih'],
  tail: ['tail', 'trail', 'cursor', 'pointer', 'ekor', 'kursor'],
  stand: ['stand', 'holder', 'dock', 'desk', 'dudukan'],
  'cross-pen': ['pen', 'brush', 'tool', 'design', 'draw', 'alat-desain', 'kuas', 'gambar'],
  asterisk: ['asterisk', 'star', 'required', 'wildcard', 'password', 'secret', 'bintang', 'tanda-bintang', 'wajib'],
  wallpaper: ['wallpaper', 'background', 'desktop', 'screen', 'theme', 'latar-belakang', 'gambar-latar', 'layar'],
  all: ['all', 'everyone', 'group', 'bulk', 'batch', 'semua', 'semuanya'],
  path: ['path', 'curve', 'text-on-path', 'bezier', 'vector', 'jalur', 'jalur-teks', 'kurva', 'teks-melengkung'],
  top: ['top', 'upper', 'above', 'atas'],
  fist: ['fist', 'hand', 'punch', 'power', 'protest', 'strength', 'kepalan-tangan', 'tinju', 'tangan'],
  connected: ['connected', 'paired', 'link', 'active', 'terhubung', 'tersambung'],
  searching: ['searching', 'scanning', 'discover', 'pair', 'mencari', 'memindai'],
  small: ['small', 'mini', 'tiny', 'little', 'compact', 'kecil', 'mini'],
  cent: ['cent', 'currency', 'money', 'coin', 'finance', 'sen', 'mata-uang', 'uang'],
  'dollar-sign': ['dollar', 'usd', 'money', 'currency', 'finance', 'dolar', 'uang', 'mata-uang'],
  euro: ['euro', 'eur', 'money', 'currency', 'finance', 'uang', 'mata-uang'],
  'indian-rupee': ['rupee', 'inr', 'currency', 'money', 'finance', 'mata-uang', 'uang'],
  'japanese-yen': ['yen', 'jpy', 'currency', 'money', 'finance', 'mata-uang', 'uang'],
  'pound-sterling': ['pound', 'gbp', 'sterling', 'currency', 'money', 'finance', 'mata-uang', 'uang'],
  'russian-ruble': ['ruble', 'rub', 'currency', 'money', 'finance', 'mata-uang', 'uang'],
  'swiss-franc': ['franc', 'chf', 'currency', 'money', 'finance', 'mata-uang', 'uang'],
  'turkish-lira': ['lira', 'try', 'currency', 'money', 'finance', 'mata-uang', 'uang'],
  fried: ['fried', 'sunny-side-up', 'cooking', 'breakfast', 'ceplok', 'goreng', 'sarapan'],
  approximately: ['approximately', 'tilde', 'about', 'math', 'hampir-sama', 'kira-kira'],
  'approximately-not': ['not-equal', 'approximately', 'math', 'tidak-sama', 'bukan'],
  not: ['not', 'not-equal', 'slash', 'math', 'tidak-sama', 'bukan'],
};

let enrichedCount = 0;

for (const file of files) {
  const filePath = path.join(dataIconsDir, file);
  const raw = fs.readFileSync(filePath, 'utf-8');
  const icon = JSON.parse(raw);
  const iconName = (icon.name || file.replace(/\.json$/, '')).trim();

  const tags = new Set(Array.isArray(icon.tags) ? icon.tags : []);

  // Always include the icon name and its parts
  tags.add('iconix');
  tags.add(iconName);
  iconName.split('-').forEach((p) => tags.add(p));

  // Fix known typos
  if (iconName === 'antenna') {
    tags.delete('angle');
    tags.delete('1');
  }

  // Apply base dictionary matches
  for (const [key, words] of Object.entries(TAG_DICTIONARY)) {
    if (iconName === key || iconName.startsWith(`${key}-`)) {
      words.forEach((w) => tags.add(w));
    }
  }

  // Handle clock hour numbers (clock-1 to clock-12)
  const clockHourMatch = iconName.match(/^clock-(\d+)$/);
  if (clockHourMatch) {
    const num = clockHourMatch[1];
    const numberWords = {
      '1': ['one', '1-oclock'],
      '2': ['two', '2-oclock'],
      '3': ['three', '3-oclock'],
      '4': ['four', '4-oclock'],
      '5': ['five', '5-oclock'],
      '6': ['six', '6-oclock'],
      '7': ['seven', '7-oclock'],
      '8': ['eight', '8-oclock'],
      '9': ['nine', '9-oclock'],
      '10': ['ten', '10-oclock'],
      '11': ['eleven', '11-oclock'],
      '12': ['twelve', '12-oclock'],
    };
    if (numberWords[num]) {
      numberWords[num].forEach((w) => tags.add(w));
    }
  }

  // Handle tv-minimalis special case
  if (iconName.startsWith('tv-minimalis')) {
    TAG_DICTIONARY.tv.forEach((w) => tags.add(w));
    tags.add('minimalis');
    tags.add('minimal');
  }
  if (iconName.startsWith('laptop-minimalis')) {
    TAG_DICTIONARY.laptop.forEach((w) => tags.add(w));
    tags.add('minimalis');
    tags.add('minimal');
  }
  if (iconName.startsWith('speaker-minimalis')) {
    TAG_DICTIONARY.speaker.forEach((w) => tags.add(w));
    tags.add('minimalis');
    tags.add('minimal');
  }

  // Apply suffix dictionary matches (skip upload/download arrow tags on thumbs-up/down)
  for (const [suffix, words] of Object.entries(SUFFIX_DICTIONARY)) {
    if ((suffix === 'up' || suffix === 'down') && iconName.startsWith('thumbs-')) {
      continue;
    }
    if (iconName.endsWith(`-${suffix}`) || iconName === suffix) {
      words.forEach((w) => tags.add(w));
    }
  }

  // Cross-reference dashed variants
  if (iconName.includes('dashed')) {
    ['dashed', 'dotted', 'placeholder', 'border', 'garis-putus', 'putus-putus'].forEach((w) => tags.add(w));
  }

  // Cross-reference chevrons
  if (iconName.includes('chevrons')) {
    ['chevrons', 'double-arrow', 'arrows', 'panah-ganda', 'arah'].forEach((w) => tags.add(w));
  }

  // Bidirectional swap arrows
  if (['arrow-down-up', 'arrow-up-down', 'arrow-left-right', 'arrow-right-left'].includes(iconName)) {
    ['swap', 'exchange', 'switch', 'bidirectional', 'tukar', 'bolak-balik', 'dua-arah'].forEach((w) => tags.add(w));
  }

  // Map pins & bell-minimalis
  if (iconName.startsWith('map-pin')) {
    ['pin', 'marker', 'location', 'place', 'gps', 'checkpoint', 'address', 'pin-lokasi', 'penanda', 'lokasi', 'alamat'].forEach((w) => tags.add(w));
  }
  if (iconName.startsWith('bell-minimalis')) {
    ['minimalis', 'minimal', 'lonceng', 'bel', 'notifikasi'].forEach((w) => tags.add(w));
  }

  // Cross-reference inner arrow / chevron / activity / wallpaper / margin / grab
  if (iconName.includes('-arrow-')) {
    ['arrow', 'direction', 'navigation', 'panah', 'arah'].forEach((w) => tags.add(w));
  }
  if (iconName.includes('-chevron-')) {
    ['chevron', 'arrow', 'caret', 'direction', 'panah', 'arah'].forEach((w) => tags.add(w));
  }
  if (iconName.includes('-activity')) {
    ['activity', 'pulse', 'heartbeat', 'ecg', 'health', 'graph', 'aktivitas', 'detak', 'grafik'].forEach((w) => tags.add(w));
  }
  if (iconName.includes('grab')) {
    ['grab', 'drag', 'hold', 'move', 'hand', 'pegang', 'geser', 'seret'].forEach((w) => tags.add(w));
  }
  if (iconName.includes('pointer')) {
    ['pointer', 'cursor', 'click', 'select', 'kursor', 'tunjuk', 'klik'].forEach((w) => tags.add(w));
  }
  if (iconName.includes('lines')) {
    ['lines', 'grid', 'rows', 'columns', 'garis', 'kisi', 'tabel'].forEach((w) => tags.add(w));
  }

  // Handle circle-letter-a..z and letter-a..z
  if (iconName.startsWith('circle-letter-')) {
    ['circle', 'letter', 'alphabet', 'character', 'typography', 'lingkaran', 'huruf', 'abjad', 'karakter'].forEach((w) => tags.add(w));
  }
  if (iconName.startsWith('letter-') && iconName !== 'letter-spacing') {
    ['letter', 'alphabet', 'character', 'typography', 'huruf', 'abjad', 'karakter'].forEach((w) => tags.add(w));
  }

  // Ensure all glass/cup drink icons carry "gelas"
  if (
    ['coffee', 'cup-soda', 'mug', 'tea-cup', 'martini', 'wine', 'wine-off', 'wineglass-triangle'].includes(iconName)
  ) {
    ['gelas', 'drink', 'minuman'].forEach((w) => tags.add(w));
  }

  // Cross-reference off and slash (e.g. disabled, nonaktif, mati, cancel)
  if (iconName.includes('slash')) {
    ['off', 'disabled', 'nonaktif', 'mati', 'inactive', 'garis-miring', 'cancel', 'strip'].forEach((w) => tags.add(w));
  }
  if (iconName.includes('off')) {
    ['slash', 'disabled', 'turn-off', 'nonaktif', 'mati', 'inactive', 'garis-miring', 'strip'].forEach((w) => tags.add(w));
  }

  // Handle grid dimensions & shapes
  if (iconName.includes('2x2')) {
    ['2x2', 'matrix', '4-cells', 'empat-kotak', 'grid'].forEach((w) => tags.add(w));
  }
  if (iconName.includes('3x2')) {
    ['3x2', 'matrix', '6-cells', 'enam-kotak', 'grid'].forEach((w) => tags.add(w));
  }
  if (iconName.includes('3x3')) {
    ['3x3', 'matrix', '9-cells', 'sembilan-kotak', 'grid'].forEach((w) => tags.add(w));
  }

  // Handle column splits
  if (iconName.startsWith('columns-2')) {
    ['2-columns', 'dua-kolom', 'split', 'half', 'kolom'].forEach((w) => tags.add(w));
  }
  if (iconName.startsWith('columns-3')) {
    ['3-columns', 'tiga-kolom', 'three-columns', 'kolom'].forEach((w) => tags.add(w));
  }
  if (iconName.startsWith('columns-4')) {
    ['4-columns', 'empat-kolom', 'four-columns', 'kolom'].forEach((w) => tags.add(w));
  }

  // Handle notification-flag
  if (iconName === 'notification-flag') {
    ['notification', 'flag', 'alert', 'bookmark', 'notice', 'mark', 'bendera', 'notifikasi', 'pemberitahuan'].forEach((w) => tags.add(w));
  }

  // Cross-reference plus <-> add
  if (iconName.includes('plus')) {
    ['add', 'create', 'new', 'tambah', 'baru', 'buat'].forEach((w) => tags.add(w));
  }
  if (iconName.includes('add')) {
    ['plus', 'create', 'new', 'tambah', 'baru', 'buat'].forEach((w) => tags.add(w));
  }

  // Cross-reference minus <-> remove
  if (iconName.includes('minus')) {
    ['remove', 'delete', 'exclude', 'kurang', 'hapus'].forEach((w) => tags.add(w));
  }
  if (iconName.includes('remove')) {
    ['minus', 'delete', 'exclude', 'kurang', 'hapus'].forEach((w) => tags.add(w));
  }

  // Cross-reference x <-> cancel / close / dismiss / delete
  if (iconName.endsWith('-x') || iconName.includes('-x-') || iconName === 'x') {
    ['cancel', 'close', 'dismiss', 'reject', 'remove', 'delete', 'clear', 'silang', 'batal', 'tutup', 'hapus'].forEach((w) => tags.add(w));
  }

  // Cross-reference check <-> tick / done / success / verified
  if (iconName.includes('check')) {
    ['tick', 'done', 'success', 'verified', 'approved', 'ok', 'completed', 'confirm', 'centang', 'selesai', 'benar', 'sukses', 'setuju'].forEach((w) => tags.add(w));
  }

  // Cross-reference screen-share
  if (iconName.includes('screen-share')) {
    ['screen-share', 'share', 'cast', 'stream', 'broadcast', 'airplay', 'bagikan-layar'].forEach((w) => tags.add(w));
  }

  // Cross-reference cog <-> gear / settings
  if (iconName.includes('cog') || iconName.includes('gear')) {
    ['cog', 'gear', 'settings', 'configuration', 'preferences', 'options', 'setup', 'pengaturan', 'setelan'].forEach((w) => tags.add(w));
  }

  // Convert set back to array and clean up empty / numeric junk
  const cleanTags = Array.from(tags)
    .map((t) => t.trim().toLowerCase())
    .filter((t) => t.length > 0 && isNaN(Number(t)));

  // Check if tags changed
  const oldTagString = (icon.tags || []).join(',');
  const newTagString = cleanTags.join(',');

  if (oldTagString !== newTagString) {
    icon.tags = cleanTags;
    fs.writeFileSync(filePath, JSON.stringify(icon, null, 2) + '\n', 'utf-8');
    enrichedCount++;
  }
}

console.log(`✅ Successfully enriched tags for ${enrichedCount} icons in data/icons/!`);
