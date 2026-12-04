const preview = document.querySelector("#color-preview");
const hexCode = document.querySelector("#hex-code");
const generateButton = document.querySelector("#generate-button");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");

function generateColor() {
  const characters = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    color += characters[randomIndex];
  }

  preview.style.backgroundColor = color;
  hexCode.textContent = color;
  copyStatus.textContent = "";
}

generateButton.addEventListener("click", generateColor);

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(hexCode.textContent);
    copyStatus.textContent = "Color code copied!";
  } catch (error) {
    copyStatus.textContent = "Copy is not available in this browser.";
  }
});

generateColor();
