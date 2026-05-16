import { getDOM } from "./dom.js";
import { reverseText } from "./utils.js";

export function setupEvents() {
  const { input, result, counter, clearBtn, copyBtn } = getDOM();

  // 🧠 central UI updater (fixes consistency issues)
  function updateUI(text) {
    const reversed = reverseText(text);
    result.textContent = reversed;

    // ✨ Smooth fade-in effect
      result.classList.remove("opacity-0");
    result.classList.add("opacity-100");

    counter.textContent = `Characters: ${text.length}`;
  }

  // ✨ Auto reverse on typing
  input.addEventListener("input", () => {
    updateUI(input.value);

    // small "pop" effect
  result.classList.add("scale-105");

  setTimeout(() => {
    result.classList.remove("scale-105");
  }, 150);
  });

  // 🧹 Clear button
 clearBtn.addEventListener("click", () => {
  input.value = "";
  result.textContent = "";
  counter.textContent = "Characters: 0";

  // shake effect
  clearBtn.classList.add("animate-pulse");

  setTimeout(() => {
    clearBtn.classList.remove("animate-pulse");
  }, 300);
});

  // 📋 Copy button
 copyBtn.addEventListener("click", async () => {
  if (!result.textContent) return;

  await navigator.clipboard.writeText(result.textContent);

  copyBtn.textContent = "Copied!";
  copyBtn.classList.add("scale-110");

  setTimeout(() => {
    copyBtn.textContent = "Copy";
    copyBtn.classList.remove("scale-110");
  }, 1000);
});
}