document.querySelectorAll("[data-link]").forEach(link => {
  const url = workshopLinks[link.dataset.link];
  if (url) {
    link.href = url;
    link.hidden = false;
  }
});

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Local browser playback may require the selection-based path.
    }
  }
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  return copied;
}

for (const block of document.querySelectorAll("[data-copy]")) {
  const actions = document.createElement("div");
  actions.className = "copy-row";
  const button = document.createElement("button");
  button.textContent = "Copy prompt";
  button.setAttribute("aria-label", "Copy " + block.dataset.copy);
  const result = document.createElement("span");
  result.setAttribute("role", "status");
  button.addEventListener("click", async () => {
    const copied = await copyText(block.textContent.trim());
    button.focus();
    if (copied) {
      result.textContent = "Copied.";
    } else {
      const range = document.createRange();
      range.selectNodeContents(block);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      result.textContent = "Prompt selected. Press Command+C or Ctrl+C.";
    }
  });
  actions.append(button, result);
  block.after(actions);
}
