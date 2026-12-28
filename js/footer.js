(() => {
  "use strict";
  const installFooter = () => {
    let footer = document.querySelector("footer");
    if (!footer) {
      footer = document.createElement("footer");
      footer.className = "reading-footer";
      document.body.appendChild(footer);
    }
    if (footer.querySelector(".shared-reading-footer")) return;

    const style = document.createElement("style");
    style.textContent = `
      .shared-reading-footer{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px 22px;margin:22px auto 0;padding-top:18px;border-top:1px solid currentColor;font-size:.94rem;line-height:1.7}
      .shared-reading-footer a{color:inherit;text-decoration:underline;text-underline-offset:3px;opacity:.92}
      .shared-reading-footer a:hover,.shared-reading-footer a:focus-visible{opacity:1;text-decoration-thickness:2px}
      .shared-reading-footer a[aria-current="page"]{font-weight:700;text-decoration:none}
      @media(max-width:600px){.shared-reading-footer{gap:10px 16px;padding-inline:8px}}
    `;
    document.head.appendChild(style);

    const nav = document.createElement("nav");
    nav.className = "shared-reading-footer";
    nav.setAttribute("aria-label", "Book navigation");
    const links = [
      ["Home", "index.html"],
      ["The Book", "book.html"],
      ["Contents", "contents.html"],
      ["Introduction", "intro.html"],
      ["Epilogue", "epilogue.html"]
    ];
    const current = location.pathname.split("/").pop() || "index.html";
    links.forEach(([label, href]) => {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      if (current === href) a.setAttribute("aria-current", "page");
      nav.appendChild(a);
    });
    footer.appendChild(nav);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installFooter, { once: true });
  } else {
    installFooter();
  }
})();