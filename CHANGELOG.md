# BearDeck changelog

## 0.34.0
- **Every route the phone can reach is marked where it is defined**, and on the phone's ports an unmarked route is refused, even under an allowed path. BearDeck's own routes (Situation room, Ask AI, OctoPrint, profiles, Join, Claude Code tasks) are marked too.
- **New themes**: Liquid Glass (cards that bend the backdrop) and Tiles (with a light side), next to Honey Glass. Themes are now one list; Light or dark is its own setting.
- Now playing: vinyl record, progress ring and cassette looks, the cover behind everything. Clock: flip, seven-segment, binary and a minute bar. Cards glide to their new place. Pages can be one below the other.
- **Task board**: Todoist as a source (ticking and opening are options, off by default). Stocks: rows by market, a tapped row opens its page on the computer. AI sessions show Markdown.
- USB: the phone stays with the active Windows session, and recovers from a failed certificate setup on Android 5 and 6. With auto-rotate off the panel keeps its fixed orientation. A background service that fails starts again instead of stopping the agent.
- One settings file for Windows, Linux and macOS; Wi-Fi pairing in one button.

## 0.33.0
- **Google Play build**: the app bundle for Google Play is now its own build, without the app's self-update and without access to contacts (Google Play doesn't allow the first and asks to justify the second). The APK of the releases is unchanged; both install over each other and keep their pairing.
- Phone bridge runs as a "connected device" service, as Android 14+ asks.
- **Rain radar** (the last two hours around your weather location). The monitor's brightness can follow the room's light. Media remote: playback position with seeking, album art, app icons.
- GitHub: a contributions calendar layout. Stocks: Korean and Taiwanese symbols, Yahoo as an optional source. Agenda and Next up can open an event's own page on the computer (an option). Control Deck: hold the emergency buttons to activate them (an option). OBS mixer: choose and order the sources.
- Settings: a Mirror with scrcpy button and thick sliders (an option). Calendar series with added dates (RDATE) and floating end times read right.

## 0.32.0
- **Huawei phones**: waking the panel now opens a swipe lock that ignores Android's own unlock command. The panel also starts again on its own when the WebView loses the graphics chip.
- **Metrics**: CPU details widget, disk temperature, disk read and write speed, any LibreHardwareMonitor sensor, FPS from RivaTuner (RTSS).
- **Cameras**: find an ONVIF camera on the network and pick its stream (from the settings); less delay on the live picture.
- **Mail**: the latest unread senders and subjects (an option), and a rule for unread mail from a sender.
- Now playing: Kodi (off by default), which apps count, a button size; Smart Stack shows it only while something plays. Synced lyrics from your own .lrc files or LRCLIB server. Plex queue player buttons.
- **Lights widget**: Philips Hue, Elgato lights and OpenRGB (switching and sliders only if you allow it). **Task board**: Jira Cloud and Linear (read-only), Microsoft To Do tasks can be ticked if you allow it. **Device batteries**: SteelSeries, Logitech headsets, other Android phones.
- Macros: repeat steps, and conditions on the app in front, microphone, camera, time and OBS. Rules can run on chosen phones only. Settings can be searched. Proxmox VE as a NAS widget server, Sonos in Now playing, Streamer.bot actions in the Control Deck.
- Stricter checks of local, USB and pairing connections; a browser can be paired as view only.
- Wi-Fi ADB pairing with a QR code. Notifications: message only or vibration only. E-ink: high contrast. A Summary layout for AI sessions; tapping a session brings its window to the front.

