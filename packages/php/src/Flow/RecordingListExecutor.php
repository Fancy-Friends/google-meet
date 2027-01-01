<?php

declare(strict_types=1);

namespace ParticleAcademy\GoogleMeet\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\GoogleMeet\Actions\RecordingList;
use ParticleAcademy\GoogleMeet\GoogleMeet;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/recording-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/recording-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */
/**
 * List recordings, run on a fancy-flow-php host.
 *
 * The PHP twin of `googleMeetRecordingListExecutor` in
 * @particle-academy/google-meet-js: the same request, built from the node's
 * config by the same `Actions\RecordingList` a host would call directly, and
 * the same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Google Meet. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/google_meet_recording_list',
    aliases: [
        'google_meet_recording_list',
    ],
    category: 'io',
    label: 'List recordings',
    description: 'List a Meet conference\'s recordings.',
    icon: '📼',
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
            'path' => 'data.recordings',
            'type' => 'array',
            'description' => 'The recordings, oldest first.',
        ],
        [
            'path' => 'data.recordings[].name',
            'type' => 'string',
            'description' => 'conferenceRecords/{id}/recordings/{id}.',
        ],
        [
            'path' => 'data.recordings[].state',
            'type' => 'string',
            'description' => 'STARTED while it is being made, ENDED when the meeting is over but the file is not ready, FILE_GENERATED when it is.',
        ],
        [
            'path' => 'data.recordings[].startTime',
            'type' => 'string',
            'description' => 'RFC 3339.',
        ],
        [
            'path' => 'data.recordings[].endTime',
            'type' => 'string',
            'description' => 'RFC 3339.',
        ],
        [
            'path' => 'data.recordings[].driveDestination.file',
            'type' => 'string',
            'description' => 'The Drive file id of the MP4. Downloading it needs Drive\'s restricted scope, which this connector does not ask for.',
        ],
        [
            'path' => 'data.recordings[].driveDestination.exportUri',
            'type' => 'string',
            'description' => 'A link a person can open in Drive.',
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
final class RecordingListExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            GoogleMeet::descriptor(),
            RecordingList::OPERATION,
            $config,
            [
                'method' => RecordingList::METHOD,
                'path' => RecordingList::path($config),
                'query' => RecordingList::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'google_meet recording_list'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
