# Connect your apps

[← BearDeck](../README.md) · [🇮🇹 Italiano](INTEGRATIONS.it.md)

Everything is configured on the computer, in the settings page (double-click the tray icon, or
<http://127.0.0.1:8765>). Secrets such as calendar links, tokens and keys stay on the computer: the phone only receives
what the widgets display.

- [Calendars](#calendars) (Google, Outlook, iCloud, Notion Calendar)
- [Claude Code](#claude-code) (usage limits, live sessions, permission prompts)
- [Home Assistant](#home-assistant)
- [Webhooks](#webhooks) (push anything onto the panel)
- [n8n](#n8n) (mail, Notion and hundreds of other apps)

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

**Check it:** <http://127.0.0.1:8765/api/beardeck/feeds> shows each feed with the time of the last good answer, the last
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
