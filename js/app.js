// assumes ELEMENTS is loaded globally from elements.js before this file

const tableEl   = document.getElementById("periodicTable");
const detailsEl = document.getElementById("detailsPanel");

document.addEventListener("DOMContentLoaded", () => {
  renderTable();
});

function renderTable() {
  tableEl.innerHTML = "";

  ELEMENTS.forEach(el => {
    const cell = document.createElement("button");
    cell.className = "element-cell " + categoryClass(el);

    cell.innerHTML = `
      <div class="num">${el.atomicNumber}</div>
      <div class="sym">${el.symbol}</div>
      <div class="name">${el.name}</div>
    `;

    // === POSITIONING FOR TRADITIONAL PERIODIC TABLE ===
    let row, col;

    if (el.category === "lanthanide") {
      row = 8;
      col = (el.atomicNumber - 57) + 4; // 57–71 → columns 4–18
    } else if (el.category === "actinide") {
      row = 9;
      col = (el.atomicNumber - 89) + 4; // 89–103 → columns 4–18
    } else {
      row = el.period;
      col = el.group;
    }

    cell.style.gridRow = row;
    cell.style.gridColumn = col;

    cell.addEventListener("click", () => showDetails(el));
    tableEl.appendChild(cell);
  });
}

function categoryClass(el) {
  if (!el.category) return "";
  return el.category
    .replace(/\s+/g, "-")      // "post-transition metal" → "post-transition-metal"
    .replace(/[^a-z\-]/gi, "") // sanitize
    .toLowerCase();
}

function showDetails(el) {
  if (!detailsEl) return;

  // alloy partner formatting (Format C)
  const alloyList = el.alloyPartners?.length
    ? el.alloyPartners.map(a =>
        `<li><strong>${a.partner}</strong> (score ${a.score}) — ${a.reason}</li>`
      ).join("")
    : "<li>No significant alloy partners</li>";

  detailsEl.innerHTML = `
    <h2>${el.name} (${el.symbol})</h2>

    <p><strong>Atomic Number:</strong> ${el.atomicNumber}</p>
    <p><strong>Category:</strong> ${el.category ?? "—"}</p>
    <p><strong>Phase:</strong> ${el.phase ?? "—"}</p>
    <p><strong>Atomic Mass:</strong> ${el.atomicMass ?? "—"}</p>

    <p><strong>Tensile Strength:</strong> ${el.tensileStrength ?? "—"}</p>
    <p><strong>Compressive Strength:</strong> ${el.compressiveStrength ?? "—"}</p>

    <h3>Top Alloy Partners</h3>
    <ul>${alloyList}</ul>

    <p><strong>Melting Point:</strong> ${el.meltingPoint ?? "—"} °C</p>
    <p><strong>Boiling Point:</strong> ${el.boilingPoint ?? "—"} °C</p>
  `;
}