
<h1 align="center">BearDeck</h1>

<p align="center">
Turn an old Android phone into a desk panel for your PC, homelab and office.<br>
By <b>The IT Bear</b> · <a href="README.it.md">🇮🇹 Italiano</a>
</p>

---

BearDeck has two parts:

- **The agent**, a small program on your computer (Windows or Linux). It reads the system, runs your shortcuts and
  talks to your apps. Its settings page is at <http://127.0.0.1:8765>.
- **The app** on the phone. It shows the panel: pages of widgets you arrange yourself.

The phone talks only to your computer, over USB or your own network, encrypted and with a key made at pairing.
No cloud account, no telemetry. Any Android phone from 5.0 up works, **including phones without Google services**
(Huawei/HarmonyOS).

**Latest release: v0.10.1** → [Downloads](https://github.com/TheITBear/beardeck-releases/releases/latest)

## What it can show and do

| | |
|---|---|
| **Computer** | CPU, GPU, RAM, disks, network, temperatures, processes, battery of mice and headsets |
| **Control** | Shortcuts to apps, files, keys and macros; volume and audio devices; media player; lock, sleep, screen off |
| **Work** | Calendars (Google, Outlook, iCloud via iCal links), clock and timers, notes, checklists |
| **AI agents** | Claude Code and other coding agents: live sessions, usage limits, approve or deny their permission prompts from the phone |
| **Home & homelab** | Home Assistant entities and scenes, MQTT, Docker, ping monitors, cameras, Wake-on-LAN |
| **Anything else** | Webhooks: any script, CI job or automation (n8n, Home Assistant…) can push values to a widget |

## Get started

1. [**Install**](guide/INSTALL.md): agent on the computer, app on the phone, pairing. About 5 minutes.
2. [**Connect your apps**](guide/INTEGRATIONS.md): calendars, Claude Code, Home Assistant, webhooks and n8n.
3. [**User guide**](guide/reference/GUIDE.md): every widget, pages, layout editor, rules.

More: [Home Assistant](guide/reference/HOME-ASSISTANT.md) · [MQTT](guide/reference/MQTT.md) ·
[Control Deck](guide/reference/CONTROL-DECK.md) · [Appearance](guide/reference/APPEARANCE.md) ·
[Security](guide/SECURITY.md) · [Privacy](PRIVACY.md) · [Changelog](CHANGELOG.md)

## Downloads

| File | What it is |
|---|---|
| `BearDeck-<v>-win-x64-setup.exe` | Windows 10/11 x64 agent, installer (recommended) |
| `BearDeckAgent-<v>-win-x64.zip` | Windows agent, portable |
| `BearDeckAgent-<v>-linux-x64.zip` | Linux x64 agent |
| `BearDeck-<v>.apk` | Android app |
| `SHA256SUMS-<v>.txt` + `.sig` | Checksums and their signature, see [Security](guide/SECURITY.md) |

## Support

Found a bug or have an idea? Open an [issue](https://github.com/TheITBear/beardeck-releases/issues). Please include the BearDeck version, the OS of the
computer and the phone model, and the agent log (`%LOCALAPPDATA%\BearDeck\agent.log` on Windows, `~/.local/share/BearDeck/agent.log` on Linux).

## License

MIT, see [LICENSE](LICENSE).
