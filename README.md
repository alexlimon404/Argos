# Argos

**OSINT reconnaissance toolkit** — a browser extension that lets you search IPs, domains, hashes, CVEs, emails, and usernames across 50+ threat-intelligence platforms directly from any web page.

## Features

- **Context-menu integration** — highlight any indicator on a page, right-click, and search it instantly
- **Popup quick-search** — open the toolbar popup to manually enter an artifact and choose a service
- **12 artifact categories**: IP (v4/v6), Domain, WHOIS, ASN, URL, SSL/Certificate, Hash, CVE, Email, Username/Social, Threat Intel
- **50+ services** including VirusTotal, Shodan, Censys, GreyNoise, AbuseIPDB, SecurityTrails, crt.sh, Have I Been Pwned, NVD, Hybrid Analysis, and more
- **Defang support** — automatically converts `hxxp`, `[.]`, `[:]` notation back to real indicators
- **Manifest V3** — built on the modern extension platform
- **Zero permissions beyond `contextMenus`** — no access to your browsing data

## Installation

### Chrome / Chromium / Edge / Brave

1. Clone or download this repository
2. Open `chrome://extensions/`
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select the `Argos` folder

### Firefox

1. Open `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on...**
3. Select the `manifest.json` file from the `Argos` folder

> For permanent Firefox installation, the extension needs to be signed via [AMO](https://addons.mozilla.org/).

## Usage

### Context menu

1. Select any text (IP address, domain, hash, CVE ID, email, username, URL)
2. Right-click → **Argos OSINT** → choose a category → choose a service
3. A new tab opens with the search results

### Popup

1. Click the Argos icon in the toolbar
2. Enter an artifact in the search field
3. Choose a category and service from the dropdowns
4. Click **Search** or press **Enter**

## Supported services

| Category | Services |
|----------|----------|
| IP Address | AbuseIPDB, Shodan, Censys, VirusTotal, GreyNoise, IPinfo, BGP.tools, ThreatBook, AlienVault OTX, HackerTarget, DNSlytics, Tor Relay, IPVoid |
| IPv6 | DNSlytics, Shodan, IPinfo |
| Domain | VirusTotal, Shodan, Censys, SecurityTrails, crt.sh, DNSDumpster, AlienVault OTX, URLhaus, ViewDNS, DomainTools, MXToolbox, BuiltWith, Netcraft |
| WHOIS | DomainTools, Whois.com, SecurityTrails, ViewDNS |
| ASN | BGP.tools, DNSlytics, HE BGP |
| URL | URLscan, Wayback Machine, Google Cache, Check-Host, URLhaus, ANY.RUN |
| Certificate | crt.sh, Censys, SSL Labs, SecurityHeaders |
| Hash | VirusTotal, Hybrid Analysis, MalwareBazaar, MalShare, AlienVault OTX, Triage, JoeSandbox |
| CVE | NVD, MITRE, CIRCL, Exploit-DB, Sploitus, Vulmon, Vulners, AttackerKB |
| Email | Have I Been Pwned, Hunter.io, EmailRep, Epieos, IntelX |
| Social | GitHub, X (Twitter), Reddit, LinkedIn, Instagram, Facebook, Keybase, Telegram, WhatsMyName |
| Threat Intel | IntelX, Pulsedive, ThreatFox, AlienVault OTX, Cisco Talos |

## Project structure

```
Argos/
  manifest.json          # Extension manifest (V3)
  icons/                 # Extension icons
  src/
    background.js        # Service worker — context menu logic
    services.js          # Service registry (all URLs and categories)
    popup.html           # Toolbar popup UI
    popup.css            # Popup styles
    popup.js             # Popup logic
```

## License

MIT
