import React, { useState } from 'react';
import { Search, Clock, FileText, Store, MessageSquare, Sparkles } from 'lucide-react';

export default function HeroSection({ routes = {} }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [imgError, setImgError] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        const q = searchQuery.trim();
        if (!q) return;

        const lower = q.toLowerCase();
        if (/(surat|sku|skck|domisili|sktm|nikah|kematian|panduan|pengantar|ktp|kk)/.test(lower)) {
            window.location.href = `${routes.servicesGuides || '/layanan/panduan'}?q=${encodeURIComponent(q)}`;
        } else if (/(berita|kabar|pengumuman|agenda|kegiatan|info)/.test(lower)) {
            window.location.href = `${routes.newsIndex || '/berita'}?q=${encodeURIComponent(q)}`;
        } else {
            window.location.href = `${routes.umkmIndex || '/umkm'}?q=${encodeURIComponent(q)}`;
        }
    };

    const handleOpenChatbot = () => {
        if (typeof window.toggleChatbot === 'function') {
            window.toggleChatbot();
        }
    };

    return (
        <section className="relative bg-[#2A1307] text-[#FFFDF9] py-16 sm:py-20 lg:py-24 xl:py-28 overflow-hidden w-full">
            {/* Background Foto Desa Full-Bleed */}
            {!imgError ? (
                <img
                    src="/images/hero-desa.jpg"
                    alt="Suasana Desa Ngadiluwih, Kabupaten Kediri"
                    onError={() => setImgError(true)}
                    className="absolute inset-0 w-full h-full object-cover object-[center_42%] scale-[1.02] brightness-[0.88] contrast-[1.04] saturate-[1.08] pointer-events-none select-none"
                />
            ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#5C2E14] via-[#38190C] to-[#1D0D06] pointer-events-none" />
            )}

            {/* Overlay Hangat Berlapis agar Foto Tetap Cerah & Teks Kontras Nyaman Dibaca */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A0B05]/62 via-[#2A1307]/45 to-[#180A04]/76 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(26,11,5,0.42)_0%,rgba(26,11,5,0.12)_58%,transparent_100%)] pointer-events-none" />

            {/* Konten Terpusat */}
            <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-8 text-center flex flex-col items-center">
                {/* Badge Lokasi */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[#FFF8F0] text-xs font-sans font-semibold tracking-wider uppercase mb-6 shadow-sm">
                    <span>Portal Layanan Digital</span>
                    <span className="opacity-60">•</span>
                    <span>Desa Ngadiluwih, Kab. Kediri</span>
                </div>

                {/* Judul Utama (Font Serif Konsisten) */}
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFFDF9] tracking-tight leading-[1.12] drop-shadow-sm mb-4">
                    Layanan Desa <span className="italic font-semibold text-[#F4B886]">Ngadiluwih</span>
                </h1>

                {/* Subjudul Ringkas (Font Sans Konsisten, Kontras Tinggi) */}
                <p className="font-sans text-sm sm:text-base lg:text-lg text-[#F5E8DC] leading-relaxed max-w-2xl mb-8 drop-shadow-sm">
                    Cari panduan surat administrasi, informasi desa, produk UMKM lokal, hingga konsultasi 24 jam bersama Asisten AI dalam satu portal terpadu.
                </p>

                {/* Kotak Fitur Cari Layanan Utama */}
                <div className="w-full max-w-2xl">
                    <form onSubmit={handleSearch} className="relative w-full">
                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#6E4F3E] dark:text-[#C7B6A8] pointer-events-none">
                            <Search className="w-5 h-5" />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari layanan surat, berita desa, atau produk UMKM..."
                            className="w-full bg-[#FFFDF9] dark:bg-[#1E1611] text-[#2A1307] dark:text-[#FAF3EB] placeholder-[#7A5E4E] dark:placeholder-[#A89485] font-sans text-sm sm:text-base rounded-full pl-13 pr-28 sm:pr-32 py-4 shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#F4B886] border border-[#E5D3C0] dark:border-[#4A3628] transition"
                        />
                        <button
                            type="submit"
                            className="absolute right-2 top-1/2 -translate-y-1/2 px-5 sm:px-6 py-2.5 rounded-full bg-[#BD6E37] hover:bg-[#A35A28] text-white font-sans font-semibold text-xs sm:text-sm transition shadow-md cursor-pointer"
                        >
                            Cari
                        </button>
                    </form>

                    {/* Pintasan Cepat Fitur Layanan */}
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-4">
                        <a
                            href={routes.servicesGuides || '/layanan/panduan'}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-[#FFFDF9] font-sans text-xs font-medium transition"
                        >
                            <FileText className="w-3.5 h-3.5 text-[#F4B886]" />
                            <span>Panduan Surat</span>
                        </a>
                        <a
                            href={routes.umkmIndex || '/umkm'}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-[#FFFDF9] font-sans text-xs font-medium transition"
                        >
                            <Store className="w-3.5 h-3.5 text-[#F4B886]" />
                            <span>Katalog UMKM</span>
                        </a>
                        <a
                            href={routes.servicesFeedback || '/layanan/aspirasi'}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-[#FFFDF9] font-sans text-xs font-medium transition"
                        >
                            <MessageSquare className="w-3.5 h-3.5 text-[#F4B886]" />
                            <span>Aspirasi Warga</span>
                        </a>
                        <button
                            type="button"
                            onClick={handleOpenChatbot}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#BD6E37]/90 hover:bg-[#A35A28] border border-[#F4B886]/50 text-white font-sans text-xs font-semibold transition cursor-pointer shadow-sm"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Tanya Asisten AI</span>
                        </button>
                    </div>
                </div>

                {/* Status Pelayanan Kantor Balai Desa */}
                <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-2.5 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-[#FFF8F0] font-sans text-xs sm:text-sm">
                    <span className="inline-flex items-center gap-2 font-semibold text-emerald-300">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Pelayanan Balai Desa Terbuka
                    </span>
                    <span className="hidden sm:inline opacity-40">|</span>
                    <span className="inline-flex items-center gap-1.5 text-[#F3E2D2]">
                        <Clock className="w-3.5 h-3.5 text-[#F4B886]" />
                        Senin–Jumat, 08.00–14.00 WIB
                    </span>
                </div>
            </div>
        </section>
    );
}
