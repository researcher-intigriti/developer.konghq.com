document.addEventListener("clipboard-copy", function (event) {
  const button = event.target;
  const tooltip = event.target.previousElementSibling;
  const defaultAriaLabel = button.getAttribute("aria-label");
  const copiedAriaLabel = button.getAttribute("data-copy-feedback");

  button.setAttribute("aria-label", copiedAriaLabel);
  button.classList.add("success");

  if (typeof pendo !== 'undefined') {
    const codeBlock = button.closest('.highlight, pre, .code-snippet');
    const codeElement = codeBlock?.querySelector('code');
    const langClass = codeElement?.className?.match(/language-(\w+)/);
    pendo.track('code_snippet_copied', {
      pageUrl: window.location.href,
      codeLanguage: langClass ? langClass[1] : '',
      snippetLength: (codeElement?.textContent || '').length,
      contentType: document.querySelector('meta[name="algolia:content_type"]')?.content || '',
      product: document.querySelector('meta[name="algolia:products"]')?.content || '',
    });
  }

  tooltip.classList.remove("invisible", "opacity-0");
  setTimeout(() => {
    button.setAttribute("aria-label", defaultAriaLabel);
    button.classList.remove("success");
    tooltip.classList.add("invisible", "opacity-0");
  }, 1800);
});
