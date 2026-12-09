// Monthly report tab. Each report lives at /reports/<yyyy-mm>/; add new months to REPORTS, newest first.
(function () {
  const REPORTS = [{ month: "2026-10", label: "October 2026" }];
  const tab = document.getElementById("tab-monthly");
  const page = document.getElementById("page-monthly");
  const others = [...document.querySelectorAll(".sc-tab[data-page]")];
  const pick = document.querySelector(".sc-pick");
  const sel = document.getElementById("mr-pick");
  const frame = document.getElementById("mr-frame");
  const title = document.getElementById("mr-title");
  const foot = document.querySelector(".sc-in > .sc-foot, .sc > .sc-foot, .sc-foot");
  REPORTS.forEach(r => sel.add(new Option(r.label, r.month)));

  function fit() {
    try { frame.style.height = frame.contentDocument.documentElement.scrollHeight + "px"; } catch (e) {}
  }
  function load(month) {
    const r = REPORTS.find(x => x.month === month) || REPORTS[0];
    sel.value = r.month;
    title.textContent = r.label;
    const url = "/dashboard_report/reports/" + r.month;
    if (frame.getAttribute("src") !== url) frame.src = url;
  }
  frame.addEventListener("load", () => {
    try {
      // The dashboard already shows the agency nav, so drop the report's own copy.
      const st = frame.contentDocument.createElement("style");
      st.textContent = ".sc-nav{display:none!important}";
      frame.contentDocument.head.appendChild(st);
    } catch (e) {}
    fit();
    try { new ResizeObserver(fit).observe(frame.contentDocument.body); } catch (e) {}
  });
  function show(month) {
    document.getElementById("page-team").hidden = true;
    document.getElementById("page-report").hidden = true;
    page.hidden = false;
    pick.hidden = true;
    // the framed report ends with its own footer, so hide the dashboard's to avoid two
    foot.hidden = true;
    others.forEach(t => t.setAttribute("aria-selected", "false"));
    tab.setAttribute("aria-selected", "true");
    load(month);
    history.replaceState(null, "", "#monthly-" + sel.value);
  }
  function hide() {
    page.hidden = true;
    foot.hidden = false;
    tab.setAttribute("aria-selected", "false");
    if (location.hash.startsWith("#monthly")) history.replaceState(null, "", location.pathname);
  }
  tab.addEventListener("click", () => show(sel.value));
  others.forEach(t => t.addEventListener("click", hide));
  sel.addEventListener("change", () => show(sel.value));
  const m = location.hash.match(/^#monthly(?:-(\d{4}-\d{2}))?$/);
  if (m) show(m[1]);
})();
