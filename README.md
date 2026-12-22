<p align="center">
  <img src="assets/banner.webp" alt="BearDeck: your PC, at your fingertips. An Android phone or tablet as a desk panel for your PC, homelab and AI agents" width="100%">
</p>

<p align="center">
  <a href="https://github.com/TheITBear/beardeck-releases/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/TheITBear/beardeck-releases?style=for-the-badge&label=release&color=F5A524&labelColor=0F1318"></a>
  <a href="https://github.com/TheITBear/beardeck-releases/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/TheITBear/beardeck-releases/total?style=for-the-badge&color=2DD4BF&labelColor=0F1318"></a>
  <img alt="Windows, Linux, Android" src="https://img.shields.io/badge/Windows%20%C2%B7%20Linux%20%C2%B7%20Android-1B2230?style=for-the-badge">
  <br>
  <img alt="Google services not needed" src="https://img.shields.io/badge/Google%20services-not%20needed-1B2230?style=for-the-badge&labelColor=0F1318">
  <a href="guide/SECURITY.md"><img alt="Signed releases" src="https://img.shields.io/badge/releases-signed-1B2230?style=for-the-badge&labelColor=0F1318"></a>
  <a href="https://buymeacoffee.com/fuscoraffaq"><img alt="Buy me a coffee" src="https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black"></a>
  <a href="PRIVACY.md"><img alt="No telemetry" src="https://img.shields.io/badge/telemetry-none-1B2230?style=for-the-badge&labelColor=0F1318"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-1B2230?style=for-the-badge&labelColor=0F1318"></a>
</p>

<p align="center">
  <a href="https://github.com/TheITBear/beardeck-releases/releases/latest"><b>⬇️ Download</b></a> ·
  <a href="guide/INSTALL.md"><b>Install in 5 minutes</b></a> ·
  <a href="https://theitbear.github.io/beardeck-releases/panel/"><b>Try the live demo</b></a> ·
  <a href="README.it.md">🇮🇹 Italiano</a>
</p>

---

**BearDeck** turns the Android phone or tablet in your drawer into a touch panel next to your keyboard: live system stats,
one-tap shortcuts, media and volume, your calendar, your Claude Code sessions, Home Assistant and anything your scripts
or n8n push to it. It talks **only to your own computer** over USB or your network, encrypted, with no account and no
cloud. It runs on any phone or tablet from Android 5.0, **including Huawei and other devices without Google services**; on a
tablet the pages get more room for widgets.

## A look at it

<table>
  <tr>
    <td width="50%"><img src="assets/screen-dashboard.webp" alt="Dashboard: clock, weather, CPU/GPU/RAM gauges, media player and shortcuts"></td>
    <td width="50%"><img src="assets/screen-ai-quotas.webp" alt="AI agents: Claude and Codex usage, phone battery, top processes, volume and live sessions"></td>
  </tr>
  <tr>
    <td align="center"><b>Dashboard</b>: clock, weather, gauges, music, shortcuts</td>
    <td align="center"><b>AI agents</b>: Claude Code limits and live sessions</td>
  </tr>
  <tr>
    <td><img src="assets/screen-ai-sessions.webp" alt="Coding agent sessions and GitHub review requests"></td>
    <td><img src="assets/screen-system.webp" alt="System: processor, graphics, memory, disks and network graphs"></td>
  </tr>
  <tr>
    <td align="center"><b>Dev</b>: agent sessions and GitHub pull requests</td>
    <td align="center"><b>System</b>: CPU, GPU, memory, disks, network</td>
  </tr>
  <tr>
    <td><img src="assets/screen-deck.webp" alt="Stream-deck style grid of big shortcut buttons"></td>
    <td><img src="assets/screen-home.webp" alt="Home page with clock, weather, music and system tiles"></td>
  </tr>
  <tr>
    <td align="center"><b>Deck</b>: big buttons for apps, keys and macros</td>
    <td align="center"><b>Home</b>: everything at a glance</td>
  </tr>
