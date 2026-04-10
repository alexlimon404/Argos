/**
 * Argos — OSINT context-menu service worker (Manifest V3).
 *
 * Right-click any selected text or link on a page and search it across 50+
 * threat-intelligence, reconnaissance, and social-media platforms.
 */

import { SERVICES, CATEGORY_LABELS } from "./services.js";

/* ── helpers ─────────────────────────────────────────────────────────── */

/**
 * Defang → refang: convert analyst-safe notation back to real indicators.
 *   [.]  → .
 *   [:]  → :
 *   hxxp → http
 */
function refang(raw) {
  return raw
    .replace(/\[(\.)]/g, "$1")
    .replace(/\[(:)]/g, "$1")
    .replace(/hxxps?/gi, (m) => m.replace(/xx/i, "tt"));
}

/**
 * Return artifact string from the context-menu event.
 * Priority: selected text > link URL host > page URL.
 */
function extractArtifact(info) {
  if (info.selectionText) return refang(info.selectionText.trim());
  if (info.linkUrl) {
    try { return new URL(info.linkUrl).hostname; } catch { /* fall through */ }
    return info.linkUrl;
  }
  return "";
}

/**
 * Build the target URL by replacing `{q}` with the (encoded) artifact.
 */
function buildUrl(template, artifact) {
  return template.replace("{q}", encodeURIComponent(artifact));
}

/* ── context-menu construction ───────────────────────────────────────── */

function createMenus() {
  chrome.contextMenus.removeAll(() => {
    // Root item
    chrome.contextMenus.create({
      id: "argos-root",
      title: "Argos OSINT",
      contexts: ["selection", "link"],
    });

    for (const [category, services] of Object.entries(SERVICES)) {
      const label = CATEGORY_LABELS[category] || category;

      // Category sub-menu
      chrome.contextMenus.create({
        id: `argos-${category}`,
        parentId: "argos-root",
        title: label,
        contexts: ["selection", "link"],
      });

      // Individual service items
      for (const serviceName of Object.keys(services)) {
        chrome.contextMenus.create({
          id: `argos-${category}--${serviceName}`,
          parentId: `argos-${category}`,
          title: serviceName,
          contexts: ["selection", "link"],
        });
      }
    }
  });
}

// Rebuild menus when the extension is installed / updated.
chrome.runtime.onInstalled.addListener(createMenus);

/* ── click handler ───────────────────────────────────────────────────── */

chrome.contextMenus.onClicked.addListener((info, tab) => {
  const artifact = extractArtifact(info);
  if (!artifact) return;

  // Parse the menu-item id:  "argos-<category>--<serviceName>"
  const id = info.menuItemId;
  if (typeof id !== "string" || !id.startsWith("argos-")) return;

  const separatorIdx = id.indexOf("--");
  if (separatorIdx === -1) return; // clicked on a parent — ignore

  const category = id.slice(6, separatorIdx); // strip "argos-"
  const serviceName = id.slice(separatorIdx + 2);

  const template = SERVICES[category]?.[serviceName];
  if (!template) return;

  const url = buildUrl(template, artifact);
  chrome.tabs.create({ url, index: (tab?.index ?? 0) + 1 });
});
