# BearDeck changelog

## 0.11.0
- **Feeds**: the agent can fetch JSON from addresses you choose (an n8n webhook, Node-RED, Home Assistant, any HTTPS endpoint) and show every property as a pushed value. Outgoing HTTPS only, so it works from any network; secret in a header, redirects refused, size and rate limits, stale values removed. Set up in `beardeck-feeds.json`; status at `http://127.0.0.1:8765/api/beardeck/feeds`. See *Connect your apps › n8n*.

## 0.10.2
- Licenses and credits: the MIT license and every third-party license now ship in the Windows installer and in the Android app too, and the agent's settings page has a **Licenses** page with the credits.

## 0.10.1
- Documentation in English and Italian: installation (Windows, Linux, Android including Huawei without Google services), pairing over Wi-Fi or USB, calendars, Claude Code, Home Assistant, webhooks, n8n, security and download verification.
- Issue templates for bug reports and ideas.
- BearDeck has its own version numbering from this release on.
- No leftover references to the original project's name inside the agent.

## 0.10.0
First BearDeck release.
- Signed update channel: every release's checksum file carries an ECDSA P-256 signature checked by the agent; unsigned or wrongly signed releases are never installed.
- Automatic installation of updates is off by default.
- New name, app id (`me.raffaelefusco.beardeck`) and icons; installs side by side with other apps.
