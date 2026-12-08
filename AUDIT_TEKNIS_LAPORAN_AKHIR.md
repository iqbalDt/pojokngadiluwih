# Audit Teknis Codebase PojokNgadiluwih (Data Mentah Laporan Akhir)

## 1. Daftar Bab Referensi
- **LEMBAR PENGESAHAN**
- **DAFTAR ISI / DAFTAR TABEL / DAFTAR GAMBAR**
- **BAB I PENDAHULUAN**
  - 1.1 Latar Belakang
  - 1.2 Tujuan Studi Independen
  - 1.3 Manfaat Studi Independen
- **BAB II TINJAUAN PUSTAKA**
  - 2.1 Tinjauan Teoritis
  - 2.2 Penelitian Sebelumnya
  - 2.3 Luaran Berdampak yang Diusulkan
- **BAB III METODE**
  - 3.1 Posisi / Kedudukan Kegiatan Proyek/Studi Independen
  - 3.2 Metodologi Penyelesaian Tugas
  - 3.3 Pembelajaran Hal Baru
- **BAB IV HASIL DAN PEMBAHASAN**
  - 4.1 Hasil
    - 4.1.1 Deskripsi Kegiatan yang Dilakukan
    - 4.1.2 Basis Data Warga, Kartu Keluarga, dan RT/RW
    - 4.1.3 Layanan Surat Online
    - 4.1.4 Unggah dan Validasi Dokumen serta AI Service Assistant
    - 4.1.5 Pelayanan Staf, Riwayat, dan Notifikasi
    - 4.1.6 Arsip Masyarakat
    - 4.1.7 Hasil Analitik Data Science
    - 4.1.8 Hasil Pengujian
    - 4.1.9 Capaian terhadap Rencana Awal
  - 4.2 Pembahasan
- **BAB V KORELASI PROGRAM STUDI INDEPENDEN DENGAN KONVERSI MATA KULIAH**
  - 5.1 Kegiatan Studi Independen yang Dikembangkan
  - 5.2 Relevansi dengan Mata Kuliah Konversi
- **BAB VI RENCANA TINDAK LANJUT DAN REKOMENDASI**
  - 6.1 Rencana Tindak Lanjut
  - 6.2 Rekomendasi
- **BAB VII PENUTUP**
  - 7.1 Kesimpulan
  - 7.2 Refleksi Akhir
- **DAFTAR PUSTAKA**
- **LAMPIRAN**
  - Lampiran 1. Biodata Mahasiswa
  - Lampiran 2. Bukti Pendukung

---

## 2. Tech Stack Final
- **Backend Web (`composer.json`, `.env.example`, `config/`):**
  - `php`: `^8.3`
  - `laravel/framework`: `^13.17`
  - `google/cloud-firestore`: `^2.4`
  - `kreait/laravel-firebase`: `*`
  - `laravel/tinker`: `^3.0`
  - Driver default `.env.example`: `DB_CONNECTION=sqlite`, `SESSION_DRIVER=file`, `CACHE_STORE=file`, `QUEUE_CONNECTION=database`, `AUTH_GUARD=web` (custom provider `firebase` di `config/auth.php`).
- **Dev & Testing (`composer.json`):**
  - `phpunit/phpunit`: `^12.5.12`
  - `mockery/mockery`: `^1.6`
  - `fakerphp/faker`: `^1.23`
  - `laravel/pint`: `^1.27`
  - `laravel/boost`: `^2.10`, `laravel/pail`: `^1.2.5`, `laravel/pao`: `^1.0.6`, `nunomaduro/collision`: `^8.6`
- **Frontend (`package.json`, `resources/`):**
  - `react`: `^19.3.1` & `react-dom`: `^19.3.1` (*lazy-load* per pulau DOM di `resources/js/app.jsx`)
  - Laravel Blade (layout utama, halaman admin, widget chatbot)
  - `tailwindcss`: `^4.0.0` & `@tailwindcss/vite`: `^4.0.0`
  - `vite`: `^8.0.0`, `laravel-vite-plugin`: `^3.1`, `@vitejs/plugin-react`: `^6.3.0`, `concurrently`: `^10.0.3`
  - `lucide-react`: `^1.73.0`
- **AI Microservice (`ai_service/requirements.txt`, `ai_service/app/config.py`):**
  - Python (`.venv` Python 3.13)
  - `fastapi>=0.115.0` & `uvicorn[standard]>=0.32.0`
  - `langchain>=0.3.0`, `langchain-community>=0.3.0`, `langchain-google-genai>=2.0.0`
  - `chromadb>=0.5.0` (persistent local vector DB)
  - `sentence-transformers>=3.0.0` (model lokal `all-MiniLM-L6-v2`)
  - `pydantic>=2.9.0`, `python-dotenv>=1.0.1`
