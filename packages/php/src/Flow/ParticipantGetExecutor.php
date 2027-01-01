<?php

declare(strict_types=1);

namespace ParticleAcademy\GoogleMeet\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\GoogleMeet\Actions\ParticipantGet;
use ParticleAcademy\GoogleMeet\GoogleMeet;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/participant-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/participant-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */
/**
 * Get participant, run on a fancy-flow-php host.
 *
 * The PHP twin of `googleMeetParticipantGetExecutor` in
 * @particle-academy/google-meet-js: the same request, built from the node's
 * config by the same `Actions\ParticipantGet` a host would call directly, and
 * the same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Google Meet. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/google_meet_participant_get',
    aliases: [
        'google_meet_participant_get',
    ],
    category: 'io',
    label: 'Get participant',
    description: 'Read one participant of a Meet conference.',
    icon: '👤',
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
            'path' => 'data.name',
            'type' => 'string',
            'description' => 'conferenceRecords/{id}/participants/{id}.',
        ],
        [
            'path' => 'data.earliestStartTime',
            'type' => 'string',
            'description' => 'When they first joined.',
        ],
        [
            'path' => 'data.latestEndTime',
            'type' => 'string',
            'description' => 'When they last left. Absent while they are still in it.',
        ],
        [
            'path' => 'data.signedinUser.user',
            'type' => 'string',
            'description' => 'users/{id}, for a signed-in participant.',
        ],
        [
            'path' => 'data.signedinUser.displayName',
            'type' => 'string',
            'description' => 'Their name.',
        ],
        [
            'path' => 'data.anonymousUser.displayName',
            'type' => 'string',
            'description' => 'The name an anonymous participant typed.',
        ],
        [
            'path' => 'data.phoneUser.displayName',
            'type' => 'string',
            'description' => 'A partly redacted phone number, for a dial-in.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class ParticipantGetExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            GoogleMeet::descriptor(),
            ParticipantGet::OPERATION,
            $config,
            [
                'method' => ParticipantGet::METHOD,
                'path' => ParticipantGet::path($config),
                'query' => ParticipantGet::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'google_meet participant_get'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
