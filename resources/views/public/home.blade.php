@extends('layouts.app')

@section('title', 'Beranda')

@section('content')
@php
    $mappedNews = collect($latestNews ?? [])->map(function ($item) {
        $publishedAt = data_get($item, 'published_at') ?: data_get($item, 'created_at');
        $slug = data_get($item, 'slug');

        return [
            'id' => data_get($item, 'id'),
            'title' => data_get($item, 'title', ''),
            'slug' => $slug ?? '',
            'category' => data_get($item, 'category', 'Warta'),
            'excerpt' => data_get($item, 'excerpt') ?: \Illuminate\Support\Str::limit(strip_tags((string) data_get($item, 'content', '')), 140),
            'image_url' => data_get($item, 'image_url'),
            'date' => $publishedAt ? \Carbon\Carbon::parse($publishedAt)->locale('id')->translatedFormat('d M Y') : null,
            'show_url' => !empty($slug) ? route('news.show', $slug) : route('news.index'),
        ];
    })->values()->all();

    $mappedUmkm = collect($featuredUmkm ?? [])->map(function ($item) {
        $slug = data_get($item, 'slug');

        return [
            'id' => data_get($item, 'id'),
            'name' => data_get($item, 'name', ''),
            'slug' => $slug ?? '',
            'category' => data_get($item, 'category', 'Kuliner'),
            'description' => data_get($item, 'description', ''),
            'price' => data_get($item, 'price'),
            'price_unit' => data_get($item, 'price_unit', 'bks'),
            'phone' => data_get($item, 'clean_whatsapp_number') ?: data_get($item, 'whatsapp') ?: data_get($item, 'phone'),
            'image_url' => data_get($item, 'image_url'),
            'show_url' => !empty($slug) ? route('umkm.show', $slug) : route('umkm.index'),
        ];
    })->values()->all();

    $initialProps = [
        'latestNews' => $mappedNews,
        'featuredUmkm' => $mappedUmkm,
        'agendas' => $agendas ?? [],
        'routes' => [
            'home' => route('home'),
            'profile' => route('profile'),
            'newsIndex' => route('news.index'),
            'umkmIndex' => route('umkm.index'),
            'servicesGuides' => route('services.guides'),
            'servicesStoreRegister' => route('services.store-register'),
            'servicesFeedback' => route('services.feedback'),
            'demographics' => route('demographics'),
            'privacy' => route('privacy'),
            'login' => route('login'),
        ],
        'csrfToken' => csrf_token(),
    ];
@endphp
<div id="beranda-root" data-props='@json($initialProps)'>
    {{-- Fallback / Loading state --}}
    <div class="min-h-screen bg-[#F5EFE6] flex items-center justify-center p-8">
        <div class="flex flex-col items-center gap-3 text-[#3D1E0F]">
            <div class="w-10 h-10 border-4 border-[#BD6E37] border-t-transparent rounded-full animate-spin"></div>
            <p class="font-serif italic text-lg font-bold">Memuat PojokNgadiluwih...</p>
        </div>
    </div>
</div>
@endsection
