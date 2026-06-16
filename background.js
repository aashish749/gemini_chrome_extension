// Keep track of open side panels per window
const openPanels = new Set();

chrome.action.onClicked.addListener(async (tab) => {
  const windowId = tab.windowId;

  if (openPanels.has(windowId)) {
    // If it's already open, close it
    await chrome.sidePanel.setOptions({ windowId, enabled: false });
    // Instantly re-enable it so it can be opened next time
    await chrome.sidePanel.setOptions({ windowId, enabled: true });
    openPanels.delete(windowId);
  } else {
    // If it's closed, open it
    await chrome.sidePanel.open({ windowId });
    openPanels.add(windowId);
  }
});

// Clean up our tracker if the user closes the sidebar manually
chrome.tabs.onActivated.addListener(() => {
  // Optional safety sync, but keeping it simple as requested
});

// Strips out Gemini's framing block restrictions in real-time
const RULES = [
  {
    id: 1,
    priority: 1,
    action: {
      type: "modifyHeaders",
      responseHeaders: [
        { header: "x-frame-options", operation: "remove" },
        { header: "content-security-policy", operation: "remove" },
      ],
    },
    condition: {
      urlFilter: "||google.com",
      resourceTypes: ["sub_frame"],
    },
  },
];

chrome.runtime.onInstalled.addListener(() => {
  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1],
    addRules: RULES,
  });
});