- **External APIs & Cloud Services:**
  - **Google Cloud Firestore API:** penyimpanan utama runtime (`FIREBASE_CREDENTIALS=storage/app/firebase/credential.json`).
  - **Google Gemini API:** LLM generatif (`GOOGLE_API_KEY`, default `GEMINI_MODEL=gemini-3.5-flash-lite`).
  - **Cloudinary REST API:** upload/hapus gambar (`https://api.cloudinary.com/v1_1/{cloud_name}/image/upload` & `/destroy` dengan signature SHA-1 di `app/Services/CloudinaryService.php`; fallback ke disk lokal `public` jika tidak dikonfigurasi).
  - **OpenStreetMap Embed:** iframe peta di halaman Demografi (`openstreetmap.org/export/embed.html`).
  - **WhatsApp Click-to-Chat (`wa.me`):** order langsung UMKM & kontak desa.

---

## 3. Daftar Fitur & Routes Aktif

### A. Sisi Warga / Publik (`routes/web.php`)
- `GET /` (`HomeController@index` -> `BerandaPage.jsx`): Landing page, 3 berita `published` terbaru & 4 UMKM `approved` terbaru dari Firestore, section pintas Asisten AI.
- `GET /profil` (`ProfileController@index` -> `ProfilPage.jsx`): Sejarah, geografis, visi-misi, struktur organisasi desa (statis di React).
- `GET /berita` (`NewsController@index` -> `BeritaPage.jsx`): Daftar berita `published` (paginasi 9/halaman), filter kategori & pencarian teks.
- `GET /berita/{slug}` (`NewsController@show` -> `NewsDetailPage.jsx`): Detail artikel berita berdasarkan `slug`.
- `GET /umkm` (`UmkmController@index` -> `UmkmPage.jsx`): Katalog UMKM berstatus `approved`, filter kategori & pencarian.
- `GET /umkm/{slug}` (`UmkmController@show` -> `UmkmDetailPage.jsx`): Detail toko/produk UMKM + tombol pesan langsung ke `https://wa.me/62...`.
- `GET /layanan/panduan` (`ServiceController@guides` -> `GuidesPage.jsx`): Pencarian syarat 6 jenis surat (SKU, Pengantar SKCK, Domisili, SKTM, Kematian, Pengantar Nikah N1–N4) + 3 alur loket (data statis di React, belum ada form ajukan surat online).
- `GET /layanan/daftar-toko` & `POST /layanan/daftar-toko` (`ServiceController@storeRegister` & `submitStoreRegister` -> `StoreRegisterPage.jsx`): Form pendaftaran UMKM warga (validasi NIK regex 16 digit, WA, kategori, dusun, alamat, deskripsi, produk, foto maks 2MB ke Cloudinary) -> simpan ke Firestore berstatus `pending`. *(Catatan kode: validasi `dusun` di controller masih mengunci `in:Krajan,Wonorejo,Sukorejo,Karangrejo`).*
- `GET /layanan/aspirasi` & `POST /layanan/aspirasi` (`ServiceController@feedback` & `submitFeedback` -> `FeedbackPage.jsx`): Form pengaduan/saran warga + checkbox `is_anonymous` -> simpan ke Firestore berstatus `pending`. *(Catatan kode: validasi `dusun` juga masih `in:Krajan,Wonorejo,Sukorejo,Karangrejo`).*
- `GET /demografi` (`DemographicsController@index` -> `DemografiPage.jsx`): Statistik penduduk (`6.026 jiwa`, `2.136 KK`), rincian 3 dusun (`Ngadiluwih`, `Ngadiloyo`, `Kandang Sapi`), mata pencaharian, pendidikan, iframe OpenStreetMap (seluruh angka statis di JSX).
- `GET /kebijakan-privasi` (Closure -> `PrivacyPage.jsx` + Modal di `Footer.jsx`): Halaman & modal informasi perlindungan data UU No. 27 Tahun 2022.
- `POST /api/chatbot/message` (`ChatbotController@sendMessage`): Endpoint AJAX dari floating chat widget (`resources/views/layouts/components/chatbot-widget.blade.php`) ke microservice FastAPI AI, dilengkapi fitur `AbortController` (batal/stop request) dan quick prompts.
- **Fitur UI Global:** Toggle Light/Dark Mode tersimpan di `localStorage` (`theme`).

