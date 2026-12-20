# Collegare le tue app

[← BearDeck](../README.it.md) · [🇬🇧 English](INTEGRATIONS.md)

Tutto si configura sul computer, nella pagina delle impostazioni (doppio clic sull'icona nella tray, oppure
<http://beardeck.localhost:8765>). I segreti (link dei calendari, token, chiavi) restano sul computer: al telefono arriva solo
quello che i widget mostrano.

- [Calendari](#calendari) (Google, Outlook, iCloud, Notion Calendar)
- [Claude Code](#claude-code) (limiti di utilizzo, sessioni attive, permessi)
- [Home Assistant](#home-assistant)
- [Webhook](#webhook) (qualsiasi dato sul pannello)
- [n8n](#n8n) (posta, Notion e centinaia di altre app)
- [Teams e Google Meet](#teams-e-google-meet) (microfono, camera, dispositivi, stato di Teams)
- [Pulsanti webhook](#pulsanti-webhook) (n8n, Home Assistant, Make: un pulsante che avvia un workflow)
- [Situation room](#situation-room) (Proxmox VE, Zabbix, Veeam)
- [Ask AI a voce](#ask-ai-a-voce) (Claude, ChatGPT, Hermes)

---

## Calendari

BearDeck legge i calendari tramite il loro **link privato iCal (ICS)**, li aggiorna ogni 10 minuti e mostra le
prossime due settimane nel widget *Calendar*. Aggiungi ogni link in **Settings › Calendars**.

| Calendario | Dove trovare il link |
|---|---|
| **Google** | Google Calendar dal web › ⚙️ Impostazioni › scegli il calendario › **Indirizzo segreto in formato iCal** |
| **Outlook / Microsoft 365** | Outlook sul web › Impostazioni › Calendario › Calendari condivisi › **Pubblica un calendario** › copia il link **ICS** |
| **iCloud** | App Calendario › condividi il calendario › **Calendario pubblico** › copia il link (va bene anche `webcal://`) |
| **Notion Calendar** | Notion Calendar mostra i tuoi calendari Google/Outlook: aggiungi i link di quelli, come sopra |
| **Qualsiasi server CalDAV** | Il suo link di esportazione ICS |

> Il link iCal segreto dà accesso in lettura a tutto il calendario a chiunque lo abbia. Trattalo come una password;
> se finisce in giro, reimpostalo dalla stessa pagina di Google/Outlook.

## Claude Code

### Limiti di utilizzo (widget *AI quotas*)

Il widget legge il login di **Claude Code** (lo strumento da riga di comando), non quello dell'app desktop di Claude
né del sito.

1. Installa [Claude Code](https://docs.claude.com/en/docs/claude-code) sullo stesso computer dell'agent.
2. Avvia `claude`, scrivi `/login` ed entra con il tuo **abbonamento Claude** (Pro o Max). Con una chiave API della
   Console non ci sono limiti di abbonamento da mostrare, quindi il widget resta vuoto.
3. Entro pochi minuti il widget mostra i limiti delle 5 ore e settimanali.

BearDeck legge il token da `~/.claude/.credentials.json` (su Windows `C:\Users\<tu>\.claude\.credentials.json`) e lo
invia solo all'endpoint di utilizzo di Anthropic (`api.anthropic.com`). Facendo logout da Claude Code si ferma.

### Sessioni attive

Il widget *AI sessions* elenca le sessioni di Claude Code in corso con il loro stato: al lavoro, in attesa di te,
inattiva. Non c'è niente da configurare. I titoli delle sessioni compaiono solo se li condividi nelle impostazioni di
Claude Code.

### Approvare o negare dal telefono

Quando Claude Code chiede un permesso (eseguire un comando, modificare un file, usare uno strumento MCP), il telefono
può mostrare la richiesta con **Allow** e **Deny**:

1. **Settings › General › Claude Code permission prompts** › attiva › **Install hook**.
   BearDeck aggiunge un hook `PermissionRequest` a `~/.claude/settings.json` e tiene una copia di backup accanto.
2. Facoltativo: rispondi dal telefono **solo quando sei lontano dal PC** (nessun tasto o mouse da un minuto).
3. Se il telefono non è collegato o nessuno risponde in tempo, Claude Code chiede nel terminale come sempre.

**Remove hook** toglie tutto. Su un computer di lavoro verifica la policy aziendale prima di permettere a un telefono
di approvare le azioni di un agent.

## Home Assistant

Entità, scene, servizi e telecamere della tua istanza Home Assistant: vedi
[Home Assistant](reference/HOME-ASSISTANT.md) (in inglese). Per i broker MQTT vedi [MQTT](reference/MQTT.md).

## Webhook

Qualsiasi cosa sappia fare una richiesta HTTP può mettere valori sul pannello. Aggiungi un widget **Pushed value**
con una chiave, poi:

```sh
curl -X POST http://127.0.0.1:8765/api/push/build -H "Content-Type: application/json" \
     -d '{"value":"passed","sub":"main · 3m 12s"}'
curl -X POST http://127.0.0.1:8765/api/push/inbox -H "Content-Type: application/json" \
     -d '{"title":"Posta","items":[{"label":"Fattura marzo","value":"PEC Aruba"},{"label":"Pranzo team","value":"Gmail"}]}'
curl -X POST http://127.0.0.1:8765/api/notify -H "Content-Type: application/json" \
     -d '{"title":"Backup","text":"Backup notturno completato","level":"ok"}'
```

| Campo | Significato |
|---|---|
| `value`, `title`, `sub`, `unit`, `icon`, `color` | Cosa mostra il widget; vanno bene anche testo semplice o un numero |
| `level` | Colore `ok` / `warn` / `error`; `passed`, `failed`, `running` vengono colorati da soli |
| `progress` | 0–1 o 0–100: una barra, o l'anello nello stile gauge |
| `items` | Una lista (stringhe o `{label, value, level}`) per lo stile *List* |
| `ttl` | Secondi dopo i quali il valore sparisce (anche `?ttl=600`) |

Dal computer stesso non serve nessuna chiave. **Da un'altra macchina** (un server, n8n, Home Assistant): attiva il Wi-Fi
(*Settings › General › Wi-Fi & Tailscale*) e chiama `https://<computer>:8766/api/push/<chiave>` con la **webhook key**
delle impostazioni, come `Authorization: Bearer <key>`. Quella chiave apre solo i webhook, mai l'API del telefono.
Il certificato è quello dell'agent (self-signed): fissalo o consentilo nel mittente. Tutti gli endpoint sono descritti
nella [guida utente](reference/GUIDE.md#webhooks).

## n8n

[n8n](https://n8n.io) collega BearDeck alla posta (Gmail, o IMAP come iCloud o una casella PEC), a Notion e a centinaia
di altri servizi: n8n legge le tue app, BearDeck mostra il risultato. Ci sono due modi; **Feed** è quello da cui partire.

### Feed: BearDeck legge da n8n (consigliato)

Ogni minuto l'agent chiede a un webhook di n8n un oggetto JSON e mostra ognuna delle sue proprietà come valore inviato.
Solo **HTTPS in uscita** dal computer: n8n non deve mai raggiungerlo, quindi funziona a casa, in ufficio e in viaggio,
senza porta Wi-Fi e senza regole firewall.

**1. In n8n** crea un workflow che risponde con un solo oggetto JSON, per esempio:

```json
{
  "mail":   { "title": "Posta", "value": 3, "items": [ {"label": "Fattura marzo", "value": "PEC"}, {"label": "Pranzo team", "value": "Gmail"} ] },
  "notion": { "title": "Oggi", "value": 4, "sub": "task in scadenza" }
}
```

- Nodo **Webhook**: metodo `GET`, path `beardeck-feed`, *Authentication* › **Header Auth** con una credenziale nuova:
  nome `X-BearDeck-Key`, valore un segreto casuale lungo (per esempio `openssl rand -hex 32`). *Respond* › *Using
  'Respond to Webhook' node*.
- I tuoi nodi: Gmail *Get many* (query `is:unread in:inbox`), Notion *Get many database pages*, una Data table riempita da
  un workflow *Email Trigger (IMAP)* per iCloud o la PEC… poi un nodo **Code** che costruisce l'oggetto qui sopra.
- Nodo **Respond to Webhook**: *Respond with* JSON, l'oggetto.
- Attiva il workflow e copia il suo **production URL**.

**2. Sul computer** crea `beardeck-feeds.json` accanto alle impostazioni dell'agent:
`%APPDATA%\BearDeck\beardeck-feeds.json` (Windows) o `~/.config/BearDeck/beardeck-feeds.json` (Linux).

```json
{
  "feeds": [
    {
      "name": "n8n",
      "url": "https://n8n.esempio.it/webhook/beardeck-feed",
      "header": "X-BearDeck-Key",
      "key": "lo stesso segreto messo in n8n",
      "intervalSeconds": 60,
      "prefix": "n8n."
    }
  ]
}
```

L'agent si accorge da solo delle modifiche al file (non serve riavviarlo). Puoi avere più feed, ognuno con il suo `prefix`.

**3. Sul telefono** aggiungi un widget **Pushed value** per ogni chiave, con il prefisso: `n8n.mail` (stile *List*),
`n8n.notion`… Valgono tutti i campi della [tabella dei webhook](#webhook) (`value`, `title`, `sub`, `items`, `level`,
`progress`…).

**Verifica:** <http://beardeck.localhost:8765/api/beardeck/feeds> mostra ogni feed con l'ora dell'ultima risposta buona, l'ultimo
errore e quanti valori ha consegnato (mai il segreto).

| Regola | Perché |
|---|---|
| Solo `https` (`http` semplice solo per `127.0.0.1`) | Segreto e dati viaggiano cifrati |
| I redirect vengono rifiutati | L'header con il segreto non segue mai la richiesta verso un altro host |
| Risposte fino a 512 KB, al massimo ogni 30 s | Un workflow rotto non può inondare l'agent o il telefono |
| I valori scadono dopo 3 intervalli (min 2 minuti) e spariscono quando il feed smette di restituirli | Il pannello non mostra mai posta vecchia |
| Il segreto resta nel file sul computer | Proteggi il file come una password; non compare mai nello stato né nel log |

Lo stesso vale per qualsiasi cosa restituisca JSON in HTTPS: Node-RED, un endpoint REST di Home Assistant, un tuo script.

### Push: n8n invia a BearDeck

Quando n8n raggiunge il computer (stessa rete, o entrambi su Tailscale), può anche inviare i valori direttamente:

1. In BearDeck attiva il Wi-Fi e copia la **webhook key** (vedi [Webhook](#webhook)).
2. In n8n crea una credenziale **Header Auth**: nome `Authorization`, valore `Bearer <webhook key>`.
3. Aggiungi un nodo **HTTP Request**: `POST https://<computer>:8766/api/push/<chiave>` con quella credenziale e un corpo
   JSON. Il certificato dell'agent è self-signed: attiva *Ignore SSL issues* solo per questo nodo e solo su una rete fidata.

---

## Teams e Google Meet

Due modelli di pagina e i pulsanti sono inclusi in BearDeck; per lo stato di Teams servono i file in [templates](../templates/).

| Vuoi | Come | Funziona con |
|---|---|---|
| Microfono on/off | Widget **Microphone**: muta il microfono in Windows | Tutte le app |
| Scegliere microfono e casse | **Microphone selection** / **Output selection**, ruolo *Communications* | Teams e Meet impostati su *Dispositivo predefinito* |
| Microfono, camera, condivisione, alza la mano, esci; sottotitoli di Meet | Pulsanti che premono la scorciatoia dell'app nella finestra della riunione | Teams, Google Meet (Windows) |
| Timer della riunione | Parte quando microfono o camera sono in uso, si ferma un minuto dopo la fine | Tutte le app |
| Microfono / camera in uso | **Meeting status** o **On air** | Tutte le app |
| Stato di Teams | Pulsanti → n8n → Microsoft Graph, stato attuale di ritorno come feed | Teams con account aziendale o scolastico |

Google Meet non ha uno stato impostabile da altre app: per Meet ci sono solo microfono e camera.

### 1. La pagina della riunione

I pulsanti sono già inclusi in BearDeck (scorciatoie `teams-mic`, `teams-cam`, `teams-share`, `meet-mic`, `meet-cam` e
le sei dello stato di Teams), quindi non c'è niente da scrivere a mano:

1. Pagina delle impostazioni › **Pages** › **New page** › modello **Teams & Meet** › **Save**.
2. Facoltativo, dopo la configurazione del punto 2 qui sotto: modello **Teams status**.

Se hai cancellato quelle scorciatoie, non ricompaiono da sole.

I pulsanti della riunione sono macro come questa:

```json
{ "id": "meet-mic", "label": "Meet mic", "cmd": "builtin:macro", "steps": ["window:Meet - ", "keys:ctrl+d", "back"] }
```

- `window:<testo>` porta in primo piano la finestra il cui titolo contiene il testo. Se non c'è, la macro **si ferma
  prima di premere qualsiasi tasto**: Ctrl+D in un'altra scheda di Chrome aggiungerebbe un segnalibro. Chrome mostra
  solo il titolo della scheda attiva, quindi tieni la scheda di Meet davanti nella sua finestra (o installa Meet come
  app).
- `back` torna alla finestra che stavi usando.
- Scorciatoie: Teams `Ctrl+Shift+M` microfono, `Ctrl+Shift+O` camera, `Ctrl+Shift+E` condivisione, `Ctrl+Shift+K`
  mano, `Ctrl+Shift+H` esci; Meet `Ctrl+D` microfono, `Ctrl+E` camera, `C` sottotitoli, `Ctrl+Alt+H` mano, `Ctrl+W` esci
  (Meet non ha una scorciatoia per uscire: chiude la sua scheda, o la sua finestra se Meet è installato come app).
- Non si può fare con le scorciatoie: presentare e i sottotitoli tradotti in Meet (Meet non ha scorciatoie per questi) e
  scegliere la webcam (ogni app la sceglie nelle sue impostazioni). Microfono e casse: i due widget di selezione nella
  pagina.
- Se la tua versione di Teams intitola diversamente la finestra della riunione, cambia il
  testo dopo `window:` (nel modello è `| Microsoft Teams`).

Su un PC aziendale gestito le policy possono impedire a un'app di inviare tasti a un'altra.

### 2. Stato di Teams (facoltativo, serve n8n)

Microsoft permette di impostare lo stato solo tramite **Microsoft Graph**, con un accesso alla tua organizzazione. n8n
fa l'accesso e conserva il token; il computer conosce solo un segreto condiviso.

**a. Registrazione dell'app** (un amministratore del tenant Microsoft 365, o tu se l'organizzazione consente il consenso
degli utenti): [Entra admin center](https://entra.microsoft.com) › *App registrations* › *New registration*

- Nome `BearDeck Teams`, *Accounts in this organizational directory only*.
- *Redirect URI*: piattaforma **Web**, `https://<il tuo n8n>/rest/oauth2-credential/callback`.
- *API permissions* › Microsoft Graph › *Delegated*: `Presence.ReadWrite`, `User.Read`, `offline_access` ›
  **Grant admin consent**.
- *Certificates & secrets* › *New client secret*: copia il valore. Annota *Application (client) ID* e
  *Directory (tenant) ID*.

**b. n8n**

1. *Workflows* › *Import from file* › [n8n-teams-presence.json](../templates/n8n-teams-presence.json).
2. Credenziale **OAuth2 API** per i due nodi *HTTP Request*: grant type *Authorization Code*, authorization URL
   `https://login.microsoftonline.com/<tenant id>/oauth2/v2.0/authorize`, access token URL
   `https://login.microsoftonline.com/<tenant id>/oauth2/v2.0/token`, client ID e secret del punto a, scope
   `offline_access User.Read Presence.ReadWrite`, authentication *Body*. **Connect** e accedi.
3. Credenziale **Header Auth** per i due nodi *Webhook*: nome `X-BearDeck-Key`, valore un segreto lungo e casuale
   (`openssl rand -hex 32`).
4. Attiva il workflow.

**c. Sul computer** unisci [beardeck-feeds.teams.json](../templates/beardeck-feeds.teams.json) a
`beardeck-feeds.json` (vedi [Feed](#feed-beardeck-legge-da-n8n-consigliato)): metti l'indirizzo di n8n e il segreto nel
feed e in ogni azione.

La pagina *Teams status* mostra lo stato attuale (pushed value `teams`) e sei pulsanti: Disponibile, Occupato, Non
disturbare, Torno subito, Assente e **Automatico**, che restituisce lo stato a Teams. Uno stato impostato dura 8 ore.
Teams deve essere aperto su almeno un dispositivo, altrimenti Microsoft ti mostra offline.

Un pulsante con `"cmd": "builtin:webhook"` e `"args": "<nome azione>"` invia in POST il `body` di quell'azione al suo
`url`, con il segreto nell'header. Funziona con qualsiasi webhook, non solo Teams: le azioni stanno in
`beardeck-feeds.json`, mai nelle impostazioni che il telefono può leggere.

---

## Pulsanti webhook

Un pulsante sul telefono che invia in POST un JSON a un webhook: un workflow n8n, un webhook di Home Assistant, Make,
qualsiasi indirizzo https.

1. **n8n**: nodo *Webhook*, metodo POST, *Authentication* › **Header Auth** con nome `X-BearDeck-Key` e un segreto lungo
   (`openssl rand -hex 32`). Copia l'URL di produzione e attiva il workflow.
2. **Impostazioni › Shortcuts › Webhook actions**: nome (es. `luci-studio`), indirizzo, header, segreto e, se serve, un
   body JSON (`{"room": "studio"}`; vuoto = `{"action": "<nome>"}`). **Test** lo invia una volta e dice se il webhook ha
   risposto OK. **Save action**.
3. **＋** accanto all'azione aggiunge un pulsante al deck; premi **Save** in alto.

Il segreto resta in `beardeck-feeds.json` sul computer e non viene più mostrato; il telefono conosce solo il nome
dell'azione. Solo https (http solo verso questo computer), niente redirect. Dopo ogni pulsante i [feed](#feed-beardeck-legge-da-n8n-consigliato)
vengono riletti subito, così il risultato compare sul pannello in pochi secondi.

## Situation room

Il widget **Situation room** (modello di pagina con lo stesso nome) mostra un server per riquadro:

| Server | Cosa mostra | Account da creare |
|---|---|---|
| **Proxmox VE** | nodi (CPU, RAM, online), guest accesi e spenti, i più carichi, storage più pieni | Datacenter › Permissions › API Tokens: un token per un utente con ruolo **PVEAuditor** (sola lettura). Utente = id del token `utente@pam!beardeck`, segreto = il suo valore. Indirizzo `https://pve:8006` |
| **Zabbix 6.4+** | problemi aperti per gravità, con host e da quanto | Users › API tokens. Indirizzo dell'interfaccia web. Per riconoscere un problema dal telefono (pressione lunga, opzione del widget) l'utente del token deve avere permesso di scrittura sul gruppo host |
| **Veeam B&R 12** | job di backup con l'ultimo risultato, falliti e con avvisi per primi | un utente con ruolo **Backup Viewer**. Indirizzo `https://vbr:9419` (REST API) |

**Impostazioni › Shortcuts › Situation room**: tipo, nome, indirizzo, utente/token, segreto, poi **Test**. Proxmox e Veeam
hanno di solito un certificato autofirmato: Test mostra la sua impronta SHA-256; confrontala con quella del server
(Proxmox: nodo › System › Certificates) e premi **Trust this certificate**, poi Test e Save. Il segreto parte solo
dopo il controllo del certificato e non arriva mai al telefono.

Nel widget scegli *Show*: il primo server, il primo Proxmox, Zabbix o Veeam, oppure un server per nome.

## Ask AI a voce

Il widget **Ask AI** ha un pulsante microfono: parli, la domanda compare nel campo e parte da sola. Con l'opzione
**Read spoken questions' answers aloud** il telefono legge la risposta con la sua sintesi vocale (solo per le domande
fatte a voce). Il riconoscimento è quello del telefono (lo stesso di Dettatura e Home Assistant voice): su un telefono
senza servizi Google può mancare, e allora il microfono non compare. *Language* sceglie la lingua (es. `it-IT`);
*Recognize on the phone only* usa il riconoscimento offline di Android 12+.
