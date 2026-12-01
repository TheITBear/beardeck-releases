# Collegare le tue app

[← BearDeck](../README.it.md) · [🇬🇧 English](INTEGRATIONS.md)

Tutto si configura sul computer, nella pagina delle impostazioni (doppio clic sull'icona nella tray, oppure
<http://127.0.0.1:8765>). I segreti (link dei calendari, token, chiavi) restano sul computer: al telefono arriva solo
quello che i widget mostrano.

- [Calendari](#calendari) (Google, Outlook, iCloud, Notion Calendar)
- [Claude Code](#claude-code) (limiti di utilizzo, sessioni attive, permessi)
- [Home Assistant](#home-assistant)
- [Webhook](#webhook) (qualsiasi dato sul pannello)
- [n8n](#n8n) (posta, Notion e centinaia di altre app)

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

**Verifica:** <http://127.0.0.1:8765/api/beardeck/feeds> mostra ogni feed con l'ora dell'ultima risposta buona, l'ultimo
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
