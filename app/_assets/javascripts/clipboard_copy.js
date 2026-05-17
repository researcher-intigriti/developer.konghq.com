document.addEventListener("clipboard-copy", function (event) {
  const button = event.target;
  const tooltip = event.target.previousElementSibling;
  const defaultAriaLabel = button.getAttribute("aria-label");
  const copiedAriaLabel = button.getAttribute("data-copy-feedback");

  button.setAttribute("aria-label", copiedAriaLabel);
  button.classList.add("success");

  tooltip.classList.remove("invisible", "opacity-0");
  setTimeout(() => {
    button.setAttribute("aria-label", defaultAriaLabel);
    button.classList.remove("success");
    tooltip.classList.add("invisible", "opacity-0");
  }, 1800);

  if (typeof pendo !== 'undefined') {
    const codeBlock = button.closest('pre') || button.closest('.code-block');
    const codeEl = codeBlock?.querySelector('code');
    const langClass = codeEl?.className?.match(/language-(\w+)/);

    pendo.track('code_snippet_copied', {
      pageUrl: window.location.href,
      pageTitle: document.title,
      contentType: document.querySelector('meta[name="algolia:content_type"]')?.getAttribute('content') || '',
      codeLanguage: langClass ? langClass[1] : '',
      product: document.querySelector('meta[name="algolia:products"]')?.getAttribute('content') || ''
    });
  }
});
