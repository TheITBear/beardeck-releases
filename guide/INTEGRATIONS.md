# Connect your apps

[← BearDeck](../README.md) · [🇮🇹 Italiano](INTEGRATIONS.it.md)

Everything is configured on the computer, in the settings page (double-click the tray icon, or
<http://beardeck.localhost:8765>). Secrets such as calendar links, tokens and keys stay on the computer: the phone only receives
what the widgets display.

- [Calendars](#calendars) (Google, Outlook, iCloud, Notion Calendar)
- [Claude Code](#claude-code) (usage limits, live sessions, permission prompts)
- [Home Assistant](#home-assistant)
- [Webhooks](#webhooks) (push anything onto the panel)
- [n8n](#n8n) (mail, Notion and hundreds of other apps)
- [Webhook buttons](#webhook-buttons) (n8n, Home Assistant, Make: a button that starts a workflow)
- [Situation room](#situation-room) (Proxmox VE, Zabbix, Veeam)
- [Ask AI by voice](#ask-ai-by-voice) (Claude, ChatGPT, Hermes)
- [Teams and Google Meet](#teams-and-google-meet) (microphone, camera, devices, Teams status)

---

## Calendars

BearDeck reads calendars through their private **iCal (ICS) link**, refreshes them every 10 minutes and shows the next
two weeks in the *Calendar* widget. Add each link in **Settings › Calendars**.

| Calendar | Where to find the link |
|---|---|
| **Google** | Google Calendar on the web › ⚙️ Settings › select the calendar › **Secret address in iCal format** |
| **Outlook / Microsoft 365** | Outlook on the web › Settings › Calendar › Shared calendars › **Publish a calendar** › copy the **ICS** link |
| **iCloud** | Calendar app › share the calendar › **Public Calendar** › copy the link (`webcal://` works) |
| **Notion Calendar** | Notion Calendar shows your Google/Outlook calendars: add those calendars' links as above |
| **Any CalDAV server** | Its ICS export link |

> The secret iCal link gives read access to the whole calendar to whoever has it. Treat it like a password; if it
> leaks, reset it from the same Google/Outlook page.

## Claude Code

### Usage limits (*AI quotas* widget)

The widget reads the sign-in of **Claude Code** (the command-line tool), not of the Claude desktop app or the website.

1. Install [Claude Code](https://docs.claude.com/en/docs/claude-code) on the same computer as the agent.
2. Run `claude`, type `/login` and sign in with your **Claude subscription** (Pro or Max). With an API key from the
   Console there are no subscription limits to show, so the widget stays empty.
3. Within a few minutes the widget shows the 5-hour and weekly limits.

BearDeck reads the token from `~/.claude/.credentials.json` (on Windows `C:\Users\<you>\.claude\.credentials.json`) and
sends it only to Anthropic's usage endpoint (`api.anthropic.com`). Signing out of Claude Code stops it.

### Live sessions

The *AI sessions* widget lists running Claude Code sessions with their state: working, waiting for you, idle. Nothing to
configure. Session titles appear only if you share them in Claude Code's own settings.

### Approve or deny from the phone

When Claude Code asks for permission (run a command, edit a file, use an MCP tool), the phone can show the request with
**Allow** and **Deny**:

1. **Settings › General › Claude Code permission prompts** › turn it on › **Install hook**.
   BearDeck adds a `PermissionRequest` hook to `~/.claude/settings.json`, keeping a backup next to it.
2. Optionally answer from the phone **only when you are away from the PC** (no keyboard or mouse for a minute).
3. If the phone is not connected or nobody answers in time, Claude Code simply asks in the terminal as usual.

**Remove hook** takes everything out again. On a work computer, check your company's policy before letting a phone
approve actions of a coding agent.

## Home Assistant

Show entities, run scenes and services, and see cameras from your Home Assistant instance: see
[Home Assistant](reference/HOME-ASSISTANT.md). For MQTT brokers see [MQTT](reference/MQTT.md).

## Webhooks

Anything that can make an HTTP request can put values on the panel. Add a **Pushed value** widget with a key, then:

```sh
curl -X POST http://127.0.0.1:8765/api/push/build -H "Content-Type: application/json" \
     -d '{"value":"passed","sub":"main · 3m 12s"}'
curl -X POST http://127.0.0.1:8765/api/push/inbox -H "Content-Type: application/json" \
     -d '{"title":"Inbox","items":[{"label":"Invoice March","value":"Aruba PEC"},{"label":"Team lunch","value":"Gmail"}]}'
curl -X POST http://127.0.0.1:8765/api/notify -H "Content-Type: application/json" \
     -d '{"title":"Backup","text":"Nightly backup completed","level":"ok"}'
```

| Field | Meaning |
|---|---|
| `value`, `title`, `sub`, `unit`, `icon`, `color` | What the widget shows; plain text or a number works too |
| `level` | `ok` / `warn` / `error` colour; `passed`, `failed`, `running` are coloured automatically |
| `progress` | 0–1 or 0–100: a bar, or the ring in gauge style |
| `items` | A list (strings or `{label, value, level}`) for the *List* style |
| `ttl` | Seconds until the value disappears (also `?ttl=600`) |

From the computer itself no key is needed. **From another machine** (a server, n8n, Home Assistant): turn on Wi-Fi
(*Settings › General › Wi-Fi & Tailscale*) and call `https://<computer>:8766/api/push/<key>` with the **webhook key**
from the settings, as `Authorization: Bearer <key>`. That key opens only the webhook endpoints, never the phone API.
The certificate is the agent's own (self-signed): pin it or allow it in the sender. All endpoints are described in the
[user guide](reference/GUIDE.md#webhooks).

## n8n

[n8n](https://n8n.io) connects BearDeck to mail (Gmail, or IMAP such as iCloud or a PEC mailbox), Notion and hundreds
of other services: n8n reads your apps, BearDeck shows the result. There are two ways; **Feeds** is the one to start
with.

### Feeds: BearDeck fetches from n8n (recommended)

The agent asks an n8n webhook for a JSON object every minute and shows each of its properties as a pushed value. Only
**outgoing HTTPS** from the computer: n8n never has to reach it, so it works at home, at the office and on the road,
with no Wi-Fi port and no firewall rule.

**1. In n8n** build a workflow that answers with one JSON object, for example:

```json
{
  "mail":   { "title": "Inbox", "value": 3, "items": [ {"label": "Invoice March", "value": "PEC"}, {"label": "Team lunch", "value": "Gmail"} ] },
  "notion": { "title": "Today", "value": 4, "sub": "tasks due" }
}
```

- **Webhook** node: method `GET`, path `beardeck-feed`, *Authentication* › **Header Auth** with a new credential:
  name `X-BearDeck-Key`, value a long random secret (for example `openssl rand -hex 32`). *Respond* › *Using
  'Respond to Webhook' node*.
- Your nodes: Gmail *Get many* (query `is:unread in:inbox`), Notion *Get many database pages*, a Data table filled by an
  *Email Trigger (IMAP)* workflow for iCloud or PEC… then a **Code** node that builds the object above.
- **Respond to Webhook** node: *Respond with* JSON, the object.
- Activate the workflow and copy its **production URL**.

**2. On the computer** create `beardeck-feeds.json` next to the agent's settings:
`%APPDATA%\BearDeck\beardeck-feeds.json` (Windows) or `~/.config/BearDeck/beardeck-feeds.json` (Linux).

```json
{
  "feeds": [
    {
      "name": "n8n",
      "url": "https://n8n.example.com/webhook/beardeck-feed",
      "header": "X-BearDeck-Key",
      "key": "the same secret as in n8n",
      "intervalSeconds": 60,
      "prefix": "n8n."
    }
  ]
}
```

The agent notices changes to the file by itself (no restart). Several feeds are fine; give each its own `prefix`.

**3. On the phone** add a **Pushed value** widget per key, with the prefix: `n8n.mail` (style *List*), `n8n.notion`…
Every field of the [webhook table](#webhooks) works (`value`, `title`, `sub`, `items`, `level`, `progress`…).

**Check it:** <http://beardeck.localhost:8765/api/beardeck/feeds> shows each feed with the time of the last good answer, the last
error and how many values it delivered (never the secret).

| Rule | Why |
|---|---|
| `https` only (plain `http` just for `127.0.0.1`) | The secret and your data travel encrypted |
| Redirects are refused | The secret header never follows the request to another host |
| Answers up to 512 KB, every 30 s at most | A broken workflow cannot flood the agent or the phone |
| Values expire after 3 intervals (min 2 min) and vanish when the feed stops returning them | The panel never shows stale mail |
| The secret stays in the file on the computer | Protect the file like a password; it is never shown in the status or the log |

The same works with anything that returns JSON over HTTPS: Node-RED, a Home Assistant REST endpoint, your own script.

### Push: n8n sends to BearDeck

When n8n can reach the computer (same network, or both on Tailscale), it can also push values directly:

1. In BearDeck turn on Wi-Fi and copy the **webhook key** (see [Webhooks](#webhooks)).
2. In n8n create a **Header Auth** credential: name `Authorization`, value `Bearer <webhook key>`.
3. Add an **HTTP Request** node: `POST https://<computer>:8766/api/push/<key>` with that credential and a JSON body.
   The agent's certificate is self-signed: turn on *Ignore SSL issues* only for this node, only on a trusted network.

---

## Teams and Google Meet

Two page templates and the buttons ship with BearDeck; the Teams status needs the files in [templates](../templates/).

| You want | How | Works with |
|---|---|---|
| Mute / unmute | **Microphone** widget: mutes the microphone in Windows | Every app |
| Pick microphone and speakers | **Microphone selection** / **Output selection**, role *Communications* | Teams and Meet set to *Default device* |
| Mic, camera, share, raise hand, leave; Meet captions | Buttons that press the app's own hotkey in the meeting window | Teams, Google Meet (Windows) |
| Meeting timer | Starts when the microphone or camera is in use, stops a minute after the meeting | Every app |
| Mic / camera in use | **Meeting status** or **On air** | Every app |
| Teams status | Buttons → n8n → Microsoft Graph, current status back as a feed | Teams with a work or school account |

Google Meet has no status that other apps can set, so for Meet there is microphone and camera only.

### 1. The meeting page

The buttons come with BearDeck (shortcuts `teams-mic`, `teams-cam`, `teams-share`, `meet-mic`, `meet-cam` and the six
Teams status ones), so there is nothing to write by hand:

1. Settings page › **Pages** › **New page** › template **Teams & Meet** › **Save**.
2. Optional, after the setup in step 2 below: template **Teams status**.

If you deleted those shortcuts, they do not come back by themselves.

The meeting buttons are macros like this one:

```json
{ "id": "meet-mic", "label": "Meet mic", "cmd": "builtin:macro", "steps": ["window:Meet - ", "keys:ctrl+d", "back"] }
```

- `window:<text>` brings forward the window whose title contains the text. If there is none, the macro **stops before
  pressing anything**: Ctrl+D in another Chrome tab would add a bookmark. Chrome shows only the active tab's title, so
  keep the Meet tab in front in its window (or install Meet as an app).
- `back` returns to the window you were using.
- Hotkeys: Teams `Ctrl+Shift+M` mic, `Ctrl+Shift+O` camera, `Ctrl+Shift+E` share, `Ctrl+Shift+K` hand,
  `Ctrl+Shift+H` leave; Meet `Ctrl+D` mic, `Ctrl+E` camera, `C` captions, `Ctrl+Alt+H` hand, `Ctrl+W` leave (Meet has no
  leave hotkey: this closes its tab, or its window if Meet is installed as an app).
- Not possible with hotkeys: presenting and translated captions in Meet (Meet has no hotkey for them), and choosing the
  webcam (each app picks its own in its settings). Microphone and speakers: the two selection widgets on the page.
- If your Teams version names its meeting window differently, change the text after `window:` (it is
  `| Microsoft Teams` in the template).

On a managed work computer, policies may block one app from sending keys to another.

### 2. Teams status (optional, needs n8n)

Microsoft lets apps set the status only through **Microsoft Graph**, with a sign-in to your organisation. n8n does the
sign-in and keeps the token; the computer only knows a shared secret.

**a. App registration** (an administrator of the Microsoft 365 tenant, or you if your organisation lets users consent):
[Entra admin center](https://entra.microsoft.com) › *App registrations* › *New registration*

- Name `BearDeck Teams`, *Accounts in this organizational directory only*.
- *Redirect URI*: platform **Web**, `https://<your n8n>/rest/oauth2-credential/callback`.
- *API permissions* › Microsoft Graph › *Delegated*: `Presence.ReadWrite`, `User.Read`, `offline_access` ›
  **Grant admin consent**.
- *Certificates & secrets* › *New client secret*: copy the value. Note the *Application (client) ID* and the
  *Directory (tenant) ID*.

**b. n8n**

1. *Workflows* › *Import from file* › [n8n-teams-presence.json](../templates/n8n-teams-presence.json).
2. Credential **OAuth2 API** for the two *HTTP Request* nodes: grant type *Authorization Code*, authorization URL
   `https://login.microsoftonline.com/<tenant id>/oauth2/v2.0/authorize`, access token URL
   `https://login.microsoftonline.com/<tenant id>/oauth2/v2.0/token`, client ID and secret from step a, scope
   `offline_access User.Read Presence.ReadWrite`, authentication *Body*. **Connect** and sign in.
3. Credential **Header Auth** for the two *Webhook* nodes: name `X-BearDeck-Key`, value a long random secret
   (`openssl rand -hex 32`).
4. Activate the workflow.

**c. On the computer** merge [beardeck-feeds.teams.json](../templates/beardeck-feeds.teams.json) into
`beardeck-feeds.json` (see [Feeds](#feeds-beardeck-fetches-from-n8n-recommended)): put your n8n address and the secret
in the feed and in every action.

The *Teams status* page now shows the current status (pushed value `teams`) and six buttons: Available, Busy, Do not
disturb, Be right back, Away and **Automatic**, which hands the status back to Teams. A status you set lasts 8 hours.
Teams must be open on some device, otherwise Microsoft shows you as offline.

A button with `"cmd": "builtin:webhook"` and `"args": "<action name>"` POSTs that action's `body` to its `url`, with the
secret in the header. It works for any webhook, not only Teams: the actions live in `beardeck-feeds.json`, never in the
settings the phone can read.

---

## Webhook buttons

A button on the phone that POSTs a JSON body to a webhook: an n8n workflow, a Home Assistant webhook, Make, any https
address.

1. **n8n**: a *Webhook* node, method POST, *Authentication* › **Header Auth** named `X-BearDeck-Key` with a long secret
   (`openssl rand -hex 32`). Copy the production URL and activate the workflow.
2. **Settings › Shortcuts › Webhook actions**: a name (e.g. `office-lights`), the address, header, secret and, if needed,
   a JSON body (`{"room": "office"}`; empty = `{"action": "<name>"}`). **Test** sends it once and tells whether the webhook
   answered OK. **Save action**.
3. **＋** next to the action adds a button to the deck; press **Save** at the top.

The secret stays in `beardeck-feeds.json` on the computer and is never shown again; the phone knows only the action's
name. https only (http only to this computer), no redirects. After every button the [feeds](#feeds-beardeck-fetches-from-n8n-recommended)
are read again at once, so the result shows on the panel within seconds.

## Situation room

The **Situation room** widget (and page template) shows one server per tile:

| Server | What it shows | Account to create |
|---|---|---|
| **Proxmox VE** | nodes (CPU, RAM, online), running and stopped guests, the busiest ones, the fullest storage | Datacenter › Permissions › API Tokens: a token for a user with the **PVEAuditor** role (read-only). User = the token id `user@pam!beardeck`, secret = its value. Address `https://pve:8006` |
| **Zabbix 6.4+** | open problems by severity, with host and age | Users › API tokens. The web interface's address. To acknowledge a problem from the phone (long press, a widget option) the token's user needs write access to the host group |
| **Veeam B&R 12** | backup jobs with their last result, failed and warnings first | a user with the **Backup Viewer** role. Address `https://vbr:9419` (REST API) |

**Settings › Shortcuts › Situation room**: kind, name, address, user/token, secret, then **Test**. Proxmox and Veeam
usually have a self-signed certificate: Test shows its SHA-256 fingerprint; compare it with the server's own (Proxmox:
node › System › Certificates) and press **Trust this certificate**, then Test and Save. The secret is sent only after the
certificate check and never reaches the phone.

In the widget pick *Show*: the first server, the first Proxmox, Zabbix or Veeam, or a server by name.

## Ask AI by voice

The **Ask AI** widget has a microphone button: speak, the question appears in the field and is sent. With **Read spoken
questions' answers aloud** the phone reads the answer with its text-to-speech (for spoken questions only). Recognition
is the phone's own (the same as Dictation and Home Assistant voice): a phone without Google services may have none, and
then the mic does not show. *Language* picks the language (e.g. `en-US`); *Recognize on the phone only* uses Android
12+'s offline recognizer.
