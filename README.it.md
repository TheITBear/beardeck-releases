<p align="center">
  <img src="assets/banner.webp" alt="BearDeck: il tuo PC, a portata di dito. Un telefono o tablet Android come pannello da scrivania per PC, homelab e agent AI" width="100%">
</p>

<p align="center">
  <a href="https://github.com/TheITBear/beardeck-releases/releases/latest"><img alt="Ultima versione" src="https://img.shields.io/github/v/release/TheITBear/beardeck-releases?style=for-the-badge&label=versione&color=F5A524&labelColor=0F1318"></a>
  <a href="https://github.com/TheITBear/beardeck-releases/releases"><img alt="Download" src="https://img.shields.io/github/downloads/TheITBear/beardeck-releases/total?style=for-the-badge&label=download&color=2DD4BF&labelColor=0F1318"></a>
  <img alt="Windows, Linux, Android" src="https://img.shields.io/badge/Windows%20%C2%B7%20Linux%20%C2%B7%20Android-1B2230?style=for-the-badge">
  <br>
  <img alt="Servizi Google non necessari" src="https://img.shields.io/badge/servizi%20Google-non%20servono-1B2230?style=for-the-badge&labelColor=0F1318">
  <a href="guide/SECURITY.it.md"><img alt="Release firmate" src="https://img.shields.io/badge/release-firmate-1B2230?style=for-the-badge&labelColor=0F1318"></a>
  <a href="PRIVACY.md"><img alt="Nessuna telemetria" src="https://img.shields.io/badge/telemetria-nessuna-1B2230?style=for-the-badge&labelColor=0F1318"></a>
  <a href="LICENSE"><img alt="Licenza MIT" src="https://img.shields.io/badge/licenza-MIT-1B2230?style=for-the-badge&labelColor=0F1318"></a>
  <a href="https://buymeacoffee.com/fuscoraffaq"><img alt="Offrimi un caffè" src="https://img.shields.io/badge/Offrimi%20un%20caff%C3%A8-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black"></a>
</p>

<p align="center">
  <a href="https://github.com/TheITBear/beardeck-releases/releases/latest"><b>⬇️ Scarica</b></a> ·
  <a href="guide/INSTALL.it.md"><b>Installa in 5 minuti</b></a> ·
  <a href="https://theitbear.github.io/beardeck-releases/panel/"><b>Prova la demo</b></a> ·
  <a href="README.md">🇬🇧 English</a>
</p>

---

**BearDeck** trasforma il telefono o il tablet Android dimenticato nel cassetto in un pannello touch accanto alla tastiera:
statistiche del sistema in diretta, scorciatoie con un tocco, musica e volume, il calendario, le sessioni di Claude
Code, Home Assistant e qualsiasi dato inviato dai tuoi script o da n8n. Parla **solo con il tuo computer**, via USB o
sulla tua rete, cifrato, senza account e senza cloud. Funziona su qualsiasi telefono o tablet da Android 5.0 in su, **anche
Huawei e altri dispositivi senza servizi Google**; sul tablet le pagine hanno più spazio per i widget.

## Come si presenta

<table>
  <tr>
    <td width="50%"><img src="assets/screen-dashboard.webp" alt="Dashboard: orologio, meteo, indicatori CPU/GPU/RAM, musica e scorciatoie"></td>
    <td width="50%"><img src="assets/screen-ai-quotas.webp" alt="Agent AI: utilizzo di Claude e Codex, batteria del telefono, processi, volume e sessioni attive"></td>
  </tr>
  <tr>
    <td align="center"><b>Dashboard</b>: orologio, meteo, indicatori, musica, scorciatoie</td>
    <td align="center"><b>Agent AI</b>: limiti di Claude Code e sessioni attive</td>
  </tr>
  <tr>
    <td><img src="assets/screen-ai-sessions.webp" alt="Sessioni degli agent di sviluppo e pull request GitHub"></td>
    <td><img src="assets/screen-system.webp" alt="Sistema: processore, grafica, memoria, dischi e grafici di rete"></td>
  </tr>
  <tr>
    <td align="center"><b>Sviluppo</b>: sessioni degli agent e pull request GitHub</td>
    <td align="center"><b>Sistema</b>: CPU, GPU, memoria, dischi, rete</td>
  </tr>
  <tr>
    <td><img src="assets/screen-deck.webp" alt="Griglia di grandi pulsanti in stile stream deck"></td>
    <td><img src="assets/screen-home.webp" alt="Pagina home con orologio, meteo, musica e riquadri di sistema"></td>
  </tr>
  <tr>
    <td align="center"><b>Deck</b>: grandi pulsanti per app, tasti e macro</td>
    <td align="center"><b>Home</b>: tutto a colpo d'occhio</td>
  </tr>
