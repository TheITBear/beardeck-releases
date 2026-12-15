# Installare BearDeck

[← BearDeck](../README.it.md) · [🇬🇧 English](INSTALL.md)

Serve un computer con **Windows 10/11 x64** o **Linux x64** (glibc) e un **telefono o tablet Android 5.0 o successivo**.
Tutto quello che questa guida dice del telefono vale anche per il tablet.
I servizi Google non servono. Tempo: circa 5 minuti.

> I nomi dei menu sono riportati come appaiono con l'interfaccia in inglese; se BearDeck è in italiano sono tradotti.

1. [Installa l'agent sul computer](#1-installa-lagent-sul-computer)
2. [Installa l'app sul telefono](#2-installa-lapp-sul-telefono)
3. [Abbina il telefono](#3-abbina-il-telefono)
4. [Personalizza](#4-personalizza)
5. [Aggiornamenti](#aggiornamenti) · [Disinstallare](#disinstallare) · [Problemi comuni](#problemi-comuni)

---

## 1. Installa l'agent sul computer

### Windows (installer, consigliato)

1. Scarica `BearDeck-<versione>-win-x64-setup.exe` dall'[ultima release](https://github.com/TheITBear/beardeck-releases/releases/latest).
2. Facoltativo ma consigliato: [verifica il download](SECURITY.it.md#verificare-un-download).
3. Avvialo. Installa **solo per il tuo utente**, senza diritti di amministratore:
   - programma: `%LOCALAPPDATA%\BearDeck\app`
   - impostazioni: `%APPDATA%\BearDeck` (restano quando reinstalli o aggiorni)
   - collegamento nel menu Start e, se lo scegli, avvio automatico all'accesso.
4. **"PC protetto da Windows"**: l'installer non è ancora firmato con un certificato commerciale, quindi SmartScreen
   avvisa. Clicca **Ulteriori informazioni › Esegui comunque**. L'integrità è garantita dai
   [checksum firmati](SECURITY.it.md).
5. Alla fine BearDeck si avvia, compare l'icona dell'orso nella tray e si apre la pagina delle impostazioni su
   <http://beardeck.localhost:8765> (oppure <http://127.0.0.1:8765>; il nome non va configurato: i browser mandano ogni nome `.localhost` a questo computer).

**Alternativa portabile:** estrai `BearDeckAgent-<versione>-win-x64.zip` in una cartella scrivibile e avvia
`BearDeckAgent.exe`. Gli aggiornamenti automatici funzionano solo con la versione installata.

### Linux

```sh
mkdir -p ~/.local/share/BearDeck/app
unzip BearDeckAgent-<versione>-linux-x64.zip -d ~/.local/share/BearDeck/app
chmod +x ~/.local/share/BearDeck/app/BearDeckAgent
~/.local/share/BearDeck/app/BearDeckAgent
```

Le impostazioni stanno in `~/.config/BearDeck`. Per l'avvio automatico crea `~/.config/systemd/user/beardeck.service`:

```ini
[Unit]
Description=BearDeck agent
After=graphical-session.target

[Service]
ExecStart=%h/.local/share/BearDeck/app/BearDeckAgent
Restart=on-failure

[Install]
WantedBy=default.target
```

poi `systemctl --user enable --now beardeck`. Pacchetti facoltativi per più widget: `playerctl` (brano in
riproduzione), `pulseaudio-utils` / `libpulse` (volume e dispositivi audio), `xprintidle` (inattività).

### adb (solo per il collegamento USB)

L'abbinamento **via Wi-Fi** non richiede altro. Per collegare il telefono **via USB** l'agent usa `adb` di Google:

- Windows: `winget install Google.PlatformTools`
- Debian/Ubuntu: `sudo apt install adb` · Fedora: `sudo dnf install android-tools` · Arch: `sudo pacman -S android-tools`

Poi riavvia l'agent: icona nella tray › **Quit**, e riapri BearDeck dal menu Start.

## 2. Installa l'app sul telefono

1. Dal telefono apri l'[ultima release](https://github.com/TheITBear/beardeck-releases/releases/latest) e scarica
   `BearDeck-<versione>.apk` (oppure copialo dal computer).
2. Aprilo. Android chiede di consentire l'installazione da questa origine (browser o gestore file): consenti, installa,
   poi puoi togliere di nuovo il permesso.
3. **Huawei / Honor (EMUI, HarmonyOS):**
   - *Impostazioni › Sicurezza › Altre impostazioni › Installa app da fonti esterne*: consenti al browser o a *File*.
   - Se compare l'avviso "modalità pura" / "installazione sicura", scegli *Continua l'installazione*.
   - *Impostazioni › App › Avvio app*: imposta BearDeck su **Gestisci manualmente** con tutti e tre gli interruttori
     attivi, e in *Batteria* lascialo lavorare in background. Altrimenti EMUI lo chiude.

## 3. Abbina il telefono

Scegli un modo. Il telefono salva gli indirizzi del computer, una chiave segreta e l'impronta del certificato TLS
dell'agent, e da quel momento si fida solo di quel computer.

### Via Wi-Fi (senza cavo e senza opzioni sviluppatore)

1. Sul computer: pagina impostazioni › **General › Wi-Fi & Tailscale** › attiva
   **Let the phone connect without the USB cable** › **Save** › **Restart to apply**.
2. Consenti BearDeck nel firewall quando Windows lo chiede (a casa bastano le reti private).
3. Clicca **Pair a phone over Wi-Fi**. Compaiono due QR code: il primo scarica l'app, il secondo abbina.
4. Inquadra il secondo con la fotocamera del telefono, apri il link, tocca **Open in BearDeck** e conferma che il
   codice sul telefono sia uguale a quello sul computer.

Telefono e computer devono stare sulla stessa rete. Se non è così, installa [Tailscale](https://tailscale.com) su
entrambi: l'agent offre anche il suo indirizzo Tailscale.

### Via USB

1. Sul telefono attiva il **debug USB**: *Impostazioni › Info sul telefono* › tocca 7 volte *Numero build* › indietro ›
   *Opzioni sviluppatore* › **Debug USB**. Su Huawei attiva anche **Consenti debug ADB in modalità solo ricarica**.
2. Verifica che `adb` sia installato ([sopra](#adb-solo-per-il-collegamento-usb)).
3. Collega il telefono e accetta *Consentire il debug USB?* (spunta *Consenti sempre*).

L'agent apre l'app sul telefono e la abbina. Con anche il Wi-Fi attivo, il telefono passa al Wi-Fi quando lo scolleghi
e torna all'USB quando lo ricolleghi.

## 4. Personalizza

- **Modifica il pannello:** sul computer, doppio clic sull'icona nella tray (o <http://beardeck.localhost:8765>) › **Pages**:
  aggiungi pagine dai modelli, trascina i widget su una tela grande come il telefono, ridimensionali dall'angolo e
  impostane le opzioni. **Live preview** mostra il pannello vero con le modifiche prima di salvarle.
- **Collega le tue app:** [calendari, Claude Code, Home Assistant, webhook, n8n](INTEGRATIONS.it.md).
- **Tutto il resto:** [guida utente](reference/GUIDE.md) (in inglese).

## Aggiornamenti

Pagina impostazioni › **General › Updates**:

- **Check now** cerca una nuova versione (lo fa anche da solo ogni 6 ore).
- **Install new releases automatically** è **spento di default**: leggi le [novità](../CHANGELOG.md), poi installa.
- Ogni aggiornamento viene controllato con i checksum **firmati** della release prima dell'installazione; una release
  non firmata o manomessa viene rifiutata ([come](SECURITY.it.md)).
- Un telefono collegato via USB riceve la nuova app da solo. Un telefono abbinato solo via Wi-Fi mostra un avviso:
  installa il nuovo APK dalla pagina della release.

## Disinstallare

- **Windows:** *Impostazioni › App › BearDeck › Disinstalla*. Elimina anche `%APPDATA%\BearDeck` per togliere
  impostazioni e abbinamenti.
- **Linux:** `systemctl --user disable --now beardeck`, poi elimina `~/.local/share/BearDeck` e `~/.config/BearDeck`.
- **Telefono:** disinstalla l'app come al solito.

## Problemi comuni

| Problema | Cosa fare |
|---|---|
| Il telefono dice "computer non collegato" | L'agent è avviato (icona nella tray)? In Wi-Fi: stessa rete, firewall consentito, Wi-Fi attivato nelle impostazioni. In USB: `adb devices` deve mostrare il telefono come `device`, non `unauthorized`. |
| Su Huawei l'app si chiude da sola | Impostazioni di batteria e avvio app al [punto 2](#2-installa-lapp-sul-telefono). |
| L'antivirus mette in quarantena `BearDeckAgent.exe` | Verifica il download [con la firma](SECURITY.it.md#verificare-un-download), poi ripristina il file. Non disattivare Smart App Control. |
| Un widget mostra "Nessun dato" | Quasi tutti i widget hanno bisogno di una fonte: vedi [INTEGRATIONS.it.md](INTEGRATIONS.it.md) (per esempio Claude Code deve aver fatto login). |
| Altro | Apri una [issue](https://github.com/TheITBear/beardeck-releases/issues) con il log dell'agent: icona nella tray › **Open log**, oppure `%LOCALAPPDATA%\BearDeck\agent.log` (Windows), `~/.local/share/BearDeck/agent.log` (Linux). |

## Profili (Casa, Lavoro, Gioco…)

Un profilo ricorda quali pagine sono visibili, il tema, la luminosità dello schermo e le notifiche.

1. Prepara il pannello come lo vuoi (pagine attive, tema in **Display**, luminosità, suoni).
2. Impostazioni › **Pages** › **Profiles**: scrivi nome e icona › **Save current as profile**.
3. Ripeti per gli altri profili.

Cambi profilo dallo stesso riquadro o dal widget **Profiles** sul telefono. Quello che modifichi mentre un profilo è
attivo resta in quel profilo. I profili appartengono a ogni computer: il telefono mostra quelli del computer a cui è
collegato.

## Attività Claude Code

Impostazioni › **Shortcuts** › **Claude Code tasks**: un nome, una cartella e un prompt. Il telefono le avvia dal widget
**Build and test** (o dal modello di pagina **Claude Code**), mostra *Running* con il pulsante **Stop** e la risposta
quando Claude ha finito. Claude Code va installato con l'installer nativo (`claude.exe` nel PATH o in `~/.local/bin`). Se
Claude chiede un permesso, la richiesta arriva sul telefono come le altre, una volta installato l'hook di BearDeck
(Impostazioni › Claude).

## Entra nella prossima riunione

Il widget **Next up** (anche nel modello **Teams & Meet**) mostra **Join** da 15 minuti prima dell'inizio fino alla fine,
se l'evento del calendario contiene un link Teams, Google Meet o Zoom. Il link lo apre il computer; il telefono non
manda nessun indirizzo, quindi un evento del calendario non può far aprire altro.

## Blocca il computer quando ti allontani

Impostazioni › **General** › *Lock this computer when no phone has been connected for…*: spento di default. Serve se
il telefono viene via con te (non fa nulla per un pannello che resta sulla scrivania). Blocca una volta per assenza e
mai prima che un telefono si sia collegato.

## Ask AI (Claude e ChatGPT)

Il widget **Ask AI** fa una domanda a Claude o a ChatGPT e mostra la risposta sul pannello; **New chat** ricomincia.

1. Prendi una chiave API: <https://console.anthropic.com> per Claude, <https://platform.openai.com/api-keys> per
   ChatGPT. L'API si paga a consumo, a parte rispetto all'abbonamento Claude o ChatGPT.
2. Impostazioni › **Shortcuts** › **Ask AI**: incolla la chiave, cambia il modello se vuoi, **Save**.
3. Aggiungi il widget **Ask AI** a una pagina e scegli l'assistente.

La chiave resta sul computer (`beardeck-ai.json`) e non viene più mostrata né mandata al telefono. Il computer si
collega a `api.anthropic.com` / `api.openai.com` solo quando fai una domanda. Al massimo 60 domande l'ora per
assistente.

### Hermes Agent

[Hermes Agent](https://github.com/NousResearch/hermes-agent) sullo stesso computer funziona come terzo assistente, con i
suoi strumenti, la memoria e le skill, tramite il suo server API. Nessuna chiave cloud: BearDeck parla solo con
`127.0.0.1`.

1. In `~/.hermes/.env` (su Windows `%LOCALAPPDATA%\hermes\.env`): `API_SERVER_ENABLED=true` e
   `API_SERVER_KEY=` una stringa casuale lunga.
2. Avvialo con `hermes gateway` (una **Shortcut** con quel comando lo avvia con un tocco; `hermes doctor` controlla la
   configurazione).
3. Impostazioni › **Shortcuts** › **Ask AI** › **Hermes Agent**: la stessa chiave, la porta se hai cambiato
   `API_SERVER_PORT` (8642 di default), **Save**. Poi scegli **Hermes Agent** nel widget.

Hermes può usare il terminale e i file di questo computer: quello che chiedi dal telefono, lo può fare. Le risposte che
richiedono più di circa 90 secondi vengono interrotte; i lavori lunghi affidali al pianificatore di Hermes ("ogni
mattina alle 8…").

## OctoPrint

Impostazioni › **Shortcuts** › **OctoPrint remote & controls**: nome, indirizzo (`http://octopi.local` in casa, oppure un
indirizzo `https://` per una stampante altrove, per esempio un reverse proxy o OctoEverywhere), la chiave API (OctoPrint
› Settings › Application Keys) e, se non è quello standard, l'indirizzo dello snapshot della webcam. Poi aggiungi il
widget **OctoPrint remote & controls**: avanzamento, tempo rimanente e ora di fine, temperature, webcam, **Pausa/Riprendi** e **tieni
premuto per annullare**. La chiave resta sul computer; `http://` semplice è accettato solo nella rete di casa.

## Notifiche social e WhatsApp

Impostazioni › **General** › *Social notifications*, poi il widget **Social**. Mostra TikTok, Instagram, Facebook,
Messenger e WhatsApp: quante notifiche ci sono e gli ultimi messaggi. **Compaiono solo le app installate sul telefono o
tablet che mostra il widget**, e le loro notifiche non escono da quel dispositivo. La prima volta il widget chiede
l'accesso alle notifiche (*Allow notification access*).

**Muse** (l'agente AI di Meta, `com.facebook.aura`) è nell'elenco. Tocca un messaggio per aprire quella conversazione
nella sua app. Un messaggio la cui notifica ha il pulsante **Rispondi** di Android (WhatsApp, Messenger, Muse…) mostra
un campo di risposta: scrivi, oppure tocca il microfono della tastiera per dettare, poi **Send**. BearDeck preme per te
quel pulsante Rispondi; non parte niente finché non invii. Funziona finché la notifica c'è: se la leggi nell'app,
sparisce anche dal widget. Le risposte si disattivano con l'opzione *Reply from the panel* del widget.

## Pen pad (disegno e firma)

Il widget **Pen pad** trasforma un tablet con la penna in una tavoletta grafica per Windows: la penna arriva come una
vera penna Windows, con pressione e gomma (Paint, OneNote, Acrobat ed Edge per firmare i PDF, Photoshop…). Il riquadro
corrisponde allo schermo principale. Con l'opzione *A finger draws too* funziona anche un telefono senza penna. Solo
Windows.

## Telefono o tablet come webcam

Lo fa Windows 11: Impostazioni › Bluetooth e dispositivi › **Dispositivi mobili** › *Gestisci dispositivi* › *Usa come
fotocamera connessa* (Android 10 o successivo, app *Collegamento a Windows*). BearDeck aggiunge il pulsante **Phone
cam**, che apre quella pagina; *Meeting status* mostra quando la camera è in uso.


## Aspetto
Il tema di BearDeck è **Honey Glass** (scuro) o **Honey Glass light** (chiaro): Impostazioni › Display › Tema. Le nuove installazioni partono con questo.
