import React from 'react';
import { ArrowLeft, MessageCircle, MapPin, ShieldCheck, ShoppingBag, Store, Tag } from 'lucide-react';
import Navbar from '../beranda/Navbar';
import Footer from '../beranda/Footer';

export default function UmkmDetailPage({ initialData = {} }) {
    const {
        routes = {},
        umkm = {},
    } = initialData;

    const waOrderUrl = umkm.whatsapp_order_url || '#';

    return (
        <div className="min-h-screen bg-[#F5EFE6] text-[#2A1307] flex flex-col font-sans selection:bg-[#BD6E37] selection:text-white w-full">
            {/* Top Navbar */}
            <Navbar routes={routes} activePage="umkm" />

            {/* Main Content Area */}
            <main className="flex-grow w-full py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
                {/* Breadcrumb Navigation */}
                <nav className="flex items-center space-x-2 text-xs font-sans text-[#5C4233] font-medium mb-6">
                    <a href={routes.home || '/'} className="hover:text-[#BD6E37] transition">Beranda</a>
                    <span className="opacity-60">/</span>
                    <a href={routes.umkmIndex || '/umkm'} className="hover:text-[#BD6E37] transition">Katalog UMKM</a>
                    <span className="opacity-60">/</span>
                    <span className="text-[#2A1307] font-bold truncate">{umkm.name || 'Detail Toko'}</span>
                </nav>

                {/* Main Card */}
                <div className="bg-[#FFFDF9] dark:bg-[#18120D] rounded-3xl border border-[#E4D5C5] dark:border-[#2A1E17] shadow-sm overflow-hidden p-6 sm:p-10 transition-colors">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                        {/* Left Column: Foto Produk / Toko */}
                        <div className="lg:col-span-5 flex flex-col">
                            <div className="w-full aspect-[4/3] sm:aspect-square rounded-2xl bg-[#EFE1CF] dark:bg-[#251B15] border border-[#DFCCB6] dark:border-[#3A2B20] overflow-hidden relative shadow-sm flex items-center justify-center">
                                {umkm.image_url ? (
                                    <img
                                        src={umkm.image_url}
                                        alt={`Foto produk ${umkm.name}`}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center p-8 text-center">
                                        <div className="w-20 h-20 rounded-2xl bg-[#EADBCC]/80 dark:bg-[#2A1E17] flex items-center justify-center mb-3 text-[#BD6E37]">
                                            <ShoppingBag className="w-10 h-10 text-[#BD6E37]" />
                                        </div>
                                        <span className="font-sans font-bold text-base text-[#38190C] dark:text-[#F8F1EB]">
                                            {umkm.name || 'Katalog Resmi UMKM'}
                                        </span>
                                        <span className="font-sans text-xs text-[#6E4F3E] dark:text-[#BCAAA0] mt-1">
                                            UMKM Desa Ngadiluwih
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Back Link */}
                            <div className="mt-6 hidden lg:block">
                                <a
                                    href={routes.umkmIndex || '/umkm'}
                                    className="inline-flex items-center gap-2 text-xs font-sans font-semibold text-[#5C3D2E] dark:text-[#D4C3B5] hover:text-[#BD6E37] dark:hover:text-[#EB9A62] transition"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    <span>Kembali ke Semua Katalog</span>
                                </a>
                            </div>
                        </div>

                        {/* Right Column: Informasi Toko & Produk (Tanpa Data Personal) */}
                        <div className="lg:col-span-7 flex flex-col justify-between">
                            <div>
                                {/* Meta Badges */}
                                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                                    <span className="px-3 py-1 rounded-full bg-[#2A1307] text-[#FFF8F0] font-sans text-[11px] font-bold tracking-wide">
                                        {umkm.category || 'Kuliner & Camilan'}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5ECE1] dark:bg-[#221A14] text-[#4E3120] dark:text-[#D4C3B5] border border-[#E2D0BC] dark:border-[#3A2B20] text-[11px] font-sans font-semibold">
                                        <MapPin className="w-3.5 h-3.5 text-[#BD6E37]" />
                                        <span>Dusun {umkm.dusun || 'Ngadiluwih'}</span>
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50 text-[11px] font-sans font-semibold">
                                        <ShieldCheck className="w-3.5 h-3.5" />
                                        <span>Terverifikasi Desa</span>
                                    </span>
                                </div>

                                {/* Store / Product Title */}
                                <h1 className="font-serif font-bold text-2xl sm:text-4xl text-[#2A1307] dark:text-[#FAF3EB] leading-tight mb-2">
                                    {umkm.name}
                                </h1>

                                {/* Price Tag if Available */}
                                {umkm.price && (
                                    <div className="font-sans font-bold text-lg sm:text-xl text-[#9A4C1B] dark:text-[#EB9A62] mb-5">
                                        {umkm.price}
                                    </div>
                                )}

                                {/* Deskripsi Usaha */}
                                <div className="mt-5 pt-5 border-t border-[#E5D5C3] dark:border-[#2A1E17] space-y-2">
                                    <h2 className="text-xs font-sans font-bold uppercase tracking-wider text-[#5C3D2E] dark:text-[#D4C3B5]">
                                        Deskripsi Toko &amp; Produk
                                    </h2>
                                    <p className="font-sans text-sm text-[#38190C] dark:text-[#E6D7CD] leading-relaxed whitespace-pre-line">
                                        {umkm.description || 'Tidak ada deskripsi usaha.'}
                                    </p>
                                </div>

                                {/* Daftar Barang & Produk yang Dijual */}
                                <div className="mt-6 pt-5 border-t border-[#E5D5C3] dark:border-[#2A1E17] space-y-2.5">
                                    <h2 className="text-xs font-sans font-bold uppercase tracking-wider text-[#5C3D2E] dark:text-[#D4C3B5]">
                                        Daftar Barang &amp; Produk yang Dijual
                                    </h2>
                                    {Array.isArray(umkm.products_list) && umkm.products_list.length > 0 ? (
                                        <ul className="space-y-1.5 font-sans text-sm text-[#2A1307] dark:text-[#FAF3EB]">
                                            {umkm.products_list.map((prod, idx) => (
                                                <li key={idx} className="flex items-start gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#BD6E37] mt-2 shrink-0" />
                                                    <span>{prod}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-xs font-sans italic text-[#6E4F3E] dark:text-[#A89485]">
                                            Belum ada daftar rincian barang. Silakan hubungi penjual via WhatsApp untuk info produk lengkap.
                                        </p>
                                    )}
                                </div>

                                {/* Informasi Toko Publik (Tanpa Data Personal Pemilik / Alamat Detail / Nomor Mentah) */}
                                <div className="mt-6 pt-5 border-t border-[#E5D5C3] dark:border-[#2A1E17]">
                                    <h3 className="text-xs font-sans font-bold uppercase tracking-wider text-[#5C3D2E] dark:text-[#D4C3B5] mb-3">
                                        Informasi Toko
                                    </h3>
                                    <div className="bg-[#F5ECE1] dark:bg-[#201812] rounded-2xl border border-[#E2D0BC] dark:border-[#2A1E17] p-4 text-xs sm:text-sm font-sans space-y-2.5 text-[#38190C] dark:text-[#D4C3B5]">
                                        <div className="flex items-center gap-2.5">
                                            <Store className="w-4 h-4 text-[#BD6E37] shrink-0" />
                                            <span><strong className="text-[#2A1307] dark:text-[#FAF3EB]">Nama Toko:</strong> {umkm.name}</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <Tag className="w-4 h-4 text-[#BD6E37] shrink-0" />
                                            <span><strong className="text-[#2A1307] dark:text-[#FAF3EB]">Kategori:</strong> {umkm.category || 'UMKM Desa'}</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <MapPin className="w-4 h-4 text-[#BD6E37] shrink-0" />
                                            <span><strong className="text-[#2A1307] dark:text-[#FAF3EB]">Wilayah:</strong> Dusun {umkm.dusun || 'Ngadiluwih'}, Desa Ngadiluwih</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                                            <span>Terdaftar resmi pada direktori UMKM Pemerintah Desa Ngadiluwih (data pribadi pemilik dilindungi).</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Direct WhatsApp Call to Action */}
                            <div className="mt-8 pt-6 border-t border-[#E5D5C3] dark:border-[#2A1E17]">
                                <p className="text-xs font-sans text-[#5C3D2E] dark:text-[#D4C3B5] mb-3 text-center sm:text-left">
                                    Tanyakan ketersediaan produk, varian, dan pemesanan langsung melalui tautan WhatsApp resmi toko:
                                </p>
                                <a
                                    href={waOrderUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full py-3.5 px-6 rounded-2xl bg-[#38190C] hover:bg-[#251007] text-[#FFF8F0] font-sans font-bold text-xs sm:text-sm shadow-lg shadow-[#38190C]/25 border border-[#251007] flex items-center justify-center gap-2.5 transition duration-150 cursor-pointer"
                                >
                                    <MessageCircle className="w-5 h-5 fill-current text-[#F4B886]" />
                                    <span>Hubungi &amp; Pesan Langsung via WhatsApp</span>
                                </a>
                            </div>

                            {/* Back Link on Mobile */}
                            <div className="mt-6 text-center lg:hidden">
                                <a
                                    href={routes.umkmIndex || '/umkm'}
                                    className="inline-flex items-center gap-2 text-xs font-sans font-semibold text-[#5C3D2E] dark:text-[#D4C3B5] hover:text-[#BD6E37] transition"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    <span>Kembali ke Semua Katalog</span>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </main>

            {/* Bottom Footer */}
            <Footer routes={routes} />
        </div>
    );
}
