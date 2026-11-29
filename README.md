<p align="center"><img src="logo.png" width="128" alt="BearDeck"></p>

# BearDeck

An old Android phone as a desk panel for your PC, homelab and office infrastructure: system stats, controls,
monitoring and automation at a glance. By **The IT Bear**.

This repository hosts the **signed releases** only. Latest: **v0.10.0** → [Releases](../../releases/latest)

| File | What it is |
|---|---|
| `BearDeck-<v>-win-x64-setup.exe` | Windows agent, per-user installer |
| `BearDeckAgent-<v>-win-x64.zip` | Windows agent, portable |
| `BearDeckAgent-<v>-linux-x64.zip` | Linux agent |
| `BearDeck-<v>.apk` | Android app (no Google services needed) |
| `SHA256SUMS-<v>.txt` + `.sig` | Checksums and their signature |

## Verify a download
Every release's checksum file is signed with the BearDeck release key (`release-signing-public.pem`, ECDSA P-256).
The agent checks this signature itself before installing any update; to check by hand:

```sh
openssl dgst -sha256 -verify release-signing-public.pem -signature SHA256SUMS-<v>.txt.sig SHA256SUMS-<v>.txt
sha256sum -c --ignore-missing SHA256SUMS-<v>.txt
```

## Privacy
What the agent connects to, and why: [PRIVACY.md](PRIVACY.md).

## License
MIT, see [LICENSE](LICENSE).
