# Sicurezza

[← BearDeck](../README.it.md) · [🇬🇧 English](SECURITY.md)

## Come è costruito BearDeck

| Ambito | Cosa fa BearDeck |
|---|---|
| **Aggiornamenti** | Il file dei checksum di ogni release è firmato con la chiave di release di BearDeck (ECDSA P-256). L'agent verifica la firma con una chiave pubblica incorporata prima di fidarsi di qualsiasi checksum; una release senza firma valida non viene mai installata. L'installazione automatica è **spenta** di default. |
| **Telefono ↔ computer** | USB tramite un tunnel adb legato al computer stesso, oppure Wi-Fi su TLS con il certificato dell'agent fissato sul telefono, più una chiave segreta scambiata all'abbinamento. La porta Wi-Fi è **spenta** di default e serve solo l'API del telefono e, con una chiave separata, i webhook. |
| **Pagina impostazioni** | Ascolta solo su `127.0.0.1`. Non metterci mai davanti un reverse proxy: può eseguire comandi sul computer. |
| **Privilegi** | L'agent gira con il tuo utente, mai come amministratore, e si installa per utente. |
| **Segreti** | Link dei calendari, token e chiavi restano sul computer; al telefono arriva solo quello che i widget mostrano. |
| **Privacy** | Nessuna telemetria, nessun account. Ogni connessione in uscita è elencata in [PRIVACY.md](../PRIVACY.md) (in inglese). |

## Verificare un download

Prima di installare, verifica che il file sia esattamente quello pubblicato. Servono `SHA256SUMS-<v>.txt` e
`SHA256SUMS-<v>.txt.sig` della release e la chiave pubblica
[`release-signing-public.pem`](../release-signing-public.pem) di questo repository.

**Windows (PowerShell, con Git for Windows installato):**

```powershell
$o = "C:\Program Files\Git\usr\bin\openssl.exe"
& $o dgst -sha256 -verify release-signing-public.pem -signature SHA256SUMS-<v>.txt.sig SHA256SUMS-<v>.txt
# deve stampare "Verified OK"; poi confronta l'hash del file con la sua riga in SHA256SUMS-<v>.txt:
(Get-FileHash .\BearDeck-<v>-win-x64-setup.exe -Algorithm SHA256).Hash.ToLower()
```

**Linux:**

```sh
openssl dgst -sha256 -verify release-signing-public.pem -signature SHA256SUMS-<v>.txt.sig SHA256SUMS-<v>.txt
sha256sum -c --ignore-missing SHA256SUMS-<v>.txt
```

## Su un computer di lavoro

- Chiedi prima al reparto IT: BearDeck è un programma che può eseguire scorciatoie e leggere dati di sistema.
- Tieni il **Wi-Fi spento** se non serve e preferisci l'USB.
- Le scorciatoie che eseguono comandi girano con i tuoi privilegi: crea solo quelle che ti servono.
- Attiva l'approvazione dei permessi di Claude Code dal telefono solo se la policy aziendale consente di approvare a
  distanza le azioni di un agent.

## Segnalare una vulnerabilità

Non aprire una issue pubblica per un problema di sicurezza. Usa **Security › Report a vulnerability** in questo
repository (segnalazione privata GitHub). Riceverai una risposta il prima possibile.
