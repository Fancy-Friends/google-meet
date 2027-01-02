# Google Meet

[![Fancified](art/fancified.svg)](https://particle.academy)

Google Meet as **four imported, versioned packages**, one per runtime: PHP (plain,
with a Laravel facade when Laravel is there), Node, Python, and a `ui` package for
[fancy-flow][flow]. Each works standalone, in any project; fancy-flow is optional.
Not vendored source: a copy cannot be upgraded, and third-party APIs change.

[flow]: https://github.com/Particle-Academy/fancy-flow

| Runtime | Package | Install |
|---|---|---|
| PHP 8.4+, any project (Laravel facade included) | `particle-academy/google-meet-php` | `composer require particle-academy/google-meet-php` |
| Node | `@particle-academy/google-meet-js` | `npm install @particle-academy/google-meet-js` |
| Python 3.11+ | `fancy-google-meet` | `pip install fancy-google-meet` |
| fancy-flow authoring surface | `@particle-academy/google-meet-ui` | `npm install @particle-academy/google-meet-ui` |

The `ui` package is the fancy-flow editor surface and is React on every host — a
PHP or Python project using fancy-flow installs it *and* its own runtime package,
and never the `js` one. Without fancy-flow you do not need it.

## Use it

Each package stands on its own. None of them needs a framework, and [fancy-flow][flow]
is optional: it is what the `ui` package plugs into, not something the runtime
packages depend on. Every example below runs in `fake` mode, so it works on a fresh
install before you have an account; drop the mode (or set it to `live`) and pass
credentials to reach Google Meet.

### PHP — any project

```php
use ParticleAcademy\GoogleMeet\GoogleMeetClient;

$client = new GoogleMeetClient(mode: 'fake');

$result = $client->conferenceRecordGet([
    'conferenceRecordId' => 'your-conference-record-id',
]);

$result->data; // the payload
```

One method per operation, or `$client->call('conference_record_get', [...])` by name. A real
call takes `new GoogleMeetClient(mode: 'live', credentials: [...])`. Composer installs no
Laravel package for this.

### PHP — with Laravel

The service provider and the facade are discovered automatically; nothing else changes.

```php
use ParticleAcademy\GoogleMeet\Laravel\GoogleMeet;

$result = GoogleMeet::conferenceRecordGet([
    'conferenceRecordId' => 'your-conference-record-id',
]);
```

Credentials and the mode are read from `config('connectors.google-meet')`, filled from the
environment (`GOOGLE_MEET_MODE` and the credential variables);
`php artisan vendor:publish --tag=google-meet-config` copies the file to
`config/connectors/google-meet.php`. In a test, `GoogleMeet::fake()`
answers every call from the faker and records it for `assertSent`.

### Node

```ts
import { googleMeetConferenceRecordGet } from "@particle-academy/google-meet-js";

const result = await googleMeetConferenceRecordGet({ config: {
  "conferenceRecordId": "your-conference-record-id"
}, mode: "fake" });
```

### Python

```python
from fancy_google_meet import conference_record_get

result = conference_record_get({
    "conferenceRecordId": "your-conference-record-id",
}, mode="fake")
```

## What it costs you

One dependency: `@particle-academy/fancy-connector-core` (or
`particle-academy/fancy-connector-core` on Composer), which the `js` and `php`
packages pull in themselves. The Python package has **zero** runtime
dependencies.

**No Google Meet SDK.** Plain HTTP, deliberately: a vendor SDK is third-party code
subject to the kit's full approval bar, and one per provider is hundreds of
dependencies nobody is tracking.

## Setting it up

Everything below is generated from `provider/manifest.json`, so it cannot disagree with what the packages do.

### On Google Meet's side

1. **Create (or reuse) the Google Cloud project for **your app's name**** — Every Google connector shares ONE consent grant (oauth.grant "google"), so use one project and one OAuth client for all of them: one consent and one refresh token per person. ([developers.google.com](https://developers.google.com/workspace/guides/create-project))
2. **Enable the Google Meet REST API** — Console: APIs & Services, Library; open the Google Meet REST API and click Enable. ([developers.google.com](https://developers.google.com/workspace/guides/enable-apis))
3. **Configure the consent screen** — Console: Google Auth platform, Branding (app name **your app's name**, support email, contact email), then Audience: Internal for people inside your Google Workspace organisation only, or External (while it is in testing, add each tester under Test users). Then Data Access, Add or Remove Scopes, and add `https://www.googleapis.com/auth/meetings.space.created`, `https://www.googleapis.com/auth/meetings.space.readonly` beside the scopes of any other Google connector you use. You cannot remove the consent screen once it is configured. ([developers.google.com](https://developers.google.com/workspace/guides/configure-oauth-consent))
4. **Create a Web application OAuth client** — Console: Google Auth platform, Clients, Create Client; type Web application. Under Authorized redirect URIs click Add URI and paste **your host's OAuth redirect URL**, then Create. Copy the client ID and client secret when the client is created. ([developers.google.com](https://developers.google.com/workspace/guides/create-credentials))
5. **Connect an account and check it works** — Connect one Google account through **your app's name**'s OAuth flow, then run the check below. ([developers.google.com](https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords/list))

Every step in full — who does it, what to paste, which credentials it yields, and how you know it worked — is in [SETUP.md](SETUP.md).

### Credentials

A Google Meet connection holds 4 values.

**Two kinds of value, and mixing them up matters.** A `provider` credential is ONE value for the whole installation — an OAuth app's client secret serves every connected account. An `account` credential is one per connected account. A host that stores the second where it stores the first lets one account's credentials reach another's.

| Field | Scope | Secret | Where it comes from |
|---|---|---|---|
| **OAuth client ID** | per installation | not secret | From the Google Cloud project you registered. One value for the whole installation -- the same app serves every connected Google account. |
| **OAuth client secret** | per installation | **secret** | From the same Google Cloud project. Used to exchange the code and to refresh; never sent with an API request. |
| **Access token** | per connected account | **secret** | Obtained by the host's OAuth exchange, PER CONNECTED GOOGLE ACCOUNT. Expires after one hour -- a host that does not refresh will work for a while and then fail with no warning. |
| **Refresh token** *(optional)* | per connected account | **secret** | Also per account. Reusable -- Google does not rotate it on refresh. |

### Authorising

Google Meet uses OAuth2 (authorization_code). The package DECLARES the exchange; the HOST performs it — a consent screen needs a browser, a redirect URI and somewhere to persist the result, and all three belong to the host.

- **Authorize URL** — https://accounts.google.com/o/oauth2/v2/auth
- **Token URL** — https://oauth2.googleapis.com/token
- **Scopes** — `https://www.googleapis.com/auth/meetings.space.created`, `https://www.googleapis.com/auth/meetings.space.readonly`
- **Access token lifetime** — 3600 seconds (1 hours). A host that never refreshes works all afternoon and is broken by morning.

**One consent grant, shared** (`grant: "google"`). Every connector declaring the same grant can run on ONE OAuth client, with one consent and one refresh token per person.

- **Authorize with** `access_type=offline`, `include_granted_scopes=true`. Ask for a feature's scopes when it is first used; the new token covers every scope granted before. A refresh token comes back only on the FIRST exchange, so keep the stored one when an exchange returns none.
- **Revoke** — POST https://oauth2.googleapis.com/revoke with `token`. **It removes the WHOLE grant**: every connector sharing it, not only this one. A per-feature disconnect stops using that feature's scopes locally; only a full disconnect revokes.
- **Identify the account by `sub`**: request `openid`, then verify the token response's id_token (issuer `https://accounts.google.com` or `accounts.google.com`, keys at https://www.googleapis.com/oauth2/v3/certs, audience = `clientId`). Never key a connection by email.
- **No restricted scopes** in this connector.

The refresh tokens do **not** rotate: the same one is reusable, so a refresh may safely be retried and may run concurrently. Stated rather than assumed, because the opposite — a provider that spends the token and revokes the grant on a replay — looks identical until it happens.

### The estate

**Nobody has checked whether Google Meet has a test estate.** Treat every call as real.

> Google Meet has no test estate distinct from a real account, as far as this review found (2026-09-16) -- but it is UNVERIFIED, not confirmed. space_create makes a real, joinable meeting space. Use fake mode while building.

## What it can do

### Actions

#### `conference_record_get` — Get conference record

Read one Meet conference: when it started and ended, and its space.

`GET /conferenceRecords/{conferenceRecordId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name). |

#### `conference_record_list` — List conference records

List past conferences, optionally filtered to one space.

`GET /conferenceRecords` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `filter` | no | Google's filter grammar, e.g. space.name = "spaces/abc123" to see one space's history, or space.meeting_code = "abc-defg-hij". Leave blank for every conference the account can see. |
| `pageSize` | no | Records per page. Leave blank for Google's default. |
| `pageToken` | no | From a previous call's data.nextPageToken. |

#### `participant_get` — Get participant

Read one participant of a Meet conference.

`GET /conferenceRecords/{conferenceRecordId}/participants/{participantId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name). |
| `participantId` | yes | The id after the last slash of a participants/{id} name from participant_list. |

#### `participant_list` — List participants

List who attended a conference.

`GET /conferenceRecords/{conferenceRecordId}/participants` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id from conference_record_list's data.conferenceRecords[].name (conferenceRecords/{id} -- give the id after the slash) or from space_get's data.activeConference.conferenceRecord. |
| `pageToken` | no | From a previous call's data.nextPageToken. |

#### `participant_session_list` — List participant sessions

List each time one participant joined and left a Meet conference.

`GET /conferenceRecords/{conferenceRecordId}/participants/{participantId}/participantSessions` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name). |
| `participantId` | yes | The id after the last slash of a participants/{id} name from participant_list. |
| `filter` | no | Google's filter on start_time and end_time. `end_time IS NULL` is the sessions still open. |
| `pageSize` | no | How many sessions per page (Google's default 100, at most 250). |
| `pageToken` | no | nextPageToken from the previous page. Empty for the first. |

#### `recording_get` — Get recording

Read one recording of a Meet conference, and where its file is.

`GET /conferenceRecords/{conferenceRecordId}/recordings/{recordingId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name). |
| `recordingId` | yes | The id after the last slash of a recordings/{id} name from recording_list. |

#### `recording_list` — List recordings

List a Meet conference's recordings.

`GET /conferenceRecords/{conferenceRecordId}/recordings` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name). |
| `pageSize` | no | How many recordings per page (Google's default 10, at most 100). |
| `pageToken` | no | nextPageToken from the previous page. Empty for the first. |

#### `smart_note_get` — Get smart note

Read one smart note of a Meet conference, and where its file is.

`GET /conferenceRecords/{conferenceRecordId}/smartNotes/{smartNoteId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name). |
| `smartNoteId` | yes | The id after the last slash of a smartNotes/{id} name from smart_note_list. |

#### `smart_note_list` — List smart notes

List a Meet conference's smart notes.

`GET /conferenceRecords/{conferenceRecordId}/smartNotes` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name). |
| `pageSize` | no | How many smart notes per page (Google's default 10, at most 100). |
| `pageToken` | no | nextPageToken from the previous page. Empty for the first. |

#### `space_create` — Create meeting space

Create a new Google Meet space and get its join link.

`POST /spaces` · **unsafe to replay** — a retried durable run does it TWICE

| Input | Required | What it is |
|---|---|---|
| `accessType` | no | OPEN: anyone with the link, no knock. TRUSTED: anyone in your organization, no knock; others knock. RESTRICTED: only people and groups explicitly invited. Leave blank for Google's account default. |
| `entryPointAccess` | no | ALL: any Meet client (web, mobile, phone dial-in, the calling API). CREATOR_APP_ONLY: only the app that created the space, and only through the Meet REST API and SIP — no phone dial-in and no other Meet client. Leave blank for Google's default (ALL). |

#### `space_end_conference` — End conference

End the conference running in a Meet space this app created, for everyone.

`POST /spaces/{spaceId}:endActiveConference` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `spaceId` | yes | The id after spaces/ in the space's name. |

#### `space_get` — Get meeting space

Read a Meet space's current state, including whether a conference is active right now.

`GET /spaces/{spaceId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `spaceId` | yes | The id from space_create's data.name (spaces/{id} -- give the id after the slash), or the meeting code shown in Meet's own UI. NOT independently spot-checked that the meeting-code form resolves through this exact endpoint; verify with a live call before relying on it. |

#### `space_update` — Update meeting space

Change a Meet space's access, moderation, or automatic recording, transcription and smart notes.

`PATCH /spaces/{spaceId}` · idempotent — safe to replay

| Input | Required | What it is |
|---|---|---|
| `spaceId` | yes | The id after spaces/ in a space's name, or its meeting code (abc-mnop-xyz). |
| `space` | yes | The fields to change, as a Space -- e.g. {"config": {"artifactConfig": {"transcriptionConfig": {"autoTranscriptionGeneration": "ON"}}}}. config.accessType is OPEN, TRUSTED or RESTRICTED; config.moderation ON or OFF; each artifactConfig switch ON or OFF. |

#### `transcript_entry_list` — List transcript entries

Read a finished conference's transcript, one utterance per entry.

`GET /conferenceRecords/{conferenceRecordId}/transcripts/{transcriptId}/entries` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id from conference_record_list's data.conferenceRecords[].name (give the id after conferenceRecords/). |
| `transcriptId` | yes | The id from transcript_list's data.transcripts[].name (give the id after transcripts/). |
| `pageToken` | no | From a previous call's data.nextPageToken. |

#### `transcript_get` — Get transcript

Read one transcript of a Meet conference, and where its Google Doc is.

`GET /conferenceRecords/{conferenceRecordId}/transcripts/{transcriptId}` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name). |
| `transcriptId` | yes | The id after the last slash of a transcripts/{id} name from transcript_list. |

#### `transcript_list` — List transcripts

List a finished conference's transcripts, when transcription was on.

`GET /conferenceRecords/{conferenceRecordId}/transcripts` · reads only — safe to replay

| Input | Required | What it is |
|---|---|---|
| `conferenceRecordId` | yes | The id from conference_record_list's data.conferenceRecords[].name (conferenceRecords/{id} -- give the id after the slash). |

## Run it before you have credentials

Every operation ships a **faker**, whether or not Google Meet has a sandbox. Set a
node's mode to `fake` and it returns the shape Google Meet actually publishes — the
same field names, deterministically — so you can wire the downstream nodes before
touching an account, a key, or a network.

## This repository is generated

`provider/` is the source. Everything under `packages/` is emitted from it and
**must not be hand-edited** — CI regenerates and diffs on every push, and the
next protocol sync destroys anything it finds. See [`AGENTS.md`](AGENTS.md).

## Two namespaces, which do not match on purpose

The repo is `github.com/Fancy-Friends/google-meet`; the packages publish under
`particle-academy`. Nothing derives one from the other — the names come from
weaver's `friends.json` and nowhere else.

## Licence

MIT.