### B. Autentikasi, Middleware & CLI Admin (`routes/web.php`, `routes/console.php`)
- `GET /login` & `POST /login`: Login session melawan koleksi Firestore `admins` (`FirebaseUserProvider`), *Rate Limiter* 5 percobaan/60 detik per `email|ip`.
- `POST /logout`: Logout & invalidasi session.
- Middleware `EnsureAdminPasswordChanged`: Memblokir akses seluruh menu `/admin/*` (kecuali `/admin/akun/*` & `/logout`) bila atribut `must_change_password == true`.
- Artisan CLI: `php artisan admin:list`, `php artisan admin:create`, `php artisan admin:reset-password`.

### C. Sisi Admin (`prefix: /admin`, middleware: `auth`, `EnsureAdminPasswordChanged`)
- `GET /admin` & `GET /admin/dashboard` (`DashboardController@index`): 4 kartu metrik real-time Firestore (UMKM `approved`, UMKM `pending`, total aspirasi, total berita), tabel 5 pengajuan UMKM terbaru, aksi pintas, jam real-time.
- `GET /admin/akun`, `PUT /admin/akun/profil`, `PUT /admin/akun/sandi` (`AccountController`): Edit nama admin & ganti password (min 8 karakter, wajib beda dari sandi lama, set `must_change_password = false`).
- `GET /admin/berita`, `GET /admin/berita/buat`, `POST /admin/berita`, `GET /admin/berita/{id}/edit`, `PUT /admin/berita/{id}`, `DELETE /admin/berita/{id}` (`ContentController`): CRUD berita di Firestore (`published`/`draft`/`archived`) + upload/hapus gambar via `CloudinaryService`.
- `GET /admin/umkm`, `GET /admin/umkm/{id}/edit`, `PUT /admin/umkm/{id}`, `DELETE /admin/umkm/{id}`, `POST /admin/umkm/{id}/approve`, `POST /admin/umkm/{id}/reject` (`UmkmApprovalController` & `AdminUmkmPage.jsx`): Verifikasi (`approve`/`reject`), edit, dan hapus data/foto UMKM di Firestore.
- `GET /admin/layanan`, `POST /admin/layanan/{id}/status` (`DocumentServiceController` & `AdminServicesPage.jsx`): Pencarian & filter aspirasi warga, ubah status (`pending` / `processed` / `completed`), simpan `admin_notes`.
- `GET /admin/insights` (`InsightsController@index`): Metrik real-time tingkat tindak lanjut aspirasi & rekap status dari Firestore + kartu ringkasan rekomendasi kebijakan.
- `GET /admin/ai-knowledge`, `POST /admin/ai-knowledge`, `DELETE /admin/ai-knowledge/{id}` (`AiKnowledgeController`): CRUD dokumen basis pengetahuan AI di Firestore + trigger otomatis HTTP re-index ke Python FastAPI.
- `GET /firebase/ping` (middleware `auth`): Health check tulis-hapus dokumen `ping_test` di koleksi `_diagnostics` Firestore.

### D. Endpoint Internal Microservice Python (`ai_service/app/main.py`)
- `GET /` & `GET /api/health`: Cek status service, konfigurasi `GOOGLE_API_KEY`, dan nama model aktif.
- `POST /api/chat`: Eksekusi tanya-jawab RAG.
- `POST /api/reindex`: Sinkronisasi dokumen Firestore & rebuild indeks ChromaDB.

---

## 4. Skema Database

### A. Koleksi NoSQL Google Cloud Firestore (Penyimpanan Aktif Utama di `app/Services/FirebaseService.php`)
- **`admins`** (Doc ID: `email` ter-normalisasi lowercase; di-hydrate ke model `FirebaseAdmin`):
  - Field: `name`, `email`, `password` (hashed bcrypt), `role` (`admin`), `is_active` (bool), `must_change_password` (bool), `remember_token`, `created_at`, `updated_at`.
  - Relasi logis: `id`/`email` disimpan ke `news.author_id` saat admin membuat berita.
- **`news`** (Doc ID: auto-generated Firestore ID; di-hydrate ke model `News`):
  - Field: `title`, `slug` (unik), `category`, `excerpt`, `content`, `image_path`, `author_id`, `published_at`, `status` (`published` | `draft` | `archived`), `created_at`, `updated_at`.
- **`umkms`** (Doc ID: auto-generated; di-hydrate ke model `Umkm`):
  - Field: `name`, `slug` (unik), `owner_name`, `nik` (16 digit), `whatsapp`, `category`, `dusun`, `address`, `price` (int, nullable), `price_unit` (default `pcs`), `description`, `products` (string/array), `image_path`, `status` (`pending` | `approved` | `rejected`), `created_at`, `updated_at`.
