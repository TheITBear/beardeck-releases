# Security

[← BearDeck](../README.md) · [🇮🇹 Italiano](SECURITY.it.md)

## How BearDeck is built to be safe

| Area | What BearDeck does |
|---|---|
| **Updates** | Every release's checksum file is signed with the BearDeck release key (ECDSA P-256). The agent checks the signature with a public key built into it before trusting any checksum; a release without a valid signature is never installed. Automatic installation is **off** by default. |
| **Phone ↔ computer** | USB through an adb tunnel bound to the computer itself, or Wi-Fi over TLS with the agent's own certificate pinned on the phone, plus a secret key exchanged at pairing. The Wi-Fi port is **off** by default and serves only the phone API and, with a separate key, the webhooks. |
| **Settings page** | Listens on `127.0.0.1` only. Never put a reverse proxy in front of it: it can run commands on the computer. |
| **Rights** | The agent runs as your user, never as administrator, and installs per user. |
| **Secrets** | Calendar links, tokens and keys stay on the computer; the phone receives only what widgets display. |
| **Privacy** | No telemetry, no account. Every outgoing connection is listed in [PRIVACY.md](../PRIVACY.md). |

## Verify a download

Before installing, check that a file is exactly the one published. You need the release's `SHA256SUMS-<v>.txt`,
`SHA256SUMS-<v>.txt.sig` and the public key [`release-signing-public.pem`](../release-signing-public.pem) from this
repository.

**Windows (PowerShell, with Git for Windows installed):**

```powershell
$o = "C:\Program Files\Git\usr\bin\openssl.exe"
& $o dgst -sha256 -verify release-signing-public.pem -signature SHA256SUMS-<v>.txt.sig SHA256SUMS-<v>.txt
# must print "Verified OK"; then compare the file's hash with its line in SHA256SUMS-<v>.txt:
(Get-FileHash .\BearDeck-<v>-win-x64-setup.exe -Algorithm SHA256).Hash.ToLower()
```

**Linux:**

```sh
openssl dgst -sha256 -verify release-signing-public.pem -signature SHA256SUMS-<v>.txt.sig SHA256SUMS-<v>.txt
sha256sum -c --ignore-missing SHA256SUMS-<v>.txt
```

## On a work computer

- Ask your IT department first: BearDeck is a program that can run shortcuts and read system data.
- Keep **Wi-Fi off** unless you need it, and prefer USB.
- Shortcuts that run commands execute with your rights: create only the ones you need.
- Turn on Claude Code permission prompts from the phone only if your policy allows approving agent actions remotely.

## Report a vulnerability

Please do not open a public issue for a security problem. Use **Security › Report a vulnerability** in this repository
(GitHub private advisory). You will get an answer as soon as possible.
