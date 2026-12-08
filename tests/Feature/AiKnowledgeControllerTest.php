<?php

namespace Tests\Feature;

use App\Models\User;
use App\Services\FirebaseService;
use Carbon\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Http;
use Mockery;
use Tests\TestCase;

class AiKnowledgeControllerTest extends TestCase
{
    public function test_admin_can_store_knowledge_without_optional_agenda_date(): void
    {
        Http::fake();

        $firebase = Mockery::mock(FirebaseService::class);
        $firebase->shouldReceive('createKnowledgeDocument')
            ->once()
            ->with([
                'topic' => 'SOP Surat Domisili 2026',
                'category' => 'Administrasi & Surat',
                'content' => 'Warga membawa KTP dan KK asli ke Balai Desa.',
            ])
            ->andReturn((object) [
                'id' => 'doc-1',
                'topic' => 'SOP Surat Domisili 2026',
                'category' => 'Administrasi & Surat',
                'content' => 'Warga membawa KTP dan KK asli ke Balai Desa.',
                'event_date' => null,
                'event_time' => null,
                'event_location' => null,
                'created_at' => Carbon::now(),
            ]);
        $firebase->shouldReceive('getKnowledgeDocuments')
            ->once()
            ->andReturn(new Collection([
                (object) [
                    'id' => 'doc-1',
                    'topic' => 'SOP Surat Domisili 2026',
                    'category' => 'Administrasi & Surat',
                    'content' => 'Warga membawa KTP dan KK asli ke Balai Desa.',
                    'event_date' => null,
                    'event_time' => null,
                    'event_location' => null,
                ],
            ]));
        $this->app->instance(FirebaseService::class, $firebase);

        $this->actingAs(User::factory()->make())
            ->post(route('admin.ai-knowledge.store'), [
                'topic' => 'SOP Surat Domisili 2026',
                'category' => 'Administrasi & Surat',
                'content' => 'Warga membawa KTP dan KK asli ke Balai Desa.',
            ])
            ->assertRedirectToRoute('admin.ai-knowledge.index')
            ->assertSessionHas('success');
    }

    public function test_admin_can_store_knowledge_with_agenda_date_and_reindex_ai(): void
    {
        Http::fake();

        $firebase = Mockery::mock(FirebaseService::class);
        $firebase->shouldReceive('createKnowledgeDocument')
            ->once()
            ->with([
                'topic' => 'Rapat Koordinasi Karang Taruna',
                'category' => 'Agenda & Kegiatan',
                'content' => 'Membahas persiapan kegiatan akhir tahun bersama pemuda desa.',
                'event_date' => '2026-12-09',
                'event_time' => '19.00 - 21.00 WIB',
                'event_location' => 'Pendopo Balai Desa Ngadiluwih',
            ])
            ->andReturn((object) [
                'id' => 'doc-2',
                'topic' => 'Rapat Koordinasi Karang Taruna',
                'category' => 'Agenda & Kegiatan',
                'content' => 'Membahas persiapan kegiatan akhir tahun bersama pemuda desa.',
                'event_date' => '2026-12-09',
                'event_time' => '19.00 - 21.00 WIB',
                'event_location' => 'Pendopo Balai Desa Ngadiluwih',
                'created_at' => Carbon::now(),
            ]);
        $firebase->shouldReceive('getKnowledgeDocuments')
            ->once()
            ->andReturn(new Collection([
                (object) [
                    'id' => 'doc-2',
                    'topic' => 'Rapat Koordinasi Karang Taruna',
                    'category' => 'Agenda & Kegiatan',
                    'content' => 'Membahas persiapan kegiatan akhir tahun bersama pemuda desa.',
                    'event_date' => '2026-12-09',
                    'event_time' => '19.00 - 21.00 WIB',
                    'event_location' => 'Pendopo Balai Desa Ngadiluwih',
                ],
            ]));
        $this->app->instance(FirebaseService::class, $firebase);

        $this->actingAs(User::factory()->make())
            ->post(route('admin.ai-knowledge.store'), [
                'topic' => 'Rapat Koordinasi Karang Taruna',
                'category' => 'Agenda & Kegiatan',
                'content' => 'Membahas persiapan kegiatan akhir tahun bersama pemuda desa.',
                'event_date' => '2026-12-09',
                'event_time' => '19.00 - 21.00 WIB',
                'event_location' => 'Pendopo Balai Desa Ngadiluwih',
            ])
            ->assertRedirectToRoute('admin.ai-knowledge.index')
            ->assertSessionHas('success');

        Http::assertSent(function ($request): bool {
            $documents = $request['documents'] ?? [];

            return count($documents) === 1
                && str_contains($documents[0]['content'], '2026-12-09')
                && str_contains($documents[0]['content'], '19.00 - 21.00 WIB')
                && str_contains($documents[0]['content'], 'Pendopo Balai Desa Ngadiluwih');
        });
    }

    public function test_home_page_includes_agendas_from_knowledge_base(): void
    {
        $firebase = Mockery::mock(FirebaseService::class);
        $firebase->shouldReceive('getHomeData')
            ->once()
            ->andReturn([
                'latestNews' => new Collection,
                'featuredUmkm' => new Collection,
                'agendas' => new Collection([
                    [
                        'id' => 'doc-2',
                        'date' => '2026-12-09',
                        'title' => 'Rapat Koordinasi Karang Taruna',
                        'category' => 'Agenda & Kegiatan',
                        'description' => 'Membahas persiapan kegiatan akhir tahun bersama pemuda desa.',
                        'time' => '19.00 - 21.00 WIB',
                        'location' => 'Pendopo Balai Desa Ngadiluwih',
                    ],
                ]),
            ]);
        $this->app->instance(FirebaseService::class, $firebase);

        $this->get(route('home'))
            ->assertOk()
            ->assertSee('Rapat Koordinasi Karang Taruna')
            ->assertSee('2026-12-09');
    }
}