- **`aspirations`** (Doc ID: auto-generated; di-hydrate ke model `Aspiration`):
  - Field: `name`, `phone`, `dusun`, `category`, `title`, `message`, `is_anonymous` (bool), `status` (`pending` | `processed` | `completed`), `admin_notes` (nullable), `created_at`, `updated_at`.
- **`knowledge_base`** (Doc ID: auto-generated; di-hydrate ke `stdClass`):
  - Field: `topic`, `category`, `content`, `created_at`, `updated_at`.
- **`_diagnostics`**:
  - Field sementara (`ping_test`): `ping`, `timestamp`, `platform`.
- **Mekanisme Cache Firestore:** Read di-cache di Laravel Cache selama `300 detik` dengan key berversi `firebase_v{version}_{key}`; setiap operasi tulis memanggil `flushCache()` yang menaikkan nomor versi cache.

### B. Tabel Relasional SQL (`database/migrations/` & `app/Models/` — Fallback Lokal & Infrastruktur)
- **`users`**: `id` (PK), `name`, `email` (unique), `email_verified_at`, `password`, `remember_token`, `timestamps`.
- **`password_reset_tokens`**: `email` (PK), `token`, `created_at`.
- **`sessions`**: `id` (PK), `user_id` (indexed, nullable), `ip_address` (45), `user_agent`, `payload`, `last_activity` (indexed).
- **`news`**: `id` (PK), `title`, `slug` (unique), `category` (nullable), `excerpt` (nullable), `content` (longText), `image_path` (nullable), `author_id` (**FK -> `users.id`** via `BelongsTo`), `published_at` (nullable), `status` (enum: `draft`, `published`), `timestamps`.
- **`umkms`**: `id` (PK), `name`, `slug` (unique), `owner_name`, `nik` (char/varchar 16), `whatsapp` (25), `category`, `dusun`, `address`, `price` (unsignedInteger, nullable), `price_unit` (default `pcs`), `description`, `image_path` (nullable), `status` (enum: `pending`, `approved`, `rejected`), `timestamps`. *(Catatan: atribut `products` ada di `$fillable` & `$casts` model `Umkm.php`, tetapi tidak ada kolomnya di file migrasi SQL `create_umkms_table.php` karena disimpan fleksibel di Firestore).*
- **`aspirations`**: `id` (PK), `name`, `phone` (25), `dusun`, `category`, `title`, `message`, `is_anonymous` (boolean, default `false`), `status` (enum: `pending`, `processed`, `completed`), `admin_notes` (nullable), `timestamps`.
- **`cache` & `cache_locks`**: `key` (PK), `value`, `expiration`.
- **`jobs`, `job_batches`, `failed_jobs`**: Tabel antrean bawaan Laravel.

---

## 5. Detail Teknis AI & Data Science

### A. Pipeline Generative AI / RAG Chatbot
- **Sumber Data Pengetahuan (`ai_service/data/knowledge_base/`):**
  - 4 file statis `.txt`: `profil_desa.txt`, `layanan_surat.txt`, `katalog_umkm.txt`, `panduan_asisten_ai.txt`.
  - 1 file dinamis: `firestore_docs.json` (hasil sinkronisasi koleksi `knowledge_base` Firestore, diformat menjadi `"Topik: {topic}\nKategori: {category}\n\n{content}"`).
- **Ingest, Chunking & Vector Embedding (`ai_service/app/vector_store.py`):**
  - Loader: `DirectoryLoader` (`glob="**/*.txt"`, UTF-8) + `load_firestore_docs_snapshot()`.
  - Text Splitter: `RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=150, separators=["\n\n", "\n", " ", ""])`.
  - Embedding Model: `HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2", model_kwargs={"device": "cpu"}, encode_kwargs={"normalize_embeddings": True})`, dimuat sekali saat `@app.on_event("startup")` (singleton).
  - Vector Store: `Chroma` disimpan persisten di `ai_service/data/chroma_db`.
- **Alur Sinkronisasi / Re-Indexing Dinamis:**
  - Admin submit/hapus dokumen di `app/Http/Controllers/Admin/AiKnowledgeController.php` (`store` / `destroy`) -> update koleksi `knowledge_base` di Firestore -> `triggerAiReindex()` mengambil seluruh dokumen Firestore lalu mengirim `POST http://127.0.0.1:8100/api/reindex` (`timeout: 5s`) berisi JSON `{"documents": [{id, topic, category, content}]}`.
  - Di `ai_service/app/main.py` & `vector_store.py`: menulis ulang `firestore_docs.json` -> `old_vs.delete_collection()` (hapus koleksi Chroma lama) -> chunking ulang `.txt` + dokumen Firestore -> rebuild ChromaDB -> `reset_rag_cache()`.
