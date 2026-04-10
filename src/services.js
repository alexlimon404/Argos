/**
 * Argos — OSINT service registry.
 *
 * Each category maps to an object whose keys are human-readable service names
 * and values are URL templates.  The placeholder `{q}` is replaced at runtime
 * with the sanitised artifact.
 */

export const SERVICES = {

  // ── IP address (v4) ─────────────────────────────────────────────────
  ip: {
    "AbuseIPDB":        "https://www.abuseipdb.com/check/{q}",
    "Shodan":           "https://www.shodan.io/host/{q}",
    "Censys":           "https://search.censys.io/hosts/{q}",
    "VirusTotal":       "https://www.virustotal.com/gui/ip-address/{q}",
    "GreyNoise":        "https://viz.greynoise.io/ip/{q}",
    "IPinfo":           "https://ipinfo.io/{q}",
    "BGP.tools":        "https://bgp.tools/prefix/{q}",
    "ThreatBook":       "https://threatbook.io/ip/{q}",
    "AlienVault OTX":   "https://otx.alienvault.com/indicator/ip/{q}",
    "HackerTarget":     "https://api.hackertarget.com/reverseiplookup/?q={q}",
    "DNSlytics":        "https://dnslytics.com/ip/{q}",
    "Tor Relay":        "https://metrics.torproject.org/rs.html#search/{q}",
    "IPVoid":           "https://www.ipvoid.com/ip-blacklist-check/?ip={q}",
  },

  // ── IP address (v6) ─────────────────────────────────────────────────
  ipv6: {
    "DNSlytics IPv6":   "https://dnslytics.com/ipv6/{q}",
    "Shodan IPv6":      "https://www.shodan.io/host/{q}",
    "IPinfo IPv6":      "https://ipinfo.io/{q}",
  },

  // ── Domain ──────────────────────────────────────────────────────────
  domain: {
    "VirusTotal":       "https://www.virustotal.com/gui/domain/{q}",
    "Shodan":           "https://www.shodan.io/search?query=hostname%3A{q}",
    "Censys":           "https://search.censys.io/search?resource=hosts&q={q}",
    "SecurityTrails":   "https://securitytrails.com/domain/{q}/dns",
    "crt.sh":           "https://crt.sh/?q=%25.{q}",
    "DNSDumpster":      "https://dnsdumpster.com/?q={q}",
    "AlienVault OTX":   "https://otx.alienvault.com/indicator/domain/{q}",
    "URLhaus":          "https://urlhaus.abuse.ch/browse.php?search={q}",
    "ViewDNS":          "https://viewdns.info/reverseip/?host={q}&t=1",
    "Whois DomainTools":"https://whois.domaintools.com/{q}",
    "MXToolbox":        "https://mxtoolbox.com/SuperTool.aspx?action=dns%3A{q}&run=toolpage",
    "BuiltWith":        "https://builtwith.com/{q}",
    "Netcraft":         "https://sitereport.netcraft.com/?url={q}",
  },

  // ── Whois ───────────────────────────────────────────────────────────
  whois: {
    "DomainTools":      "https://whois.domaintools.com/{q}",
    "Whois.com":        "https://www.whois.com/whois/{q}",
    "SecurityTrails":   "https://securitytrails.com/domain/{q}/whois",
    "ViewDNS Whois":    "https://viewdns.info/whois/?domain={q}",
  },

  // ── ASN ─────────────────────────────────────────────────────────────
  asn: {
    "BGP.tools":        "https://bgp.tools/as/{q}",
    "DNSlytics ASN":    "https://dnslytics.com/bgp/as{q}",
    "HE BGP":           "https://bgp.he.net/AS{q}",
  },

  // ── URL ─────────────────────────────────────────────────────────────
  url: {
    "URLscan":          "https://urlscan.io/search/#{q}",
    "Wayback Machine":  "https://web.archive.org/web/*/{q}",
    "Check-Host":       "https://check-host.net/check-http?host={q}",
    "URLhaus":          "https://urlhaus.abuse.ch/browse.php?search={q}",
    "ANY.RUN":          "https://any.run/report/{q}",
  },

  // ── SSL / TLS certificates ──────────────────────────────────────────
  certificate: {
    "crt.sh":           "https://crt.sh/?q={q}",
    "Censys Certs":     "https://search.censys.io/certificates?q={q}",
    "SSL Labs":         "https://www.ssllabs.com/ssltest/analyze.html?d={q}",
    "SecurityHeaders":  "https://securityheaders.com/?q={q}&followRedirects=on",
  },

  // ── Hashes (MD5 / SHA-1 / SHA-256) ─────────────────────────────────
  hash: {
    "VirusTotal":       "https://www.virustotal.com/gui/search/{q}",
    "Hybrid Analysis":  "https://www.hybrid-analysis.com/search?query={q}",
    "MalwareBazaar":    "https://bazaar.abuse.ch/browse.php?search={q}",
    "MalShare":         "https://malshare.com/search.php?query={q}",
    "AlienVault OTX":   "https://otx.alienvault.com/indicator/file/{q}",
    "Triage":           "https://tria.ge/s?q={q}",
    "JoeSandbox":       "https://www.joesandbox.com/search?q={q}",
  },

  // ── CVE / Vulnerabilities ──────────────────────────────────────────
  vuln: {
    "NVD":              "https://nvd.nist.gov/vuln/detail/{q}",
    "MITRE CVE":        "https://www.cve.org/CVERecord?id={q}",
    "CIRCL CVE":        "https://cve.circl.lu/cve/{q}",
    "Exploit-DB":       "https://www.exploit-db.com/search?cve={q}",
    "Sploitus":         "https://sploitus.com/?query={q}",
    "Vulmon":           "https://vulmon.com/vulnerabilitydetails?qid={q}",
    "Vulners":          "https://vulners.com/search?query={q}",
    "AttackerKB":       "https://attackerkb.com/search?q={q}",
  },

  // ── Email ───────────────────────────────────────────────────────────
  email: {
    "Have I Been Pwned": "https://haveibeenpwned.com/account/{q}",
    "Hunter.io":        "https://hunter.io/email-verifier/{q}",
    "EmailRep":         "https://emailrep.io/{q}",
    "Epieos":           "https://epieos.com/?q={q}&t=email",
    "IntelX":           "https://intelx.io/?s={q}",
  },

  // ── Social / Username ──────────────────────────────────────────────
  social: {
    "GitHub":           "https://github.com/{q}",
    "X (Twitter)":      "https://x.com/{q}",
    "Reddit":           "https://www.reddit.com/user/{q}",
    "LinkedIn":         "https://www.linkedin.com/in/{q}",
    "Instagram":        "https://www.instagram.com/{q}/",
    "Facebook":         "https://www.facebook.com/{q}",
    "Keybase":          "https://keybase.io/{q}",
    "Telegram":         "https://t.me/{q}",
    "WhatsMyName":      "https://whatsmyname.app/?q={q}",
  },

  // ── Threat intelligence ────────────────────────────────────────────
  threatintel: {
    "IntelX":           "https://intelx.io/?s={q}",
    "Pulsedive":        "https://pulsedive.com/indicator/?ioc={q}",
    "ThreatFox":        "https://threatfox.abuse.ch/browse.php?search=ioc%3A{q}",
    "OTX AlienVault":   "https://otx.alienvault.com/indicator/ip/{q}",
    "Cisco Talos":      "https://talosintelligence.com/reputation_center/lookup?search={q}",
  },
};

/**
 * Human-readable category labels for the context menu.
 */
export const CATEGORY_LABELS = {
  ip:          "IP Address",
  ipv6:        "IPv6 Address",
  domain:      "Domain",
  whois:       "WHOIS",
  asn:         "ASN",
  url:         "URL",
  certificate: "SSL / Certificate",
  hash:        "Hash (MD5/SHA)",
  vuln:        "CVE / Vulnerability",
  email:       "Email",
  social:      "Username / Social",
  threatintel: "Threat Intel",
};
