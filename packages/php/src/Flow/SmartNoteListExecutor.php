<?php

declare(strict_types=1);

namespace ParticleAcademy\GoogleMeet\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\GoogleMeet\Actions\SmartNoteList;
use ParticleAcademy\GoogleMeet\GoogleMeet;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/smart-note-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/smart-note-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */
/**
 * List smart notes, run on a fancy-flow-php host.
 *
 * The PHP twin of `googleMeetSmartNoteListExecutor` in
 * @particle-academy/google-meet-js: the same request, built from the node's
 * config by the same `Actions\SmartNoteList` a host would call directly, and
 * the same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Google Meet. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/google_meet_smart_note_list',
    aliases: [
        'google_meet_smart_note_list',
    ],
    category: 'io',
    label: 'List smart notes',
    description: 'List a Meet conference\'s smart notes.',
    icon: '🗒️',
    inputs: [
        [
            'id' => 'in',
        ],
    ],
    outputs: [
        [
            'id' => 'out',
        ],
    ],
    sideEffects: 'none',
    outputShape: [
        [
            'path' => 'data.smartNotes',
            'type' => 'array',
            'description' => 'The smart notes, oldest first.',
        ],
        [
            'path' => 'data.smartNotes[].name',
            'type' => 'string',
            'description' => 'conferenceRecords/{id}/smartNotes/{id}.',
        ],
        [
            'path' => 'data.smartNotes[].state',
            'type' => 'string',
            'description' => 'STARTED while it is being made, ENDED when the meeting is over but the file is not ready, FILE_GENERATED when it is.',
        ],
        [
            'path' => 'data.smartNotes[].startTime',
            'type' => 'string',
            'description' => 'RFC 3339.',
        ],
        [
            'path' => 'data.smartNotes[].endTime',
            'type' => 'string',
            'description' => 'RFC 3339.',
        ],
        [
            'path' => 'data.smartNotes[].docsDestination.document',
            'type' => 'string',
            'description' => 'The Google Docs id holding the notes; google-docs reads it.',
        ],
        [
            'path' => 'data.smartNotes[].docsDestination.exportUri',
            'type' => 'string',
            'description' => 'A link a person can open in Docs.',
        ],
        [
            'path' => 'data.nextPageToken',
            'type' => 'string',
            'description' => 'Present when there is another page.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class SmartNoteListExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            GoogleMeet::descriptor(),
            SmartNoteList::OPERATION,
            $config,
            [
                'method' => SmartNoteList::METHOD,
                'path' => SmartNoteList::path($config),
                'query' => SmartNoteList::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'google_meet smart_note_list'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
