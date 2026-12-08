import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, MapPin, Clock, ArrowRight } from 'lucide-react';

const MONTHLY_AGENDAS = [
    {
        day: 5,
        title: 'Posyandu Balita & Pemeriksaan Lansia',
        time: '08.00 – 11.00 WIB',
        location: 'Balai Dusun Ngadiluwih, Ngadiloyo & Kandang Sapi',
        category: 'Kesehatan',
    },
    {
        day: 12,
        title: 'Musyawarah Dusun & Layanan Surat Terpadu',
        time: '08.30 – 13.00 WIB',
        location: 'Pendopo Balai Desa Ngadiluwih',
        category: 'Pelayanan',
    },
    {
        day: 20,
        title: 'Kerja Bakti Lingkungan & Saluran Irigasi',
        time: '07.00 – 10.00 WIB',
        location: 'Seluruh Wilayah 3 Dusun Desa Ngadiluwih',
        category: 'Gotong Royong',
    },
    {
        day: 28,
        title: 'Bazar & Pameran Produk UMKM Desa',
        time: '09.00 – 16.00 WIB',
        location: 'Halaman Balai Desa Ngadiluwih',
        category: 'Ekonomi & UMKM',
    },
];

export default function AgendaAndStatsSection({ routes = {} }) {
    const today = new Date();
    const todayDay = today.getDate();
    const todayMonth = today.getMonth();
    const todayYear = today.getFullYear();

    const [viewDate, setViewDate] = useState(new Date());
    const [touchStartX, setTouchStartX] = useState(null);

    // Pilih default agenda terdekat dari tanggal hari ini
    const initialAgendaDay =
        MONTHLY_AGENDAS.find((a) => a.day >= todayDay)?.day ?? MONTHLY_AGENDAS[0].day;
    const [selectedDay, setSelectedDay] = useState(initialAgendaDay);

    const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ];

    const prevMonth = () => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
    };

    const handleTouchStart = (e) => {
        setTouchStartX(e.touches[0].clientX);
    };

    const handleTouchEnd = (e) => {
        if (touchStartX === null) return;
        const diffX = touchStartX - e.changedTouches[0].clientX;
        if (diffX > 45) {
            nextMonth();
        } else if (diffX < -45) {
            prevMonth();
        }
        setTouchStartX(null);
    };

    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const monthNumber = month + 1 < 10 ? `0${month + 1}` : `${month + 1}`;

    const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const agendaByDay = new Map(MONTHLY_AGENDAS.map((item) => [item.day, item]));
    const selectedAgenda = agendaByDay.get(selectedDay) || MONTHLY_AGENDAS[0];

    const calendarCells = [];

    for (let i = firstDayIndex - 1; i >= 0; i--) {
        calendarCells.push({
            day: daysInPrevMonth - i,
            currentMonth: false,
            isToday: false,
            agenda: null,
            key: `prev-${i}`,
        });
    }

    for (let i = 1; i <= daysInMonth; i++) {
        const isCurrentToday = i === todayDay && month === todayMonth && year === todayYear;
        calendarCells.push({
            day: i,
            currentMonth: true,
            isToday: isCurrentToday,
            agenda: agendaByDay.get(i) || null,
            key: `curr-${i}`,
        });
    }

    const totalCellsTarget = calendarCells.length > 35 ? 42 : 35;
    const remaining = totalCellsTarget - calendarCells.length;
    for (let i = 1; i <= remaining; i++) {
        calendarCells.push({
            day: i,
            currentMonth: false,
            isToday: false,
            agenda: null,
            key: `next-${i}`,
        });
    }

    const dayHeaders = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

    return (
        <section className="py-12 sm:py-16 lg:py-20 bg-[#F5EFE6] w-full">
            <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-stretch">

                    {/* Kolom Kiri: Agenda Terkini (Kalender Interaktif + Daftar Agenda) */}
                    <div
                        className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#E5D7C6] flex flex-col justify-between gap-6"
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                    >
                        <div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2A1307]">
                                    Agenda <span className="text-[#BD6E37]">Terkini</span>
                                </h2>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F1E7] border border-[#E6D5C1] text-[11px] font-sans font-semibold text-[#5C341F]">
                                    <CalendarIcon className="w-3.5 h-3.5 text-[#BD6E37]" />
                                    Klik tanggal bertanda
                                </span>
                            </div>
                            <p className="font-sans text-xs sm:text-sm text-[#5C4233] mb-5">
                                Jadwal kegiatan warga, pelayanan desa, dan bazar UMKM bulan {monthNames[month]} {year}.
                            </p>

                            {/* Header Bulan */}
                            <div className="flex items-center justify-between bg-[#F8F3EC] rounded-2xl px-3 sm:px-4 py-2.5 mb-4 border border-[#E6D7C5] select-none">
                                <button
                                    type="button"
                                    onClick={prevMonth}
                                    aria-label="Bulan sebelumnya"
                                    className="p-1.5 rounded-lg hover:bg-[#EAE0D3] text-[#2A1307] transition cursor-pointer"
                                    title="Bulan Sebelumnya"
                                >
                                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                                </button>

                                <span className="font-serif font-bold text-[#2A1307] text-sm sm:text-base tracking-wide">
                                    {monthNames[month]} {year}
                                </span>

                                <button
                                    type="button"
                                    onClick={nextMonth}
                                    aria-label="Bulan berikutnya"
                                    className="p-1.5 rounded-lg hover:bg-[#EAE0D3] text-[#2A1307] transition cursor-pointer"
                                    title="Bulan Berikutnya"
                                >
                                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                                </button>
                            </div>

                            {/* Grid Kalender */}
                            <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center mb-5 font-sans">
                                {dayHeaders.map((dh, idx) => (
                                    <div
                                        key={idx}
                                        className={`text-xs font-semibold py-1.5 ${
                                            idx === 6 ? 'text-red-700 font-bold' : 'text-[#5C4233]'
                                        }`}
                                    >
                                        {dh}
                                    </div>
                                ))}

                                {calendarCells.map((cell, cellIdx) => {
                                    const isSunday = cellIdx % 7 === 6;
                                    const hasAgenda = Boolean(cell.agenda);
                                    const isSelected = cell.currentMonth && hasAgenda && cell.day === selectedDay;

                                    let cellStyle = 'text-[#2A1307]';
                                    if (!cell.currentMonth) {
                                        cellStyle = isSunday ? 'text-red-300' : 'text-[#C8B9A8]';
                                    } else if (isSelected) {
                                        cellStyle = 'bg-[#38190C] text-white font-bold shadow-md scale-105';
                                    } else if (hasAgenda) {
                                        cellStyle = 'bg-[#BD6E37] text-white font-bold shadow-xs hover:bg-[#A35A28]';
                                    } else if (isSunday) {
                                        cellStyle = 'text-red-700 font-semibold';
                                    }

                                    return (
                                        <button
                                            key={cell.key}
                                            type="button"
                                            disabled={!cell.currentMonth || !hasAgenda}
                                            onClick={() => hasAgenda && setSelectedDay(cell.day)}
                                            title={cell.agenda ? `${cell.agenda.title} (${cell.agenda.time})` : undefined}
                                            className={`relative py-2 text-xs sm:text-sm font-medium rounded-xl flex items-center justify-center transition select-none ${cellStyle} ${
                                                hasAgenda ? 'cursor-pointer' : 'cursor-default'
                                            } ${
                                                cell.isToday && !hasAgenda
                                                    ? 'ring-2 ring-[#BD6E37] ring-offset-1 font-bold bg-[#FAF3EA]'
                                                    : ''
                                            } ${
                                                cell.isToday && hasAgenda
                                                    ? 'ring-2 ring-[#F4B886] ring-offset-1'
                                                    : ''
                                            }`}
                                        >
                                            <span>{cell.day}</span>
                                            {cell.isToday && (
                                                <span
                                                    className={`absolute bottom-0.5 w-1 h-1 rounded-full ${
                                                        hasAgenda ? 'bg-white' : (isSunday ? 'bg-red-600' : 'bg-[#BD6E37]')
                                                    }`}
                                                />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Detail Agenda Terpilih + Daftar Ringkas Agenda */}
                        <div className="space-y-3">
                            <div className="bg-[#FAF4ED] border border-[#E2D0BC] rounded-2xl p-4 sm:p-5 space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="px-2.5 py-0.5 rounded-full bg-[#BD6E37] text-white font-sans text-[11px] font-semibold">
                                        {selectedAgenda.category}
                                    </span>
                                    <span className="font-sans text-xs font-bold text-[#38190C]">
                                        {selectedAgenda.day < 10 ? `0${selectedAgenda.day}` : selectedAgenda.day}/{monthNumber}/{year}
                                    </span>
                                </div>
                                <h3 className="font-serif text-base sm:text-lg font-bold text-[#2A1307] leading-snug">
                                    {selectedAgenda.title}
                                </h3>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-sans text-[#4E3120]">
                                    <span className="inline-flex items-center gap-1.5">
                                        <Clock className="w-3.5 h-3.5 text-[#BD6E37]" />
                                        {selectedAgenda.time}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <MapPin className="w-3.5 h-3.5 text-[#BD6E37]" />
                                        {selectedAgenda.location}
                                    </span>
                                </div>
                            </div>

                            {/* Daftar Cepat 4 Agenda Bulan Ini */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {MONTHLY_AGENDAS.map((item) => {
                                    const active = item.day === selectedDay;
                                    return (
                                        <button
                                            key={item.day}
                                            type="button"
                                            onClick={() => setSelectedDay(item.day)}
                                            className={`text-left px-3.5 py-2.5 rounded-xl border transition cursor-pointer font-sans flex items-center gap-2.5 ${
                                                active
                                                    ? 'bg-[#38190C] border-[#38190C] text-white shadow-sm'
                                                    : 'bg-[#FAF4ED] border-[#E8D8C6] text-[#2A1307] hover:border-[#BD6E37]'
                                            }`}
                                        >
                                            <span
                                                className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                                                    active ? 'bg-[#BD6E37] text-white' : 'bg-[#EAD9C5] text-[#2A1307]'
                                                }`}
                                            >
                                                {item.day}
                                            </span>
                                            <span className="text-xs font-semibold line-clamp-1">
                                                {item.title}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Kolom Kanan: Tentang Website & 4 Statistik Resmi Desa */}
                    <div className="lg:col-span-6 flex flex-col justify-between h-full gap-6">
                        <div className="bg-[#FFFDF9] border border-[#E4D5C5] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
                            <span className="inline-block bg-[#BD6E37] text-white px-4 py-1.5 rounded-full font-sans font-semibold text-xs uppercase tracking-wider shadow-xs">
                                Tentang Portal Desa
                            </span>
                            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2A1307] leading-tight">
                                Pusat Informasi &amp; Pelayanan Terpadu Desa Ngadiluwih
                            </h2>
                            <p className="font-sans text-[#4E3120] text-sm sm:text-base leading-relaxed">
                                <strong className="font-bold text-[#9A4C1B]">PojokNgadiluwih</strong> adalah portal digital resmi Desa Ngadiluwih, Kabupaten Kediri, yang menyatukan informasi layanan surat, berita desa, kanal aspirasi warga, dan katalog UMKM lokal dalam satu platform yang transparan dan mudah diakses.
                            </p>
                            <div className="pt-1 flex flex-wrap gap-3">
                                <a
                                    href={routes.profile || '/profil'}
                                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-sans font-semibold text-[#9A4C1B] hover:text-[#38190C] transition"
                                >
                                    <span>Pelajari Profil Desa</span>
                                    <ArrowRight className="w-4 h-4" />
                                </a>
                                <span className="text-[#D4C0AA]">•</span>
                                <a
                                    href={routes.demographics || '/demografi'}
                                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-sans font-semibold text-[#9A4C1B] hover:text-[#38190C] transition"
                                >
                                    <span>Lihat Data Demografi</span>
                                    <ArrowRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>

                        {/* 4 Kartu Statistik Resmi */}
                        <div className="grid grid-cols-2 gap-4 sm:gap-5">
                            <div className="bg-[#EFE1CF] rounded-2xl p-5 sm:p-6 text-[#2A1307] shadow-sm border border-[#DFCCB6] flex flex-col justify-between min-h-[120px]">
                                <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#5C341F]">
                                    Total Penduduk
                                </span>
                                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-[#2A1307] my-1.5 tracking-tight">
                                    6.026
                                </p>
                                <span className="font-sans text-xs text-[#4E3120] font-medium">
                                    Jiwa Terdata
                                </span>
                            </div>

                            <div className="bg-[#EFE1CF] rounded-2xl p-5 sm:p-6 text-[#2A1307] shadow-sm border border-[#DFCCB6] flex flex-col justify-between min-h-[120px]">
                                <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#5C341F]">
                                    Kepala Keluarga
                                </span>
                                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-[#2A1307] my-1.5 tracking-tight">
                                    2.136
                                </p>
                                <span className="font-sans text-xs text-[#4E3120] font-medium">
                                    KK di 3 Dusun
                                </span>
                            </div>

                            <div className="bg-[#EFE1CF] rounded-2xl p-5 sm:p-6 text-[#2A1307] shadow-sm border border-[#DFCCB6] flex flex-col justify-between min-h-[120px]">
                                <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#5C341F]">
                                    Panduan Surat
                                </span>
                                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-[#2A1307] my-1.5 tracking-tight">
                                    6 Jenis
                                </p>
                                <span className="font-sans text-xs text-[#4E3120] font-medium">
                                    SKU, SKCK, Domisili, dll.
                                </span>
                            </div>

                            <div className="bg-[#EFE1CF] rounded-2xl p-5 sm:p-6 text-[#2A1307] shadow-sm border border-[#DFCCB6] flex flex-col justify-between min-h-[120px]">
                                <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#5C341F]">
                                    Wilayah Dusun
                                </span>
                                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-[#2A1307] my-1.5 tracking-tight">
                                    3 Dusun
                                </p>
                                <span className="font-sans text-xs text-[#4E3120] font-medium">
                                    Ngadiluwih, Ngadiloyo, Kandang Sapi
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