</table>

<p align="center"><i>Ogni pagina la costruisci tu: 173 widget, 40 modelli di pagina, un editor drag-and-drop con anteprima dal vivo.</i></p>

## Perché BearDeck

| | |
|---|---|
| 🖥️ **Il computer, in diretta** | CPU, GPU, RAM, temperature, dischi, rete, processi, batteria di mouse e cuffie |
| 🎛️ **Uno stream deck che hai già** | Scorciatoie ad app, file, tasti e macro; volume e dispositivi audio; musica; blocco, sospensione, schermo spento |
| 🤖 **Gli agent AI sott'occhio** | Claude Code e altri agent di sviluppo: limiti di utilizzo, sessioni attive, approvi o neghi i loro permessi dal telefono; chiedi a Claude, ChatGPT o Hermes, anche a voce |
| 📅 **La tua giornata** | Calendari Google, Outlook e iCloud, fusi orari, timer, note, checklist |
| 🏠 **Casa e homelab** | Home Assistant, MQTT, Docker, monitor ping, telecamere, Wake-on-LAN; una situation room per Proxmox VE, Zabbix e Veeam |
| 🔌 **Tutto il resto** | Feed e webhook: BearDeck legge JSON da n8n o da qualsiasi endpoint HTTPS, i pulsanti avviano workflow n8n o Home Assistant, e script, job CI e automazioni inviano valori a qualsiasi widget |
| 🔐 **Privato per scelta** | Nessun account, nessuna telemetria; i segreti restano sul computer; gli aggiornamenti sono verificati con checksum firmati |
| 📱 **Un lavoro per i vecchi telefoni e tablet** | Android 5.0+, senza servizi Google, via USB o Wi-Fi/Tailscale |

## Per iniziare

1. **[Installa](guide/INSTALL.it.md)**: l'agent su Windows o Linux, l'app sul telefono o sul tablet, abbinali. Circa 5 minuti.
2. **[Collega le tue app](guide/INTEGRATIONS.it.md)**: calendari, Claude Code, Home Assistant, webhook, n8n.
3. **[Guida utente](guide/reference/GUIDE.md)** (in inglese): tutti i widget, le pagine, l'editor, le regole.

Altro (in inglese): [Home Assistant](guide/reference/HOME-ASSISTANT.md) · [MQTT](guide/reference/MQTT.md) ·
[Control Deck](guide/reference/CONTROL-DECK.md) · [Aspetto](guide/reference/APPEARANCE.md) ·
[Privacy](PRIVACY.md) · [Novità](CHANGELOG.md) — in italiano: [Sicurezza](guide/SECURITY.it.md)

## Download

Ultima versione: **v0.31.0** → [tutti i file](https://github.com/TheITBear/beardeck-releases/releases/latest)

| File | Per |
|---|---|
| `BearDeck-<v>-win-x64-setup.exe` | **Windows 10/11** x64, installer (consigliato) |
| `BearDeckAgent-<v>-win-x64.zip` | Windows, portabile |
| `BearDeckAgent-<v>-linux-x64.zip` | **Linux** x64 |
| `BearDeck-<v>.apk` | **Android** 5.0+ |
| `SHA256SUMS-<v>.txt` + `.sig` | Checksum e relativa firma ([verifica](guide/SECURITY.it.md#verificare-un-download)) |

## Licenza e riconoscimenti

MIT, vedi [LICENSE](LICENSE). BearDeck è basato su software open source di Ersin KOÇ, rilasciato con licenza MIT;
modifiche e aggiunte di BearDeck sono di Raffaele Fusco (The IT Bear). Le licenze di tutto ciò che BearDeck include sono
in ogni download e si leggono nella pagina impostazioni dell'agent, alla voce **Licenses**.

## Supporto

Un bug o un'idea? [Apri una issue](https://github.com/TheITBear/beardeck-releases/issues/new/choose) (anche in italiano).
Un problema di sicurezza? Segnalalo in privato: [Sicurezza](guide/SECURITY.it.md#segnalare-una-vulnerabilità).

BearDeck è gratis. Se ti è utile, puoi [offrirmi un caffè ☕](https://buymeacoffee.com/fuscoraffaq): aiuta a far arrivare gli aggiornamenti.

<p align="center"><br><img src="logo.png" width="40" alt=""><br><sub>BearDeck · creato da <b>The IT Bear</b> · basato su software open source di Ersin KOÇ · licenza MIT</sub></p>