</table>

<p align="center"><i>Every page is yours to build: 173 widgets, 40 page templates, a drag-and-drop editor with live preview.</i></p>

## Why BearDeck

| | |
|---|---|
| 🖥️ **Your computer, live** | CPU, GPU, RAM, temperatures, disks, network, processes, battery of mice and headsets |
| 🎛️ **A stream deck you already own** | Shortcuts to apps, files, keys and macros; volume and audio devices; media; lock, sleep, screen off |
| 🤖 **AI agents in sight** | Claude Code and other coding agents: usage limits, live sessions, approve or deny their permission prompts from the phone; ask Claude, ChatGPT or Hermes, also by voice |
| 📅 **Your day** | Google, Outlook and iCloud calendars, world clocks, timers, notes, checklists |
| 🏠 **Home & homelab** | Home Assistant, MQTT, Docker, ping monitors, cameras, Wake-on-LAN; a situation room for Proxmox VE, Zabbix and Veeam |
| 🔌 **Anything else** | Feeds and webhooks: BearDeck fetches JSON from n8n or any HTTPS endpoint, buttons start n8n or Home Assistant workflows, and scripts, CI jobs and automations can push values to any widget |
| 🔐 **Private by design** | No account, no telemetry; secrets stay on the computer; updates are verified against a signed checksum file |
| 📱 **Gives old phones and tablets a job** | Android 5.0+, no Google services needed, works over USB or Wi-Fi/Tailscale |

## Get started

1. **[Install](guide/INSTALL.md)**: the agent on Windows or Linux, the app on the phone or tablet, pair them. About 5 minutes.
2. **[Connect your apps](guide/INTEGRATIONS.md)**: calendars, Claude Code, Home Assistant, webhooks, n8n.
3. **[User guide](guide/reference/GUIDE.md)**: every widget, pages, the layout editor, rules.

More: [Home Assistant](guide/reference/HOME-ASSISTANT.md) · [MQTT](guide/reference/MQTT.md) ·
[Control Deck](guide/reference/CONTROL-DECK.md) · [Appearance](guide/reference/APPEARANCE.md) ·
[Security](guide/SECURITY.md) · [Privacy](PRIVACY.md) · [Changelog](CHANGELOG.md)

## Downloads

Latest: **v0.29.0** → [all files](https://github.com/TheITBear/beardeck-releases/releases/latest)

| File | For |
|---|---|
| `BearDeck-<v>-win-x64-setup.exe` | **Windows 10/11** x64, installer (recommended) |
| `BearDeckAgent-<v>-win-x64.zip` | Windows, portable |
| `BearDeckAgent-<v>-linux-x64.zip` | **Linux** x64 |
| `BearDeck-<v>.apk` | **Android** 5.0+ |
| `SHA256SUMS-<v>.txt` + `.sig` | Checksums and their signature ([verify](guide/SECURITY.md#verify-a-download)) |

## License and credits

MIT, see [LICENSE](LICENSE). BearDeck is built on open-source software by Ersin KOÇ, released under the MIT license;
BearDeck's changes and additions are by Raffaele Fusco (The IT Bear). The licenses of everything BearDeck includes ship
with every download and are shown in the agent's settings page under **Licenses**.

## Support

Bug or idea? [Open an issue](https://github.com/TheITBear/beardeck-releases/issues/new/choose) (English or Italian).
Security problem? Please report it privately: [Security](guide/SECURITY.md#report-a-vulnerability).

BearDeck is free. If it is useful to you, you can [buy me a coffee ☕](https://buymeacoffee.com/fuscoraffaq): it keeps the updates coming.

<p align="center"><br><img src="logo.png" width="40" alt=""><br><sub>BearDeck · made by <b>The IT Bear</b> · built on open-source software by Ersin KOÇ · MIT licensed</sub></p>
