const themeButton = document.querySelector(".theme-button");
const root = document.documentElement;
themeButton.hidden = false;
themeButton.setAttribute("aria-pressed", root.classList.contains("dark"));
themeButton.addEventListener("click", () => {
  const dark = root.classList.toggle("dark");
  themeButton.setAttribute("aria-pressed", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Keep the selection for this page when storage is disabled.
  }
});

const reveal = document.querySelector("#reveal");
if (reveal) {
  const password = document.querySelector("#password");
  reveal.hidden = false;
  reveal.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    reveal.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
}

const digits = document.querySelectorAll(".digit");
digits.forEach((field, index) => {
  field.addEventListener("input", () => {
    field.value = field.value.replace(/\D/g, "");
    if (field.value) digits[index + 1]?.select();
  });
  field.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !field.value) digits[index - 1]?.select();
  });
  field.addEventListener("paste", (event) => {
    const code = event.clipboardData.getData("text").replace(/\D/g, "");
    if (code.length !== digits.length) return;
    event.preventDefault();
    digits.forEach((digit, i) => { digit.value = code[i]; });
    digits[digits.length - 1].focus();
  });
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  const label = button.querySelector("span");
  let timer;
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      label.textContent = "Copied";
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = "Copy"; }, 2000);
    } catch {
      window.prompt("Copy this link", button.dataset.copy);
    }
  });
});
