import React, { useState } from 'react';
import { Search } from 'lucide-react';
import Navbar from '../beranda/Navbar';
import Footer from '../beranda/Footer';

const SURAT_LIST = [
    {
        id: 'sku',
        title: 'Surat Keterangan Usaha',
        purpose: 'Untuk kepentingan perizinan usaha, atau legalitas bisnis mikro',
        requirements: [
            'Fotokopi KTP Pemohon',
            'Fotokopi Kartu Keluarga (KK)',
            'Surat Pengantar RT/RW',
            'Foto tempat kegiatan usaha',
        ],
    },
    {
        id: 'skck',
        title: 'Pengantar SKCK Kepolisian',
        purpose: 'Untuk pembuatan SKCK di Polsek Ngadiluwih atau Polres Kediri',
        requirements: [
            'Fotokopi KTP & KK Pemohon',
            'Surat Pengantar RT/RW',
            'Pas foto 4x6 latar belakang merah (2 lembar)',
            'Fotokopi Akta Kelahiran / Ijazah Terakhir',
        ],
    },
    {
        id: 'domisili',
        title: 'Surat Keterangan Domisili',
        purpose: 'Bukti domisili tempat tinggal bagi penduduk tetap maupun perantau',
        requirements: [
            'Fotokopi KTP & Kartu Keluarga',
            'Surat Pengantar RT/RW setempat',
            'Surat pernyataan pemilik kontrakan (jika menyewa)',
            'Fotokopi KTP pemilik kontrakan / rumah',
        ],
    },
    {
        id: 'sktm',
        title: 'Surat Keterangan Tidak Mampu (SKTM)',
        purpose: 'Untuk permohonan beasiswa, keringanan biaya pendidikan, atau jaminan kesehatan',
        requirements: [
            'Fotokopi KTP Pemohon & Kepala Keluarga',
            'Fotokopi Kartu Keluarga (KK)',
            'Surat Pengantar RT/RW menerangkan kondisi ekonomi',
            'Foto rumah tampak depan dan ruang tamu',
        ],
    },
    {
        id: 'kematian',
        title: 'Surat Keterangan Kematian',
        purpose: 'Pelaporan pencatatan sipil, akta kematian, serta pengurusan administrasi ahli waris',
        requirements: [
            'Fotokopi KTP & KK Almarhum / Almarhumah',
            'Surat Keterangan Kematian dari Dokter / RS (jika ada)',
            'Surat Pengantar RT/RW setempat',
            'Fotokopi KTP Pelapor (Ahli Waris)',
        ],
    },
    {
        id: 'nikah',
        title: 'Surat Pengantar Nikah (N1-N4)',
        purpose: 'Pendaftaran berkas pernikahan resmi ke Kantor Urusan Agama (KUA) Ngadiluwih',
        requirements: [
            'Fotokopi KTP, KK, & Akta Kelahiran Calon Pengantin',
            'Surat Pengantar RT/RW setempat',
            'Pas foto 2x3 (4 lembar) & 4x6 (2 lembar) berlatar biru',
            'Fotokopi KTP kedua orang tua / wali',
        ],
    },
];

const STEPS = [
    {
        step: '1',
        title: 'Pengantar RT/RW',
        desc: 'Minta surat keterangan / pengantar dari ketua RT & RW domisili Anda.',
    },
    {
        step: '2',
        title: 'Siapkan Berkas',
        desc: 'Bawa dokumen persyaratan seperti KTP, KK, dan berkas pendukung lainnya.',
    },
    {
        step: '3',
        title: 'Loket Balai Desa',
        desc: 'Serahkan ke petugas pelayanan di Balai Desa Ngadiluwih pada jam kerja.',
    },
];

