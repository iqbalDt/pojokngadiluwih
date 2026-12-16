import React, { useState } from 'react';
import Navbar from '../beranda/Navbar';
import Footer from '../beranda/Footer';
import { BadgeCheck, RotateCcw, MapPin } from 'lucide-react';

export default function DemografiPage({ initialData = {} }) {
    const { routes = {} } = initialData;

    // Pembagian wilayah administratif dusun resmi Desa Ngadiluwih (3 Dusun)
    const dusunList = [
        {
            name: 'Dusun Ngadiluwih',
            description: 'Wilayah utama di pusat desa.',
        },
        {
            name: 'Dusun Ngadiloyo',
            description: 'Dusun yang dikenal dengan keberadaan Sumber Ngadiloyo.',
        },
        {
            name: 'Dusun Kandang Sapi',
            description: 'Salah satu bagian wilayah administratif Desa Ngadiluwih.',
        },
    ];

    // Ringkasan struktur keluarga resmi
    const familyBreakdown = [
        {
            label: 'Kepala Keluarga (KK)',
            total: '2.136',
            male: '1.601',
            female: '535',
        },
        {
            label: 'Anggota Keluarga',
            total: '3.890',
            male: '1.390',
            female: '2.500',
        },
    ];

    return (
        <div className="min-h-screen bg-[#F5EFE6] text-[#2A1307] flex flex-col font-sans selection:bg-[#BD6E37] selection:text-white w-full">
            {/* Top Navbar with 'demographics' active */}
            <Navbar routes={routes} activePage="demographics" />

            <main className="flex-grow w-full bg-[#F5EFE6] pb-16 sm:pb-24">
                {/* 1. Hero Section */}
                <section className="w-full pt-8 sm:pt-12 pb-6">
                    <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
                        {/* Pill Tag */}
                        <div className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-5 flex-wrap">
                            <span className="px-4 py-1.5 rounded-full bg-[#EFE1CF] border border-[#DFCCB6] text-[#5C341F] shadow-xs">
                                INFORMASI PUBLIK &amp; WARTA WARGA
                            </span>
                            <span className="text-[#D4C0AA] font-normal">|</span>
                            <span className="text-[#5C341F] tracking-wider">
                                KECAMATAN NGADILUWIH, KAB. KEDIRI
                            </span>
                        </div>

                        {/* Title with italic 'Demografi' */}
                        <h1 className="font-serif font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#2A1307] tracking-tight leading-[1.12] mb-3">
                            Statistik &amp; <span className="italic font-semibold text-[#BD6E37]">Demografi</span> Desa<br />
                            <span>Pojok Ngadiluwih</span>
                        </h1>

                        {/* Subtitle */}
                        <p className="font-sans font-medium text-[#4E3120] text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
                            Visualisasi data kependudukan, sebaran mata pencaharian, komposisi usia, dan wilayah rukun warga secara terbuka dan berkala demi pembangunan desa yang inklusif dan merata.
                        </p>

                        {/* Meta Badges Row matching Beranda palette */}
                        <div className="flex items-center gap-3 flex-wrap">
                            {/* Badge 1: Semester I 2026 */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF9] border border-[#E4D5C5] text-xs sm:text-[13px] font-sans font-medium text-[#2A1307] shadow-xs">
                                <BadgeCheck className="w-4 h-4 text-[#BD6E37] shrink-0 stroke-[2]" />
                                <span>Semester I 2026</span>
                            </div>

                            {/* Badge 2: Diperbarui: 15 Oktober 2026 */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#38190C] border border-[#4E2412] text-xs sm:text-[13px] font-sans text-[#FFF8F0] shadow-xs">
                                <RotateCcw className="w-3.5 h-3.5 text-[#F4B886] shrink-0 stroke-[2]" />
                                <span>Diperbarui: 15 Oktober 2026</span>
                            </div>

                            {/* Badge 3: Validasi Terpusat Balai Desa */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF9] border border-[#E4D5C5] text-xs sm:text-[13px] font-sans font-medium text-[#2A1307] shadow-xs">
                                <span className="w-2 h-2 rounded-full bg-[#BD6E37] shrink-0 inline-block" />
                                <span>Validasi Terpusat Balai Desa</span>
                            </div>
                        </div>

                        {/* 2. Key Stats Cards (4 Columns - Variasi Warna Beranda) */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mt-8 mb-10">
                            {/* Total Penduduk - Coklat Tua Eksklusif */}
                            <div className="bg-[#38190C] rounded-[24px] p-6 shadow-md border border-[#4E2412]">
                                <span className="block text-[11px] font-sans font-bold uppercase tracking-wider text-[#F4B886]">
                                    TOTAL PENDUDUK
                                </span>
                                <div className="font-sans font-extrabold text-3xl sm:text-4xl text-[#FFFDF9] my-2 tracking-tight">
                                    6.026
                                </div>
                                <span className="text-xs font-sans text-[#E8D5C5]">
                                    Jiwa Terdata (KK + Anggota)
                                </span>
                            </div>

                            {/* Kepala Keluarga - Terracotta Hangat */}
                            <div className="bg-[#BD6E37] rounded-[24px] p-6 shadow-md border border-[#A35A28]">
                                <span className="block text-[11px] font-sans font-bold uppercase tracking-wider text-[#FDEEE0]">
                                    KEPALA KELUARGA
                                </span>
                                <div className="font-sans font-extrabold text-3xl sm:text-4xl text-[#FFFDF9] my-2 tracking-tight">
                                    2.136
                                </div>
                                <span className="text-xs font-sans text-[#FFF5EA]">
                                    1.601 Laki-laki · 535 Perempuan
                                </span>
                            </div>

                            {/* Laki-Laki - Krem Tan */}
                            <div className="bg-[#EFE1CF] rounded-[24px] p-6 shadow-sm border border-[#DFCCB6]">
                                <span className="block text-[11px] font-sans font-bold uppercase tracking-wider text-[#5C341F]">
                                    LAKI-LAKI
                                </span>
                                <div className="font-sans font-extrabold text-3xl sm:text-4xl text-[#2A1307] my-2 tracking-tight">
                                    2.991
                                </div>
                                <span className="text-xs font-sans text-[#6E4F3E]">
                                    49,6% Proporsi
                                </span>
                            </div>

                            {/* Perempuan - Krem Tan */}
                            <div className="bg-[#EFE1CF] rounded-[24px] p-6 shadow-sm border border-[#DFCCB6]">
                                <span className="block text-[11px] font-sans font-bold uppercase tracking-wider text-[#5C341F]">
                                    PEREMPUAN
                                </span>
                                <div className="font-sans font-extrabold text-3xl sm:text-4xl text-[#2A1307] my-2 tracking-tight">
                                    3.035
                                </div>
                                <span className="text-xs font-sans text-[#6E4F3E]">
                                    50,4% Proporsi
                                </span>
                            </div>
                        </div>

                        {/* 3. Main Box: Grafik Penduduk (Map & Progress Bars) */}
                        <div className="bg-[#FFFDF9] rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-sm border border-[#E4D5C5]">
                            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#2A1307] mb-8">
                                Grafik Penduduk
                            </h2>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                                {/* Left Column: Map Visualizer */}
                                <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#D5C0AC] shadow-inner bg-[#E4D5C3] relative min-h-[360px] sm:min-h-[420px] lg:h-full flex flex-col">
                                    {/* Embedded Map of Ngadiluwih area */}
                                    <iframe
                                        title="Peta Wilayah Ngadiluwih Kediri"
                                        src="https://www.openstreetmap.org/export/embed.html?bbox=111.986980%2C-7.898416%2C111.990980%2C-7.896016&layer=mapnik&marker=-7.897216%2C111.988980"
                                        className="w-full flex-1 min-h-[360px] sm:min-h-[420px] lg:min-h-0 border-0"
                                        loading="lazy"
                                    />

                                    {/* Overlay Badge at bottom */}
                                    <div className="absolute bottom-3 left-3 bg-[#FAF1E6]/95 backdrop-blur-sm border border-[#D5C0AC] px-3.5 py-1.5 rounded-xl text-xs font-sans text-[#2A1307] flex items-center gap-1.5 shadow-sm pointer-events-none">
                                        <MapPin className="w-3.5 h-3.5 text-[#BD6E37]" />
                                        <span>Peta Administrasi Desa Ngadiluwih, Kab. Kediri</span>
                                    </div>
                                </div>

                                {/* Right Column: Demographics Breakdown */}
                                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                                    {/* Wilayah Administratif Dusun */}
                                    <div>
                                        <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2A1307] mb-3">
                                            Pembagian Wilayah Dusun (3 Dusun)
                                        </h3>

                                        <div className="space-y-3">
                                            {dusunList.map((dusun) => (
                                                <div key={dusun.name} className="bg-[#FAF1E6]/80 border border-[#DFCEB9] rounded-2xl px-4 py-3">
                                                    <div className="font-sans font-bold text-sm text-[#2A1307]">
                                                        {dusun.name}
                                                    </div>
                                                    <p className="font-sans text-xs text-[#6E4F3E] mt-0.5 leading-relaxed">
                                                        {dusun.description}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Rincian Kepala & Anggota Keluarga */}
                                    <div>
                                        <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2A1307] mb-3">
                                            Komposisi Keluarga
                                        </h3>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {familyBreakdown.map((item) => (
                                                <div key={item.label} className="bg-[#FAF1E6]/80 border border-[#DFCEB9] rounded-2xl px-4 py-3">
                                                    <span className="block text-[11px] font-sans font-semibold text-[#6E4F3E]">
                                                        {item.label}
                                                    </span>
                                                    <div className="font-sans font-extrabold text-xl text-[#2A1307] mt-0.5">
                                                        {item.total}
                                                    </div>
                                                    <span className="text-[11px] font-sans text-[#6E4F3E]">
                                                        L: {item.male} · P: {item.female}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Mata Pencaharian & Pendidikan Dominan */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div className="bg-[#FAF1E6]/80 border border-[#DFCEB9] rounded-2xl px-4 py-3">
                                            <span className="block text-[11px] font-sans font-semibold text-[#6E4F3E]">
                                                Mata Pencaharian Terbanyak
                                            </span>
                                            <div className="font-sans font-bold text-base text-[#2A1307] mt-1">
                                                Petani
                                            </div>
                                        </div>
                                        <div className="bg-[#FAF1E6]/80 border border-[#DFCEB9] rounded-2xl px-4 py-3">
                                            <span className="block text-[11px] font-sans font-semibold text-[#6E4F3E]">
                                                Pendidikan Dominan
                                            </span>
                                            <div className="font-sans font-bold text-base text-[#2A1307] mt-1">
                                                SLTA ke Atas
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Bottom Footer */}
            <Footer routes={routes} />
        </div>
    );
}

