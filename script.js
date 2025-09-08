// dynamic year
document.addEventListener("DOMContentLoaded", () => {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});

// theme toggle (light/dark)
document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "themeToggle") {
    document.documentElement.classList.toggle("dark");
    // quick theme swap
    const root = document.documentElement;
    const dark = root.classList.contains("dark");
    root.style.setProperty("--bg", dark ? "#0b1220" : "#f8fafc");
    root.style.setProperty("--fg", dark ? "#e5e7eb" : "#0f172a");
    root.style.setProperty("--card", dark ? "#111827" : "#ffffff");
    root.style.setProperty("--border", dark ? "#1f2937" : "#e2e8f0");
  }
});

// greet button
document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "greetBtn") {
    const msg = document.getElementById("greetMsg");
    if (msg) msg.textContent = "Hello! Thanks for visiting my site 🎉";
  }
});

// print resume
document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "printResume") {
    window.print();
  }
});

// jQuery: show/hide marks + filter rows on biodata page
$(function () {
  $("#toggleMarks").on("click", function () {
    $(".marks").toggle();
  });
  $("#filterField").on("input", function () {
    const q = $(this).val().toString().toLowerCase();
    $("table.biodata tr").each(function (i, row) {
      if (i === 0) return; // skip header
      const field = $(row).find("td:first").text().toLowerCase();
      $(row).toggle(field.includes(q));
    });
  });
});
