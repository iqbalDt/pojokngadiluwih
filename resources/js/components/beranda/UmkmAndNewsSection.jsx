import React, { useState } from 'react';
import { ArrowRight, Phone, Newspaper, Store } from 'lucide-react';

const FALLBACK_UMKM = [
    {
        id: 'fb-umkm-1',
        name: 'Kacang Oven Gurih Bu Surni',
        description: 'Kacang khas renyah tanpa minyak berlebih dan oleh-oleh favorit warga.',
        price: 15000,
        price_unit: 'bks',
        phone: '6281234567890',
        image_url: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=600&auto=format&fit=crop',
    },
    {
        id: 'fb-umkm-2',
        name: 'Keripik Tempe Renyah Bu Siti',
        description: 'Keripik tempe kedelai murni dengan bumbu rempah tradisional pilihan.',
        price: 15000,
        price_unit: 'bks',
        phone: '6281234567890',
        image_url: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=600&auto=format&fit=crop',
    },
    {
        id: 'fb-umkm-3',
        name: 'Anyaman Bambu Berkah',
        description: 'Keranjang hias, besek modern, dan wadah serbaguna dari bambu pilihan.',
        price: 35000,
        price_unit: 'pcs',
        phone: '6285712345678',
        image_url: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=600&auto=format&fit=crop',
    },
    {
        id: 'fb-umkm-4',
        name: 'Sambal Pecel Khas Kediri',
        description: 'Bumbu pecel otentik gurih pedas siap seduh, tahan hingga 3 bulan.',
        price: 20000,
        price_unit: 'bks',
        phone: '6281234567890',
        image_url: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=600&auto=format&fit=crop',
    },
];

const FALLBACK_NEWS = [
    {
        id: 'fb-news-1',
        category: 'Kegiatan',
        title: 'Pelatihan Digitalisasi & Pemasaran Online bagi UMKM Desa Ngadiluwih',
        date: '24 Okt 2026',
        image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
        excerpt: 'Pemerintah Desa Ngadiluwih menggelar bimbingan teknis pemasaran digital dan foto produk untuk memajukan produk unggulan warga desa.',
        slug: '',
    },
    {
        id: 'fb-news-2',
        category: 'Pengumuman',
        title: 'Jadwal Posyandu Balita dan Pemeriksaan Kesehatan Lansia Bulan Ini',
        date: '21 Okt 2026',
        image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
        excerpt: 'Informasi lengkap jadwal pelayanan kesehatan rutin posyandu balita dan lansia di seluruh pos RW Desa Ngadiluwih.',
        slug: '',
    },
    {
        id: 'fb-news-3',
        category: 'Pembangunan',
        title: 'Peningkatan Saluran Irigasi Pertanian di Wilayah Persawahan Ngadiluwih',
        date: '15 Okt 2026',
        image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
        excerpt: 'Realisasi proyek pemeliharaan saluran irigasi guna mengoptimalkan pasokan air bagi para petani desa.',
        slug: '',
    },
    {
        id: 'fb-news-4',
        category: 'Ekonomi',
        title: 'Pasar Ngadiluwih Dorong Ekonomi Kerakyatan dengan Layanan Terintegrasi',
        date: '10 Okt 2026',
        image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
        excerpt: 'Penataan pedagang dan penguatan promosi produk lokal warga terus ditingkatkan bersama pengelola pasar desa.',
        slug: '',
    },
];

function formatPrice(val, unit = 'bks') {
    if (!val) return 'Harga Terjangkau';
    if (typeof val === 'number') {
        return `Rp ${val.toLocaleString('id-ID')}/${unit || 'bks'}`;
    }
    const str = String(val).trim();
    if (str.startsWith('Rp')) return str;
    return `Rp ${str}`;
}

function formatNewsDate(val) {
    if (!val) return 'Terbaru';
    const str = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
        const parsed = new Date(str);
        if (!Number.isNaN(parsed.getTime())) {
            return parsed.toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
            });
        }
    }
    return str;
}

function UmkmCard({ item, routes }) {
    const [imgError, setImgError] = useState(false);
    const cleanPhone = (item.phone || item.whatsapp || '6281234567890').replace(/[^0-9]/g, '');
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Halo, saya tertarik memesan produk ${item.name || item.title || 'UMKM'} di PojokNgadiluwih.`)}`;
    const showUrl = item.show_url || (item.slug ? `${routes.umkmIndex || '/umkm'}/${item.slug}` : routes.umkmIndex || '/umkm');
    const imgSrc = item.image_url || item.image || item.photo || null;

    return (
        <article className="bg-white rounded-[16px] sm:rounded-[20px] p-2.5 sm:p-3 border border-[#3D1E0F]/15 shadow-xs flex flex-col justify-between gap-2 group hover:shadow-md transition h-full">
            <div>
                <a
                    href={showUrl}
                    className="block w-full aspect-[4/3] sm:aspect-[16/10] rounded-[12px] sm:rounded-[14px] overflow-hidden bg-[#FAF3EA] mb-2"
                >
                    {imgSrc && !imgError ? (
                        <img
                            src={imgSrc}
                            alt={item.name || item.title}
                            onError={() => setImgError(true)}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F3E2D0] to-[#E5C5A7] text-[#8E4A1E]">
                            <Store className="w-6 h-6 sm:w-7 sm:h-7 opacity-80" />
                        </div>
                    )}
                </a>

                <h3 className="font-serif font-bold text-[#2A1307] text-xs sm:text-sm leading-snug line-clamp-1 group-hover:text-[#BD6E37] transition">
                    <a href={showUrl}>{item.name || item.title}</a>
                </h3>
                <p className="text-[11px] sm:text-xs text-[#5C3822] mt-0.5 line-clamp-2 leading-snug">
                    {item.description || 'Produk unggulan warga Desa Ngadiluwih.'}
                </p>
            </div>

            <div className="flex items-center justify-between gap-1.5 pt-1 border-t border-[#F0E4D7]">
                <span className="font-sans font-bold text-[#9A4E1D] text-[11px] sm:text-xs truncate">
                    {formatPrice(item.price, item.price_unit)}
                </span>

                <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#BD6E37] hover:bg-[#9E5220] text-white flex items-center justify-center shadow-xs hover:scale-105 active:scale-95 transition shrink-0"
                    title="Pesan via WhatsApp"
                    aria-label="Pesan via WhatsApp"
                >
                    <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" />
                </a>
            </div>
        </article>
    );
}

