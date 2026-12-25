/* Forever Dudde – Hell/Dunkel-Umschalter für alle Seiten.
   Einbinden im <head>:  <script src="theme.js"></script>
   Ohne Auswahl folgt die Seite der Systemeinstellung. Die Wahl wird im Browser gespeichert
   und gilt dann auf allen Seiten. */
(function () {
  var KEY = "fd-theme";
  var root = document.documentElement;
  var media = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(t) {
    if (t === "light" || t === "dark") root.setAttribute("data-theme", t);
    else root.removeAttribute("data-theme");
  }
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : !!(media && media.matches);
  }
  apply(stored()); // sofort, damit nichts aufblitzt

  var css = document.createElement("style");
  css.textContent =
    "#theme-toggle{display:inline-grid;place-items:center;width:2.25rem;height:2.25rem;padding:0;" +
    "font:inherit;font-size:1.05rem;line-height:1;cursor:pointer;color:var(--text);" +
    "background:var(--surface,var(--bg));border:1px solid var(--line);border-radius:.55rem;flex:none;" +
    "transition:background .15s,border-color .15s}" +
    "#theme-toggle:hover{border-color:var(--muted)}" +
    "#theme-toggle svg{width:1.1rem;height:1.1rem}";
  document.head.appendChild(css);

  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/></svg>';

  function mount() {
    var header = document.querySelector("header");
    if (!header || document.getElementById("theme-toggle")) return;
    var b = document.createElement("button");
    b.id = "theme-toggle";
    b.type = "button";
    function label() {
      var d = isDark();
      b.innerHTML = d ? SUN : MOON;
      b.title = d ? "Hellen Modus einschalten" : "Dunklen Modus einschalten";
      b.setAttribute("aria-label", b.title);
    }
    b.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      label();
    });
    label();
    if (media && media.addEventListener) media.addEventListener("change", label);

    // Rechts in der Kopfzeile einsortieren (auch wenn dort schon etwas steht)
    var last = header.lastElementChild;
    var cs = getComputedStyle(header);
    if (cs.justifyContent === "space-between" && header.children.length >= 2) {
      var group = document.createElement("div");
      group.style.cssText = "display:flex;align-items:center;gap:.9rem;margin-left:auto";
      header.insertBefore(group, last);
      group.appendChild(last);
      group.appendChild(b);
    } else {
      b.style.marginLeft = "auto";
      header.appendChild(b);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
