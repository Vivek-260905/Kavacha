/**
 * Kavach Content Script for WhatsApp Web
 * Detects new message bubbles and sends them to the Kavach API for scanning.
 */

console.log("🛡️ Kavach Shield Active on WhatsApp Web");

const BACKEND_URL = "http://localhost:5000/api/analyze/message";
let isScanningEnabled = true;

// MutationObserver to watch for new message bubbles
const observer = new MutationObserver((mutations) => {
  if (!isScanningEnabled) return;

  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (node.nodeType === 1) { // Element node
        // WhatsApp Web often uses .selectable-text or .copyable-text
        // We look for any span or div with selectable text
        const textElements = node.querySelectorAll(".selectable-text, .copyable-text");
        
        textElements.forEach(el => {
          const text = el.textContent.trim();
          if (text.length > 5 && !el.dataset.kavachScanned) {
            console.log("🔍 Kavach found message to scan:", text.substring(0, 30) + "...");
            el.dataset.kavachScanned = "true";
            scanMessage(text, el);
          }
        });

        // Also check if the node itself is a text element (sometimes happens on single line messages)
        if (node.classList && (node.classList.contains('selectable-text') || node.classList.contains('copyable-text'))) {
            const text = node.textContent.trim();
            if (text.length > 5 && !node.dataset.kavachScanned) {
                console.log("🔍 Kavach found direct message node:", text.substring(0, 30) + "...");
                node.dataset.kavachScanned = "true";
                scanMessage(text, node);
            }
        }
      }
    }
  }
});

// Start observing the chat body
const chatBody = document.body;
observer.observe(chatBody, { childList: true, subtree: true });

async function scanMessage(text, element) {
  try {
    const response = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });

    const result = await response.json();
    
    if (result.success && (result.data.riskLevel === 'scam' || result.data.riskLevel === 'suspicious')) {
      applyAlert(element, result.data);
    }
  } catch (error) {
    console.error("Kavach Shield Error:", error);
  }
}

function applyAlert(element, data) {
  const isScam = data.riskLevel === 'scam';
  const color = isScam ? "#ff4d4d" : "#ffcc00";
  const label = isScam ? "🚨 SCAM DETECTED" : "⚠️ SUSPICIOUS";

  // Find the parent bubble to highlight
  const bubble = element.closest(".copyable-text") || element;
  
  // Apply a glowing border and shadow
  bubble.style.border = `2px solid ${color}`;
  bubble.style.borderRadius = "8px";
  bubble.style.boxShadow = `0 0 10px ${color}`;
  bubble.style.position = "relative";
  bubble.style.transition = "all 0.3s ease";

  // Add a small warning label
  const warning = document.createElement("div");
  warning.textContent = `${label}: ${data.explanation}`;
  warning.style.fontSize = "10px";
  warning.style.fontWeight = "bold";
  warning.style.color = "white";
  warning.style.backgroundColor = color;
  warning.style.padding = "2px 6px";
  warning.style.borderRadius = "4px";
  warning.style.marginTop = "4px";
  warning.style.width = "fit-content";
  
  bubble.appendChild(warning);
}
