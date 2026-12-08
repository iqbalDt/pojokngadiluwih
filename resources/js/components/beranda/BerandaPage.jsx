import React from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AgendaAndStatsSection from './AgendaAndStatsSection';
import UmkmAndNewsSection from './UmkmAndNewsSection';
import AiAssistantSection from './AiAssistantSection';
import Footer from './Footer';

export default function BerandaPage({ initialData = {} }) {
    const {
        latestNews = [],
        featuredUmkm = [],
        agendas = [],
        routes = {},
    } = initialData;

    return (
        <div className="min-h-screen bg-[#F5EFE6] text-[#3D1E0F] flex flex-col font-sans selection:bg-[#BD6E37] selection:text-white">
            {/* Top Navbar */}
            <Navbar routes={routes} />

            {/* Main Content Sections (Diurutkan berdasarkan prioritas informasi warga) */}
            <main className="flex-grow">
                {/* 1. Hero Section: Fitur Cari Layanan & Pintasan Utama */}
                <HeroSection routes={routes} />

                {/* 2. Informasi Utama Terpusat: Kabar Desa & Katalog UMKM Unggulan */}
                <UmkmAndNewsSection
                    featuredUmkm={featuredUmkm}
                    latestNews={latestNews}
                    routes={routes}
                />

                {/* 3. Agenda Terkini Interaktif & Profil Ringkas + Statistik Desa */}
                <AgendaAndStatsSection agendas={agendas} routes={routes} />

                {/* 4. Fitur Cerdas Asisten AI & Manfaatnya */}
                <AiAssistantSection />
            </main>

            {/* Bottom Footer */}
            <Footer routes={routes} />
        </div>
    );
}

