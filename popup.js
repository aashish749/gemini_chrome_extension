// popup.js

document.getElementById("w-def").addEventListener("click", () => {
  adjustPanelScale("100%", "0px");
});

document.getElementById("w-half").addEventListener("click", () => {
  // Scales content view so you can slide the sidebar frame to look wider or thinner
  adjustPanelScale("100vw", "0px");
});

document.getElementById("w-wide").addEventListener("click", () => {
  adjustPanelScale("150vw", "0px");
});

function adjustPanelScale(targetWidth, marginPadding) {
  const viewContainer = document.querySelector(".webview-container");
  if (viewContainer) {
    viewContainer.style.width = targetWidth;
    viewContainer.style.marginRight = marginPadding;
  }
}