function NewsCard({ item, routes }) {
    const [imgError, setImgError] = useState(false);
    const showUrl = item.show_url || (item.slug ? `${routes.newsIndex || '/berita'}/${item.slug}` : routes.newsIndex || '/berita');
    const imgSrc = item.image_url || item.image || null;
    const displayDate = formatNewsDate(item.date || item.published_at || item.created_at);

    return (
        <article className="bg-[#FFFDF9] border border-[#E9DFD3] rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-xs hover:shadow-md transition flex flex-row sm:flex-col gap-3 sm:gap-3 h-full group">
            <a
                href={showUrl}
                className="w-24 h-24 sm:w-full sm:h-36 xl:h-40 rounded-xl sm:rounded-2xl overflow-hidden bg-[#FAF2E8] relative shrink-0 block"
            >
                {imgSrc && !imgError ? (
                    <img
                        src={imgSrc}
                        alt={item.title}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-[#DECBBA] to-[#EFE4D6] text-[#5C3925] p-2 text-center">
                        <Newspaper className="w-6 h-6 sm:w-8 sm:h-8 text-[#BD6E37]" />
                    </div>
                )}
            </a>

            <div className="flex flex-col justify-between flex-1 min-w-0">
                <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#BD6E37] mb-1 truncate">
                        {item.category && (
                            <>
                                <span className="uppercase tracking-wide">{item.category}</span>
                                <span className="opacity-50">•</span>
                            </>
                        )}
                        <span className="truncate">{displayDate}</span>
                    </div>

                    <h3 className="font-serif font-bold text-sm sm:text-base text-[#2A1307] leading-snug line-clamp-2 group-hover:text-[#BD6E37] transition">
                        <a href={showUrl}>{item.title}</a>
                    </h3>

                    <p className="hidden sm:line-clamp-2 text-xs text-[#5C4233] leading-relaxed mt-1.5 font-light">
                        {item.excerpt || item.content || ''}
                    </p>
                </div>

                <div className="pt-2">
                    <a
                        href={showUrl}
                        className="text-[11px] sm:text-xs font-semibold text-[#BD6E37] hover:text-[#8E4A1E] inline-flex items-center gap-1 transition"
                    >
                        <span>Baca selengkapnya</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                </div>
            </div>
        </article>
    );
}

export default function UmkmAndNewsSection({ featuredUmkm = [], latestNews = [], routes = {} }) {
    const displayUmkm = featuredUmkm && featuredUmkm.length > 0 ? featuredUmkm.slice(0, 4) : FALLBACK_UMKM;
    const displayNews = latestNews && latestNews.length > 0 ? latestNews.slice(0, 4) : FALLBACK_NEWS;

    return (
        <section className="py-10 sm:py-14 lg:py-16 bg-[#F5EFE6] w-full">
            <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-stretch">

                    {/* Left Column: KATALOG UMKM */}
                    <div className="lg:col-span-5 flex flex-col justify-between h-full">
                        <div className="mb-4 flex items-end justify-between gap-2">
                            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-wide text-[#3D1E0F] border-b-2 border-[#3D1E0F] inline-block pb-1">
                                KATALOG UMKM
                            </h2>
                            <a
                                href={routes.umkmIndex || '/umkm'}
                                className="lg:hidden text-xs font-sans font-semibold text-[#9A4E1D] hover:text-[#3D1E0F] inline-flex items-center gap-1 transition"
                            >
                                <span>Lihat semuanya</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                        </div>

                        <div className="bg-[#D4A987] border-2 border-[#3D1E0F] rounded-[24px] sm:rounded-[32px] p-3 sm:p-4 xl:p-5 flex flex-col justify-between flex-1 gap-3 shadow-sm">
                            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 flex-1">
                                {displayUmkm.map((item, idx) => (
                                    <UmkmCard
                                        key={item.id || item.slug || idx}
                                        item={item}
                                        routes={routes}
                                    />
                                ))}
                            </div>

                            <div className="text-center pt-1 pb-0.5">
                                <a
                                    href={routes.umkmIndex || '/umkm'}
                                    className="text-xs sm:text-sm font-sans font-semibold text-[#3D1E0F] hover:text-[#BD6E37] transition cursor-pointer inline-flex items-center gap-1"
                                >
                                    <span>Lihat semuanya</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: KABAR DESA */}
                    <div className="lg:col-span-7 flex flex-col justify-between h-full">
                        <div className="mb-4 flex items-end justify-between gap-2">
                            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#3D1E0F] border-b-2 border-[#3D1E0F] inline-block pb-1">
                                KABAR DESA
                            </h2>
                            <a
                                href={routes.newsIndex || '/berita'}
                                className="text-xs sm:text-sm font-sans font-semibold text-[#9A4E1D] hover:text-[#3D1E0F] inline-flex items-center gap-1 transition"
                            >
                                <span>Lihat semua berita</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 flex-1">
                            {displayNews.map((item, idx) => (
                                <NewsCard
                                    key={item.id || item.slug || idx}
                                    item={item}
                                    routes={routes}
                                />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
