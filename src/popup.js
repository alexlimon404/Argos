/**
 * Argos — popup UI logic.
 */

import { SERVICES, CATEGORY_LABELS } from "./services.js";

const categoryEl = document.getElementById("category");
const serviceEl  = document.getElementById("service");
const artifactEl = document.getElementById("artifact");
const searchBtn  = document.getElementById("search-btn");
const chipsEl    = document.getElementById("quick-chips");

/* ── populate category dropdown ──────────────────────────────────── */

for (const [key, label] of Object.entries(CATEGORY_LABELS)) {
  const opt = document.createElement("option");
  opt.value = key;
  opt.textContent = label;
  categoryEl.appendChild(opt);
}

function populateServices() {
  serviceEl.innerHTML = "";
  const cat = categoryEl.value;
  const services = SERVICES[cat] || {};
  for (const name of Object.keys(services)) {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    serviceEl.appendChild(opt);
  }
}

categoryEl.addEventListener("change", populateServices);
populateServices();

/* ── search action ───────────────────────────────────────────────── */

function doSearch() {
  const artifact = artifactEl.value.trim();
  if (!artifact) { artifactEl.focus(); return; }

  const template = SERVICES[categoryEl.value]?.[serviceEl.value];
  if (!template) return;

  const url = template.replace("{q}", encodeURIComponent(artifact));
  chrome.tabs.create({ url });
}

searchBtn.addEventListener("click", doSearch);
artifactEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") doSearch();
});

/* ── quick-action chips ──────────────────────────────────────────── */

const QUICK = [
  { label: "VirusTotal",    cat: "ip",     svc: "VirusTotal" },
  { label: "Shodan",        cat: "ip",     svc: "Shodan" },
  { label: "NVD",           cat: "vuln",   svc: "NVD" },
  { label: "crt.sh",        cat: "certificate", svc: "crt.sh" },
  { label: "URLscan",       cat: "url",    svc: "URLscan" },
  { label: "HIBP",          cat: "email",  svc: "Have I Been Pwned" },
  { label: "Wayback",       cat: "url",    svc: "Wayback Machine" },
];

for (const q of QUICK) {
  const chip = document.createElement("a");
  chip.className = "chip";
  chip.textContent = q.label;
  chip.href = "#";
  chip.addEventListener("click", (e) => {
    e.preventDefault();
    categoryEl.value = q.cat;
    populateServices();
    serviceEl.value = q.svc;

    const artifact = artifactEl.value.trim();
    if (artifact) doSearch();
    else artifactEl.focus();
  });
  chipsEl.appendChild(chip);
}
