
<h1 align="center">BearDeck</h1>

<p align="center">
Trasforma un vecchio telefono Android in un pannello da scrivania per PC, homelab e ufficio.<br>
Di <b>The IT Bear</b> · <a href="README.md">🇬🇧 English</a>
</p>

---

BearDeck è fatto di due parti:

- **L'agent**: un piccolo programma sul computer (Windows o Linux). Legge il sistema, esegue le tue scorciatoie e
  parla con le tue app. La pagina delle impostazioni è <http://127.0.0.1:8765>.
- **L'app** sul telefono: mostra il pannello, pagine di widget che disponi tu.

Il telefono parla solo con il tuo computer, via USB o sulla tua rete, cifrato e con una chiave creata
all'abbinamento. Nessun account cloud, nessuna telemetria. Va bene qualsiasi Android dalla 5.0 in su, **anche senza
servizi Google** (Huawei/HarmonyOS).

**Ultima versione: v0.10.1** → [Download](https://github.com/TheITBear/beardeck-releases/releases/latest)

## Cosa mostra e cosa fa

| | |
|---|---|
| **Computer** | CPU, GPU, RAM, dischi, rete, temperature, processi, batteria di mouse e cuffie |
| **Controllo** | Scorciatoie ad app, file, tasti e macro; volume e dispositivi audio; player multimediale; blocco, sospensione, schermo spento |
| **Lavoro** | Calendari (Google, Outlook, iCloud tramite link iCal), orologio e timer, note, checklist |
| **Agent AI** | Claude Code e altri agent di sviluppo: sessioni attive, limiti di utilizzo, approva o nega i permessi dal telefono |
| **Casa e homelab** | Entità e scene di Home Assistant, MQTT, Docker, monitor ping, telecamere, Wake-on-LAN |
| **Tutto il resto** | Webhook: qualsiasi script, job CI o automazione (n8n, Home Assistant…) può inviare valori a un widget |

## Per iniziare

1. [**Installa**](guide/INSTALL.it.md): agent sul computer, app sul telefono, abbinamento. Circa 5 minuti.
2. [**Collega le tue app**](guide/INTEGRATIONS.it.md): calendari, Claude Code, Home Assistant, webhook e n8n.
3. [**Guida utente**](guide/reference/GUIDE.md) (in inglese): tutti i widget, le pagine, l'editor, le regole.

Altro (in inglese): [Home Assistant](guide/reference/HOME-ASSISTANT.md) · [MQTT](guide/reference/MQTT.md) ·
[Control Deck](guide/reference/CONTROL-DECK.md) · [Aspetto](guide/reference/APPEARANCE.md) ·
[Privacy](PRIVACY.md) · [Novità](CHANGELOG.md) — in italiano: [Sicurezza](guide/SECURITY.it.md)

## Download

| File | Cos'è |
|---|---|
| `BearDeck-<v>-win-x64-setup.exe` | Agent per Windows 10/11 x64, installer (consigliato) |
| `BearDeckAgent-<v>-win-x64.zip` | Agent per Windows, portabile |
| `BearDeckAgent-<v>-linux-x64.zip` | Agent per Linux x64 |
| `BearDeck-<v>.apk` | App Android |
| `SHA256SUMS-<v>.txt` + `.sig` | Checksum e relativa firma, vedi [Sicurezza](guide/SECURITY.it.md) |

## Supporto

Hai trovato un bug o hai un'idea? Apri una [issue](https://github.com/TheITBear/beardeck-releases/issues) (va bene
anche in italiano). Indica la versione di BearDeck, il sistema operativo del computer, il modello del telefono e allega
il log dell'agent (icona nella tray › **Open log**).

## Licenza

MIT, vedi [LICENSE](LICENSE).