- **Alur Query & Inferensi LLM (`ChatbotController.php` -> `ai_service/app/rag_chain.py`):**
  1. Frontend `resources/views/layouts/components/chatbot-widget.blade.php` mengirim `fetch` `POST /api/chatbot/message` dengan payload `{"message": "..."}`.
  2. `ChatbotController@sendMessage` memvalidasi teks tidak kosong, lalu meneruskan `Http::timeout(120)->post('http://127.0.0.1:8100/api/chat', ['message' => $message])` *(catatan: default `config.py` & `config/services.php` memakai port `8100`, sedangkan `ai_service/.env.example` menulis `PORT=8001`)*.
  3. `rag_chain.py` menjalankan `RetrievalQA.from_chain_type(chain_type="stuff", return_source_documents=True)` dengan retriever ChromaDB `search_type="similarity"` dan `k=3` (mengambil 3 chunk terdekat).
  4. Konteks `{context}` dan `{question}` dimasukkan ke `SYSTEM_PROMPT_TEMPLATE` (instruksi asisten Desa Ngadiluwih yang luwes, mengutamakan konteks resmi untuk syarat surat/aparatur/UMKM/jam kerja, dan merespons ramah untuk pertanyaan umum).
  5. Pemanggilan LLM menggunakan `ChatGoogleGenerativeAI(max_output_tokens=768)` dengan mekanisme **auto-fallback berurutan** bila kuota/rate-limit gagal:
     - Model 1: `GEMINI_MODEL` dari `.env` (default `gemini-3.5-flash-lite`)
     - Model 2: `gemini-flash-lite-latest`
     - Model 3: `gemini-3.5-flash`
  6. Output Python ke Laravel: JSON `{"reply": "<teks jawaban>", "source_context": ["<chunk 1>", ...]}`. Jika service Python mati/gagal, `ChatbotController` mengembalikan JSON `status: "fallback"` berisi pesan pemulihan koneksi.
  7. Output ke User di Browser: `chatbot-widget.blade.php` membaca `data.reply`, memformat markdown ringan (`**bold**`, `*italic*`, `\n`), dan menampilkannya sebagai chat bubble *(field `source_context` sudah dikirim ke browser dalam JSON response, tetapi belum dirender di UI widget; riwayat chat bersifat stateless per pesan)*.

### B. Fitur Data Science / Analitik & Kualitas Data di Codebase
- **Agregasi Statistik Real-Time (`FirebaseService@getInsightsSummary` -> `InsightsController@index` -> `resources/views/admin/insights.blade.php`):**
  - Membaca seluruh dokumen koleksi `aspirations` dan `umkms` di Firestore.
  - Menghitung secara dinamis: `totalAspirations`, `pendingAspirations`, `processedAspirations`, `completedAspirations`, `handledAspirations = processed + completed`, `resolutionRate = round((handled / total) * 100, 1)`, dan `approvedUmkmCount`.
  - Output di UI `/admin/insights`: Card 1 (*Tindak Lanjut Aspirasi* dalam `%` & rasio `handled/total`) serta 3 kartu *Rekap Status Penanganan Aspirasi* bersifat **dinamis real-time**; sedangkan Card 2 (*Aspirasi Terbanyak: Layanan Surat Menyurat*), Card 3 (*Potensi UMKM: Hasil Tani & Olahan Lokal*), dan 2 kartu *Rekomendasi Kebijakan Prioritas* berupa **teks statis di Blade** (tidak ada library ML seperti `scikit-learn`/`pandas`, klasifikasi, atau clustering di codebase ini).
- **Validasi Format & Privasi Data Input (`ServiceController.php`, `Aspiration.php`, `Umkm.php`):**
  - Validasi ketat server-side: NIK wajib 16 angka (`/\A[0-9]{16}\z/`), nomor telepon/WA 8–25 digit (`/\A\+?(?=(?:[0-9][\s-]*){8,25}\z)[0-9][0-9\s-]*\z/`), normalisasi otomatis nomor WA ke awalan `62` di `Umkm::getCleanWhatsappNumberAttribute()`.
  - Proteksi privasi pelapor: atribut `is_anonymous` pada `Aspiration::getPublicDisplayNameAttribute()` menyamarkan nama pelapor menjadi `"Warga Anonim ({dusun})"`.
