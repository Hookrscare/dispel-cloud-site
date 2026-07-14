document.addEventListener(
  "click",
  (event) => {
    const anchor = event.target.closest("a");
    if (!anchor) return;

    const url = new URL(anchor.href, window.location.href);
    const staticRoutes = new Set(["/", "/sample", "/sample/"]);

    if (url.origin === window.location.origin && staticRoutes.has(url.pathname)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      window.location.assign(url.pathname === "/sample" ? "/sample/" : url.pathname);
    }
  },
  true,
);
