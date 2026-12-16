import React from 'react';

export default function ProfileHeroSection() {
    return (
        <section className="relative bg-[#F5EFE6] text-[#2A1307] pt-12 pb-12 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16 overflow-hidden w-full text-center">
            {/* Ambient pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#BD6E37_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

            <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative flex flex-col items-center">
                {/* Pill Tag */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE1CF] border border-[#DFCCB6] text-[#5C341F] text-xs sm:text-sm font-semibold w-fit tracking-wider shadow-xs mb-5">
                    <span>MENGENAL LEBIH DEKAT</span>
                    <span className="text-[#D4C0AA]">|</span>
                    <span>KECAMATAN NGADILUWIH, KAB. KEDIRI</span>
                </div>

                {/* Hero Title */}
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#2A1307] tracking-tight leading-[1.15] mb-4">
                    Profil Desa <br />
                    <span className="italic font-semibold text-[#BD6E37]">Ngadiluwih</span>
                </h1>

                {/* Subtitle Description */}
                <p className="font-sans font-medium text-[#4E3120] text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl mx-auto">
                    Informasi lengkap visi misi desa, sejarah peta lokasi serta jajaran aparatur Pemerintah di Desa Ngadiluwih, Kecamatan Ngadiluwih, Kabupaten Kediri.
                </p>
            </div>
        </section>
    );
}

