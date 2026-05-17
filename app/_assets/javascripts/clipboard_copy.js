document.addEventListener("clipboard-copy", function (event) {
  const button = event.target;
  const tooltip = event.target.previousElementSibling;
  const defaultAriaLabel = button.getAttribute("aria-label");
  const copiedAriaLabel = button.getAttribute("data-copy-feedback");

  button.setAttribute("aria-label", copiedAriaLabel);
  button.classList.add("success");

  if (typeof pendo !== 'undefined') {
    const codeBlock = button.closest('.highlight, pre, .code-snippet');
    const codeLanguage = codeBlock?.dataset?.lang || codeBlock?.className?.match(/language-(\w+)/)?.[1] || '';
    pendo.track('code_snippet_copied', {
      pageUrl: window.location.href,
      pageTitle: document.title,
      codeLanguage: codeLanguage,
    });
  }

  tooltip.classList.remove("invisible", "opacity-0");
  setTimeout(() => {
    button.setAttribute("aria-label", defaultAriaLabel);
    button.classList.remove("success");
    tooltip.classList.add("invisible", "opacity-0");
  }, 1800);
});