## 0.31.0
- **A lighter, faster panel**: it starts in a third of the time on a slow phone, uses about a third of the memory, and a changed setting rebuilds only the widgets it touches. Pings, quotas, GitHub and GPU counters are read only while something shows them.
- **Shortcut folders**: a key can open a folder of other keys.
- **Task board**: Microsoft To Do and the task lists of your GitHub issues (ticking one from the phone is an option, off by default).
- **Internet box widget** (Freebox), **Synology** in the NAS widget, Docker icons for Unraid, an unread count for notifications (also on the page dots and the night screen), spoken notifications (off by default).
- Weather can follow the phone's location (asks for the permission only when you turn it on). Phone battery: time left or until full. Media remote follows the active player.
- Rules: conditions on the window title, the website in front and the music playing. LCD protection swaps the widgets of the open page every ten minutes.
- Agent updates swap the files all or nothing; a command still running ends with the agent; a config.json that cannot be read is kept, not lost.
- Screen readers: every settings control and the player have names. Korean and Spanish reviewed.

## 0.30.0
- **Calls on the panel**: when an app rings over the panel, its call screen opens (an option on the phone).
- NAS widget: clearer TrueNAS and Unraid cards, sized to the tile. AI quotas: StepFun Step Plan, Codex Enterprise monthly limit, single accounts can be hidden.
- Audio outputs can be left out of the Control Deck widgets. A Vibrate on page wrap setting. Google calendar feeds larger than 8 MB load.
- Linux: the USB panel follows the computer's lock and screen power; screens turn off on Hyprland.

## 0.29.0
- **Prompts waiting on your other computers**: a phone paired with several computers shows how many approval cards wait on the others, with a Switch button; Claude Code prompts keep waiting while the phone is away.
- **Notification badges** on Apps (this device), as a dot or a count (off until you turn them on).
- Message banners: size, text size and colours. Hardware temperatures can use a different unit from the weather. A separate rotation time per page. Photo backgrounds: fit and position. A remaining-quota option on AI quotas and Quota ring.
- Home Assistant reads only the entities your widgets use. The Android app shows the agent's version beside its own when they differ.
- Pet: a screen-face look. Clock: a narrow card keeps the whole date and weather.

## 0.28.0
- **Fixed a crash on Mali-G76 GPUs** (Huawei P40 and similar) when opening the Shortcuts page.
- **NAS widget**: a server type, with **Unraid** next to TrueNAS (read-only).
- **Minimize the panel**: an entry in the app overview and an optional corner button. A long press on an app (Apps on this device) opens its App info.
- World clocks: search a city and reorder them in Settings. Rules: "a session's turn ends" for every coding agent. Extra Claude Code folders can hide their quota card. Reply cards with choices have a Skip button.
- Live streams and the panel start faster and no longer stop when one read hangs; the French interface was reviewed.

## 0.27.0
- **Situation room**: a widget and page template for **Proxmox VE** (nodes, guests, storage), **Zabbix** (open problems by severity; acknowledge one with a long press when the widget allows it) and **Veeam Backup & Replication** (jobs and their last result). Servers are added in Settings › Shortcuts › Situation room with a read-only token; self-signed certificates are pinned after you check their fingerprint. Tokens never leave the computer.
- **Webhook actions from the settings page**: add, edit, test and remove the actions behind `builtin:webhook` buttons (n8n, Home Assistant, Make…) without editing `beardeck-feeds.json`, and put a button on the deck with one click.
- **Ask AI by voice**: a microphone button with the phone's speech recognizer, and the answer read aloud (an option) for spoken questions. Works with Claude, ChatGPT and Hermes.

## 0.26.0
- **Security**: a phone on the USB cable is used only after you click **Trust** for it in the settings page (a banner shows it until you do); on Windows and Linux, programs of other accounts can no longer reach the local port; only the phone itself, with its key, can say it is connected.
- **Control the computer from its screen** in the Camera widget, with a Keys row (shortcuts and held modifiers); a **Numpad** widget; a **TrueNAS** widget and page template.
- A Bluetooth headset microphone as the phone mic; output selection per app in the mixer; fullscreen video in web page widgets; an optional click on every tap.
- **Translations** can be corrected in Settings › System › Translations, and the phones show the corrections.
- GitHub Copilot sessions and quotas (opt-in), dual-ring quota layouts, processes grouped by app, approval card text size, night-screen text colour, four lyric styles, a New Year fireworks show.