export default function GuidesPage({ initialData = {} }) {
    const { routes = {} } = initialData;
    const [searchQuery, setSearchQuery] = useState('');

    const filteredSurat = SURAT_LIST.filter((item) => {
        const query = searchQuery.toLowerCase().trim();
        if (!query) return true;
        return (
            item.title.toLowerCase().includes(query) ||
            item.purpose.toLowerCase().includes(query) ||
            item.requirements.some((r) => r.toLowerCase().includes(query))
        );
    });

    return (
        <div className="min-h-screen bg-[#F5EFE6] text-[#2A1307] flex flex-col font-sans selection:bg-[#BD6E37] selection:text-white w-full">
            {/* Top Navbar with 'services' active and 'guides' subpage */}
            <Navbar routes={routes} activePage="services" activeSubpage="guides" />

            <main className="flex-grow w-full bg-[#F5EFE6]">
                {/* 1. Hero Section */}
                <section className="w-full pt-8 sm:pt-12 pb-6">
                    <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
                        {/* Pill Tag */}
                        <div className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-5 flex-wrap">
                            <span className="px-4 py-1.5 rounded-full bg-[#EFE1CF] border border-[#DFCCB6] text-[#5C341F] shadow-xs">
                                LAYANAN ADMINISTRASI
                            </span>
                            <span className="text-[#D4C0AA] font-normal">|</span>
                            <span className="text-[#5C341F] tracking-wider">
                                KECAMATAN NGADILUWIH, KAB. KEDIRI
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="font-serif font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#2A1307] tracking-tight leading-[1.15] mb-3">
                            Panduan Persyaratan Surat<br />
                            <span className="italic font-semibold text-[#BD6E37]">Desa Ngadiluwih</span>
                        </h1>

                        {/* Subtitle */}
                        <p className="font-sans font-medium text-[#4E3120] text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
                            Ketahui kelengkapan berkas dan alur permohonan surat pengantar administrasi sebelum datang ke Balai Desa Ngadiluwih
                        </p>

                        {/* Search Input Bar */}
                        <div className="w-full max-w-md sm:max-w-lg mb-8">
                            <div className="relative flex items-center bg-[#FFFDF9] rounded-full px-4 sm:px-5 py-3 shadow-sm border border-[#E4D5C5] focus-within:border-[#BD6E37] transition">
                                <Search className="w-4 h-4 text-[#BD6E37] shrink-0 mr-3" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Cari jenis surat yang diinginkan..."
                                    className="w-full bg-transparent text-xs sm:text-sm text-[#2A1307] placeholder-[#7A5E4E] focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. Surat Cards Grid */}
                <section className="w-full pb-14 sm:pb-20">
                    <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                            {filteredSurat.map((surat) => (
                                <article
                                    key={surat.id}
                                    className="bg-[#EFE1CF] rounded-[28px] p-6 sm:p-7 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between border border-[#DFCCB6]"
                                >
                                    <div>
                                        {/* Title */}
                                        <h3 className="font-serif font-bold text-lg sm:text-xl text-[#2A1307] leading-snug mb-2">
                                            {surat.title}
                                        </h3>

                                        {/* Purpose */}
                                        <p className="font-sans text-xs text-[#5C341F] leading-relaxed mb-3">
                                            {surat.purpose}
                                        </p>

                                        {/* Pembatas / Divider Line antara judul+keterangan dengan persyaratan */}
                                        <div className="border-t border-[#D5C0AC] my-3.5" />

                                        {/* Requirements Title */}
                                        <div className="font-sans font-bold text-xs sm:text-sm text-[#2A1307] mb-2.5">
                                            Persyaratan :
                                        </div>

                                        {/* Numbered Requirements */}
                                        <ol className="space-y-1.5 font-sans text-xs sm:text-sm text-[#3D1E0F] leading-relaxed">
                                            {surat.requirements.map((req, idx) => (
                                                <li key={idx} className="flex items-start gap-2">
                                                    <span className="font-bold text-[#BD6E37] shrink-0">
                                                        {idx + 1}.
                                                    </span>
                                                    <span>{req}</span>
                                                </li>
                                            ))}
                                        </ol>
                                    </div>
                                </article>
                            ))}
                        </div>

                        {filteredSurat.length === 0 && (
                            <div className="text-center py-12 bg-[#FAF1E6]/40 rounded-3xl border border-[#E2CEB9]">
                                <p className="font-sans text-[#2A1307] font-semibold text-base">
                                    Jenis surat "{searchQuery}" tidak ditemukan.
                                </p>
                                <p className="text-xs text-[#5C341F] mt-1">
                                    Silakan gunakan kata kunci lain seperti "Usaha", "SKCK", "Domisili", atau "Nikah".
                                </p>
                            </div>
                        )}

                        {/* 3. Steps Section (Langkah-Langkah Pengurusan Surat - Coklat Tua seperti Asisten AI Beranda) */}
                        <div className="mt-16 sm:mt-24 bg-[#38190C] border border-[#4E2412] rounded-[32px] sm:rounded-[36px] p-6 sm:p-10 shadow-xl">
                            {/* Pill Header */}
                            <div className="flex justify-start mb-8 sm:mb-10">
                                <div className="inline-flex items-center px-6 sm:px-10 py-3 rounded-full bg-[#BD6E37] text-white font-sans font-bold tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm uppercase shadow-sm">
                                    LANGKAH - LANGKAH PENGURUSAN SURAT
                                </div>
                            </div>

                            {/* 3 Step Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                                {STEPS.map((stepItem) => (
                                    <div
                                        key={stepItem.step}
                                        className="bg-[#4A2411]/85 rounded-2xl sm:rounded-[26px] p-6 sm:p-8 text-center text-white shadow-md border border-[#BD6E37]/30 flex flex-col items-center hover:-translate-y-1 transition-transform duration-300"
                                    >
                                        {/* Number Badge */}
                                        <div className="w-12 h-12 rounded-full bg-[#BD6E37] text-white font-black font-sans text-xl flex items-center justify-center mb-4 shadow-sm">
                                            {stepItem.step}
                                        </div>

                                        {/* Title */}
                                        <h4 className="font-serif font-bold text-base sm:text-lg text-white mb-2 tracking-wide">
                                            {stepItem.title}
                                        </h4>

                                        {/* Description */}
                                        <p className="font-sans text-xs sm:text-sm text-[#F7E5D0] leading-relaxed max-w-xs font-normal">
                                            {stepItem.desc}
                                        </p>
                                    </div>
                                ))}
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

