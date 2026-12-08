import React from 'react';
import { ArrowRight, Lightbulb, Sparkles, Clock, FileCheck2, ShieldCheck, Store } from 'lucide-react';

const AI_BENEFITS = [
    {
        icon: Clock,
        title: 'Aktif 24 Jam Tanpa Antre',
        desc: 'Dapatkan jawaban instan kapan saja, bahkan di luar jam operasional Balai Desa.',
    },
    {
        icon: FileCheck2,
        title: 'Syarat Surat Jelas Sejak Awal',
        desc: 'Cek berkas SKU, SKCK, Domisili, hingga SKTM sebelum berangkat agar tidak bolak-balik.',
    },
    {
        icon: ShieldCheck,
        title: 'Mengacu Dokumen Resmi Desa',
        desc: 'Didukung teknologi RAG yang menjawab berdasarkan basis pengetahuan resmi Desa Ngadiluwih.',
    },
    {
        icon: Store,
        title: 'Akses Cepat Info UMKM & Layanan',
        desc: 'Cari rekomendasi produk lokal warga, jadwal pelayanan, dan prosedur desa dalam satu chat.',
    },
];

export default function AiAssistantSection() {
    const popularQuestions = [
        'Syarat bikin SKCK Desa',
        'Cara urus surat domisili?',
        'Jam pelayanan balai desa',
        'Syarat daftarkan UMKM',
    ];

    const handlePromptClick = (questionText) => {
        if (typeof window.sendQuickPrompt === 'function') {
            window.sendQuickPrompt(questionText);
        } else if (typeof window.toggleChatbot === 'function') {
            window.toggleChatbot();
        }
    };

    const handleStartChat = () => {
        if (typeof window.toggleChatbot === 'function') {
            window.toggleChatbot();
        }
    };

    return (
        <section className="py-12 sm:py-16 lg:py-20 bg-[#F5EFE6] w-full">
            <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-stretch">

                    {/* Kolom Kiri: Penjelasan & 4 Benefit Nyata Asisten AI */}
                    <div className="lg:col-span-7 bg-[#38190C] text-white rounded-3xl p-7 sm:p-10 xl:p-12 shadow-xl border border-[#4E2412] relative overflow-hidden flex flex-col justify-between gap-7">
                        <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#BD6E37]/25 rounded-full blur-3xl pointer-events-none" />

                        <div className="relative z-10 space-y-3 sm:space-y-4">
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 font-sans text-xs uppercase font-semibold tracking-wider text-[#F4B886]">
                                <Sparkles className="w-3.5 h-3.5" />
                                Fitur Cerdas Asisten AI
                            </span>

                            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] text-[#FFFDF9]">
                                Mengapa Menggunakan <br className="hidden sm:block" />
                                <span className="italic font-semibold text-[#F4B886]">Asisten AI</span> Desa Ngadiluwih?
                            </h2>

                            <p className="font-sans text-sm sm:text-base text-[#F0DFD0] leading-relaxed max-w-2xl">
                                Dirancang untuk membantu warga memperoleh informasi layanan administrasi dan potensi desa secara cepat, akurat, dan tanpa batas waktu.
                            </p>
                        </div>

                        {/* Grid 4 Benefit Utama */}
                        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                            {AI_BENEFITS.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.title}
                                        className="rounded-2xl bg-white/10 border border-white/15 p-4 flex items-start gap-3.5 backdrop-blur-xs"
                                    >
                                        <div className="w-9 h-9 rounded-xl bg-[#BD6E37]/30 border border-[#F4B886]/40 text-[#F4B886] flex items-center justify-center shrink-0">
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <div className="space-y-1">
                                            <h3 className="font-sans font-bold text-sm text-[#FFFDF9] leading-snug">
                                                {item.title}
                                            </h3>
                                            <p className="font-sans text-xs text-[#E8D5C5] leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Kolom Kanan: Pertanyaan Populer & Tombol Mulai Chat */}
                    <div className="lg:col-span-5 flex flex-col justify-between h-full gap-5 bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-[#E5D7C6] shadow-sm">
                        <div className="space-y-3.5">
                            <div>
                                <span className="font-sans text-xs font-bold tracking-wider text-[#9A4C1B] uppercase block">
                                    Coba Langsung Sekarang
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2A1307] mt-1">
                                    Pertanyaan Populer Warga
                                </h3>
                            </div>

                            <div className="flex flex-col gap-2.5">
                                {popularQuestions.map((q, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => handlePromptClick(q)}
                                        className="w-full bg-[#FAF4ED] hover:bg-[#EFE1CF] text-[#2A1307] font-sans rounded-2xl px-4 sm:px-5 py-3.5 text-xs sm:text-sm font-semibold flex items-center gap-3 border border-[#E2D0BC] transition text-left shadow-xs group active:scale-[0.99] cursor-pointer"
                                    >
                                        <Lightbulb className="w-4 h-4 text-[#BD6E37] shrink-0 group-hover:scale-110 transition-transform" />
                                        <span className="truncate">{q}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-3 pt-2">
                            <button
                                type="button"
                                onClick={handleStartChat}
                                className="w-full bg-[#38190C] hover:bg-[#251006] text-white font-sans rounded-full px-6 py-4 text-sm sm:text-base font-semibold flex items-center justify-between shadow-lg hover:shadow-xl transition-all duration-200 group active:scale-[0.98] cursor-pointer"
                            >
                                <span className="flex items-center gap-2.5">
                                    <Sparkles className="w-5 h-5 text-[#F4B886]" />
                                    <span>Mulai Percakapan dengan AI</span>
                                </span>
                                <ArrowRight className="w-5 h-5 text-[#F4B886] group-hover:translate-x-1.5 transition-transform" />
                            </button>

                            <div className="flex items-center justify-center sm:justify-start gap-2 font-sans text-xs sm:text-sm font-semibold text-[#1E6B3A] pt-1">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#2E7D32] animate-pulse" />
                                <span>Aktif 24/7 dan Siap Melayani Warga</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