## 0.25.0
- **Font choice**: System, Rounded, Serif or Mono in Settings › Display; with Honey Glass the System choice keeps Inter.
- **Three quiet themes**: Umber, Slate and Paper, next to Honey Glass.
- **Turn pages by swiping** (Off, Short, Normal, Long), a **Weather** page template, disk used and the computer battery as metrics, a per-widget option to hide the Agenda end time.
- Notifications widget: swipe one away, tap to read it. Rules for people joining or leaving a Discord voice channel.
- The panel now follows the phone's rotation lock; one key turns the computer screens off and on (Windows).
- Linux: listen to PC audio natively with PipeWire.

## 0.24.0
- **Claude Code on other machines**: approvals and reply cards from Claude Code running on another computer, one named key per machine (off until you add one).
- **Resize cards on the phone**: a switch in Settings › Display, then drag a card's corner (off by default).
- **Album art tint**: Vivid and Immersive levels with the cover's colours, a level per page.
- Widgets that hide when they have nothing to show (Lyrics, Notifications, Agenda, Next up, AI sessions); the sung lyric line in the media widget; live FPS and play time in Games; an optional Agenda countdown; a rounded-tile icon style for keys.
- Quota conditions in rules (low quota, error, stale data); Kimi for Coding, OpenCode Go and extra Codex profiles; Kiro sessions; Logitech device batteries; sub pages folded in the page list.

## 0.23.1
- The 0.23.0 build stopped on a name that the BearDeck rename makes ambiguous; fixed, nothing else changes.

## 0.23.0
- **Browser panel** (off by default): open the panel in any browser over Wi-Fi or Tailscale, paired with a code from Settings, and add it to the home screen.
- **Plugins** (stage 1–3): install, review and remove plugin widgets in Settings; a plugin runs only once you approve its files.
- **Sub pages**: a key can open a page with the controls of its app. **Pages in a ring**, mouse-wheel page turns, fade or zoom between pages, own page-button titles.
- **Now playing**: pick and resume the phone's media players, optional skip buttons, a Show volume option.
- **Settings**: a setup guide for new installs, a better widget list (search, categories, recently used, drag onto the canvas), the layout canvas first.
- Rules read as a sentence, with calendar-event and phone-battery conditions; a Second brain page template; a blinking colon for the Clock; OpenCode sessions; CPU temperature from MSI Afterburner; standby for Wi-Fi panels; local MCP clients can ask a question on the phone (Windows).

## 0.22.1
- The 0.22.0 Android build stopped on a check for Android 5 (opening a Social message); fixed, nothing else changes.

