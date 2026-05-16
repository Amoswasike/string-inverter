export function getDOM() {
  return {
    input: document.getElementById("userInput"),
    result: document.getElementById("result"),
    counter: document.getElementById("counter"),
    clearBtn: document.getElementById("clearBtn"),
    copyBtn: document.getElementById("copyBtn"),
  };
}