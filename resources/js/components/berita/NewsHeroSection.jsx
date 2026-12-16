import React, { useState } from 'react';
import { Search, Calendar } from 'lucide-react';

export default function NewsHeroSection({
    currentSearch = '',
    currentCategory = '',
    onSearchSubmit,
    onCategoryChange,
}) {
    const [searchTerm, setSearchTerm] = useState(currentSearch);

    const categories = [
        { label: 'Semua Warta', value: '' },
        { label: 'Pengumuman Resmi', value: 'Pengumuman' },
        { label: 'Kegiatan Desa', value: 'Kegiatan Desa' },
        { label: 'Pembangunan', value: 'Pembangunan' },
        { label: 'Kesehatan & Posyandu', value: 'Kesehatan' },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSearchSubmit) {
            onSearchSubmit(searchTerm);
        }
    };

    return (
        <section className="w-full bg-[#F5EFE6] text-[#2A1307] pt-8 sm:pt-12 pb-6">
            <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
                {/* Tag Pill */}
                <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#EFE1CF] border border-[#DFCCB6] text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#5C341F] shadow-xs mb-5 flex-wrap">
                    <span>INFORMASI PUBLIK &amp; WARTA WARGA</span>
                    <span className="text-[#D4C0AA]">|</span>
                    <span className="font-semibold">KECAMATAN NGADILUWIH, KAB. KEDIRI</span>
                </div>

                {/* Big Serif Heading */}
                <h1 className="font-serif font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#2A1307] tracking-tight leading-[1.15] mb-3">
                    Berita &amp; Pengumuman Desa<br />
                    <span className="italic font-semibold text-[#BD6E37]">Ngadiluwih</span>
                </h1>

                {/* Description */}
                <p className="font-sans font-medium text-[#4E3120] text-sm sm:text-base md:text-lg max-w-3xl leading-relaxed mb-6">
                    Ikuti informasi resmi seputar program pembangunan, agenda posyandu, penyaluran bantuan sosial, serta kabar guyub rukun kemasyarakatan terkini.
                </p>

                {/* Search Bar & Filter Container matching Beranda warm tan card */}
                <div className="w-full bg-[#EFE1CF] border border-[#DFCCB6] rounded-[28px] sm:rounded-[36px] p-4 sm:p-6 mb-6 shadow-sm space-y-4">
                    {/* Top Row: Search Input + Year Pill */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full">
                        <form onSubmit={handleSubmit} className="relative flex-1">
                            <div className="relative flex items-center bg-[#FFFDF9] rounded-full px-5 sm:px-6 py-3.5 sm:py-4 border border-[#DFCCB6] focus-within:border-[#38190C] transition">
                                <Search className="w-5 h-5 text-[#BD6E37] shrink-0 mr-3.5" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Cari warta desa, jadwal posyandu, bantuan sosial, atau kegiatan..."
                                    className="w-full bg-transparent text-xs sm:text-sm text-[#2A1307] placeholder-[#7A5E4E] focus:outline-none"
                                />
                            </div>
                        </form>

                        <div className="inline-flex items-center justify-center gap-2.5 bg-[#38190C] rounded-full px-6 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold text-[#FFF8F0] shrink-0 shadow-xs">
                            <Calendar className="w-4 h-4 text-[#F4B886]" />
                            <span>Tahun: 2026</span>
                        </div>
                    </div>

                    {/* Bottom Row: Category Filter Pills inside container */}
                    <div className="flex items-center gap-1.5 sm:gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                        {categories.map((cat) => {
                            const isActive =
                                (cat.value === '' && (!currentCategory || currentCategory === '')) ||
                                (cat.value !== '' && currentCategory?.toLowerCase().includes(cat.value.toLowerCase()));

                            return (
                                <button
                                    key={cat.label}
                                    type="button"
                                    onClick={() => onCategoryChange && onCategoryChange(cat.value)}
                                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
                                        isActive
                                            ? 'bg-[#38190C] text-white font-semibold shadow-sm'
                                            : 'bg-[#FFFDF9] text-[#4E3120] border border-[#DFCCB6] hover:bg-[#FAF4ED] font-semibold'
                                    }`}
                                >
                                    {cat.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