## 0.22.0
- **Social widget**: **Muse** (Meta's AI agent) joins WhatsApp, Messenger, Instagram, Facebook and TikTok; tap a message to open that conversation; messages with Android's Reply button can be answered from the panel (type or dictate with the keyboard's microphone), only when you press Send.

## 0.21.0
- **Hermes**: Hermes Agent sessions in the AI sessions widget, a **Hermes office** widget (gateway, your profiles as agents, kanban) and a Hermes page template, beside Ask AI.
- New widgets: **Mail** (unread count of IMAP accounts, with a "there is unread mail" rule), **Gitea** (review requests, your pull requests, notifications), **Jellyfin**, the **phone's music queue**, Home Assistant **voice commands** (Tap to Talk), lyrics, pets; OpenCode, Cline, MiniMax and more in the AI providers; central-bank exchange rates; network speed units; a music visualizer page.
- **Light, dark or follow the system** for the settings page and a **System** panel theme; Honey Glass follows the same switch.
- Each phone now has its own identity: phones can be blocked one by one, USB and Wi-Fi phones are told apart.
- Camera widget: tap to enlarge one camera, a browser tab as a camera (opt-in).
- Lighter on the computer: fewer idle checks of adb, the GPU and the network counters.

## 0.20.2
- Fix: the **Ask AI** widget filled the panel with errors (`m.def.needs is not iterable`) and stopped the page's other widgets from updating, like the Pen pad before 0.19.1. The release check now refuses any widget built this way.

## 0.20.1
- The website in Honey Glass for real (the 0.18.0 version missed it): new title and description, line icons instead of emoji, new cards for meetings and for Home/Work/Play profiles, Ask AI with Hermes in the AI card, honey links.

## 0.20.0
- New: **Task board** (Trello cards, read-only, and a "a Trello card is due" rule), **Computer time** (time per app today and over 7 days, off until switched on), a **Depth** theme beside Honey Glass, full artwork in Now Playing, an initial value for Pushed value widgets, a minimum scale for network charts, the crop of a page picture and of the wallpaper, a configurable OLED pixel shift, the vibration when an AI session finishes.
- Lighter on the computer: the GPU is read only while something shows it; USB phones are followed as they come and go; the configuration file is checked less often.
- Fixes: the play/pause state no longer flickers after a tap; Revert in Settings also brings back a removed picture; missing Settings icons are back.

## 0.19.1
- Fix: a page with the **Pen pad** widget filled the panel with errors (`m.def.needs is not iterable`) and stopped the other widgets on the page from updating.

## 0.19.0
- **Hermes Agent** in the Ask AI widget: ask the Hermes Agent running on your computer, with its tools, memory and skills, through its local API server (`127.0.0.1`, port 8642 or your own). Set the key and port in Settings › Shortcuts › Ask AI.

## 0.18.1
- The settings page on the PC in Honey Glass too: ink and honey in dark mode, paper and amber in light mode (it follows the system), rounder cards, pill buttons, a honey mark on the open section.

## 0.18.0
- **Honey Glass**, BearDeck's own look: dark glass cards with a honey glow, or a light paper version; Inter type with bold, tight numbers; honey accent and toggles. It becomes the theme of new installs and of anyone still on the stock theme; a theme you picked is kept. Settings › Display › Theme switches between Honey Glass, Honey Glass light and the others.
- New website and README look: Honey Glass colours and type, fresh screenshots, banner and social preview; the live demo runs in Honey Glass.

## 0.17.0
- New: Neumorphism theme, the computer's screen in a Camera widget, Apps page for the device, Equalizer, Websites and Clipboard widgets, a mute-only Microphone layout, steadier update downloads, Open on phone for chosen phones.
- A built-in **OctoPrint printer** widget (local printers, read-only, set up in *Connections*) now sits beside the BearDeck one, which is renamed **OctoPrint remote & controls** (remote printers, webcam, pause/resume/cancel); pages that used it are moved over automatically.

## 0.16.1
- Android app targets Android 16 (API 36), as Google Play requires for new apps.
- The release also builds a signed **app bundle (.aab)** for the Google Play Console, as the `play-bundle` artifact of the workflow run (kept 7 days, not in the public release).

## 0.16.0
- **OctoPrint** widget: OctoPi or any OctoPrint the computer reaches (remote over https too): progress, time left, finish time, temperatures, webcam, pause/resume and hold-to-cancel. Printers and keys in *Shortcuts › OctoPrint printers*.
- **Social** widget: TikTok, Instagram, Facebook, Messenger and WhatsApp notifications (count and latest messages) from the apps installed on the device showing it; nothing leaves the device. Switch in *General*.
- **Pen pad** widget: a tablet's pen draws and signs on Windows as a real pen, with pressure and eraser.
- **Phone cam** button: opens Windows 11's Mobile devices page, where a phone or tablet becomes the webcam.

## 0.15.1
- From upstream (68 changes): Bambu Lab and Klipper printer widgets, GitHub stars, Discord Quick View and Ping Ticker, Next alarm, automatic page rotation, a high-contrast white theme and an optional E-ink mode, a night-screen flashlight, USB plug/unplug reminders in Battery care, a source picker in Media remote, a "calendar event starts in N minutes" rule, month paging in Calendar, and many fixes.
- Security from upstream: API keys and tokens no longer appear in plain reads of the settings; the phone app's data (with the keys to your computers) is left out of Android cloud backups and device transfers.

## 0.15.0
- **Ask AI**: a widget that asks Claude (Anthropic API) or ChatGPT (OpenAI API) and shows the answer, with follow-up questions and *New chat*. The API keys are entered in *Shortcuts › Ask AI*, stay on the computer and never reach the phone; at most 60 questions an hour per assistant.

## 0.14.0
- **Claude Code tasks**: save a name, a folder and a prompt in *Shortcuts*; start and stop them from the phone (**Build and test**, now with Stop and the answer) and a new **Claude Code** page template.
- **Join**: the **Next up** widget opens the meeting's Teams, Meet or Zoom link on the computer, from 15 minutes before; it is also on the **Teams & Meet** template.
- **Lock when you leave**: optional, locks the computer when no phone has been connected for a while.
- Fix: the **Profiles** widget could not switch profiles (wrong address).

## 0.13.1
- From upstream: **Slack** widget (unread mentions and direct messages; the token stays on the computer), **Show humidity** in Weather, an **Align** option in Now Playing, choice of the Windows output for *Listen to PC audio*, Claude Code hooks inside **WSL** (off by default), the phone app installed only for the Android user on the screen, and a grouped settings index.

## 0.13.0
- **Profiles**: save the shown pages, theme, brightness and notifications as a profile (Home, Work, Gaming…) in *Pages › Profiles*, and switch from there or with the new **Profiles** widget on the phone. Changes made while a profile is active stay in it.
- **Screen brightness**: a fixed level in *Display* (0 = the phone's own setting), part of the profile.
- Fix: the general Shortcuts page now really leaves out the built-in Teams/Meet buttons (the phone was not told which ones they are).

## 0.12.4
- The settings page also answers at **http://beardeck.localhost:8765**, and the tray icon opens it there. Browsers send every `.localhost` name to the computer itself, so nothing needs configuring and the protection against other websites stays as it was.
- The built-in Teams/Meet buttons no longer fill the general **Shortcuts** page: they appear only on pages that pick them, such as the **Teams & Meet** template.

## 0.12.3
- **Teams & Meet** page: a row per app with short labels. New buttons: raise hand and leave for both, captions for Meet. Configurations that already had the buttons get the new ones and the shorter labels (labels you changed are kept).
- **Meeting timer** starts by itself when the microphone or camera is in use and stops a minute after the meeting ends (option *Start and stop with the meeting*, on by default).
- **Meeting profiles** no longer repeats the Teams/Meet buttons shown in **Meeting controls**; there they are named with the app (Teams Mic, Meet Mic…).
- Italian: "Off air" reads *Fuori onda*.

## 0.12.2
- The **Meeting controls** and **Meeting profiles** widgets now show the Teams and Meet microphone, camera and share buttons right away, with nothing to assign in the Control Deck settings.

## 0.12.1
- The Teams and Google Meet buttons now ship with BearDeck: they are added once to every configuration, new or existing, and the settings offer two page templates, **Teams & Meet** and **Teams status** (*Pages › New page*). No file to import or JSON to edit. Deleted buttons stay deleted.

## 0.12.0
- **Teams and Google Meet**: ready-made *Meetings* and *Teams status* pages with buttons for microphone, camera and screen sharing, microphone and speaker selection, and the mic/camera indicators. See *Connect your apps › Teams and Google Meet*.
- New macro steps `window:<title>` (bring a window forward by its title; the macro stops before pressing any key when no such window is open) and `back` (return to the previous window), so meeting hotkeys never land in the wrong window or browser tab.
- New shortcut `builtin:webhook`: POSTs an action defined in `beardeck-feeds.json` (secret in a header, HTTPS only, no redirects) and refreshes the feeds right after. Used for the Teams status through n8n and Microsoft Graph; works with any webhook.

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
