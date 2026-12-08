<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\FirebaseService;
use Carbon\Carbon;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

class AiKnowledgeController extends Controller
{
    /**
     * Display AI knowledge base document management.
     */
    public function index(FirebaseService $firebase): View
    {
        $documents = $firebase->getKnowledgeDocuments();

        return view('admin.ai-knowledge', [
            'documents' => $documents,
        ]);
    }

    /**
     * Store new knowledge item or document.
     */
    public function store(Request $request, FirebaseService $firebase): RedirectResponse
    {
        $validated = $request->validate([
            'topic' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:100'],
            'content' => ['required', 'string', 'min:5'],
            'event_date' => ['nullable', 'date_format:Y-m-d'],
            'event_time' => ['nullable', 'string', 'max:100'],
            'event_location' => ['nullable', 'string', 'max:180'],
        ]);

        $firebase->createKnowledgeDocument($validated);

        $this->triggerAiReindex($firebase);

        $message = ! empty($validated['event_date'])
            ? 'Dokumen pengetahuan & agenda tanggal '.$validated['event_date'].' berhasil disimpan, disinkronkan ke AI, dan tampil di kalender Beranda.'
            : 'Dokumen pengetahuan baru berhasil disimpan ke Firestore dan disinkronkan ke AI.';

        return redirect()->route('admin.ai-knowledge.index')
            ->with('success', $message);
    }

    /**
     * Delete a knowledge item.
     */
    public function destroy(string $id, FirebaseService $firebase): RedirectResponse
    {
        $firebase->deleteKnowledgeDocument($id);

        $this->triggerAiReindex($firebase);

        return redirect()->route('admin.ai-knowledge.index')
            ->with('success', 'Dokumen pengetahuan berhasil dihapus dari Firestore.');
    }

    /**
     * Trigger background re-indexing of Python ChromaDB vector store.
     */
    protected function triggerAiReindex(FirebaseService $firebase): void
    {
        $pythonServiceUrl = (string) config('services.ai_service.url', 'http://127.0.0.1:8100/api/chat');
        $reindexUrl = str_replace('/api/chat', '/api/reindex', $pythonServiceUrl);

        try {
            $docs = $firebase->getKnowledgeDocuments()->map(function ($doc): array {
                $content = (string) $doc->content;

                if (! empty($doc->event_date)) {
                    $formattedDate = Carbon::parse($doc->event_date)->locale('id')->translatedFormat('d F Y');
                    $metaParts = ["Tanggal Agenda: {$formattedDate} ({$doc->event_date})"];

                    if (! empty($doc->event_time)) {
                        $metaParts[] = "Waktu: {$doc->event_time}";
                    }

                    if (! empty($doc->event_location)) {
                        $metaParts[] = "Lokasi: {$doc->event_location}";
                    }

                    $content = '['.implode(' | ', $metaParts)."]\n".$content;
                }

                return [
                    'id' => $doc->id,
                    'topic' => $doc->topic,
                    'category' => $doc->category,
                    'content' => $content,
                ];
            })->values()->all();

            Http::timeout(5)->post($reindexUrl, [
                'documents' => $docs,
            ]);
        } catch (Throwable $e) {
            Log::info('Trigger AI reindex postponed: '.$e->getMessage());
        }
    }
}
