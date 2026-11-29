const STORAGE_KEY = "yamanashi_100_records_v1";
let records = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
let currentEditId = null;

const listEl = document.getElementById("mountainList");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalSub = document.getElementById("modalSub");
const climbedCheck = document.getElementById("climbedCheck");
const climbDate = document.getElementById("climbDate");
const climbMemo = document.getElementById("climbMemo");

function render() {
  const keyword = searchInput.value.trim().toLowerCase();
  const filter = filterSelect.value;

  const climbedCount = Object.values(records).filter(function(r) { return r.climbed; }).length;
  progressText.textContent = climbedCount + " / 100 座 (" + climbedCount + "%)";
  progressBar.style.width = climbedCount + "%";

  listEl.innerHTML = "";

  const filtered = window.MOUNTAINS.filter(function(m) {
    const rec = records[m.id];
    const isClimbed = rec && rec.climbed;
    if (filter === "climbed" && !isClimbed) return false;
    if (filter === "unclimbed" && isClimbed) return false;
    if (keyword) {
      const target = (m.name + " " + m.area).toLowerCase();
      if (target.indexOf(keyword) === -1) return false;
    }
    return true;
  });

  filtered.forEach(function(m) {
    const rec = records[m.id] || { climbed: false, date: "", memo: "" };
    const card = document.createElement("div");
    card.className = "mountain-card" + (rec.climbed ? " climbed" : "");

    let badgeHtml = "";
    if (rec.climbed) {
      badgeHtml = '<div class="m-record">🚩 ' + (rec.date || "登頂済") + (rec.memo ? " 📝" : "") + '</div>';
    }

    card.innerHTML =
      '<div class="m-info">' +
        '<div class="m-header">' +
          '<span class="m-no">No.' + m.id + '</span>' +
          '<span class="m-name">' + m.name + '</span>' +
        '</div>' +
        '<div class="m-meta">標高 ' + m.elev.toLocaleString() + 'm ・ ' + m.area + '</div>' +
        badgeHtml +
      '</div>' +
      '<div class="m-status">' + (rec.climbed ? "✅" : "⛰️") + '</div>';

    card.addEventListener("click", function() { openModal(m); });
    listEl.appendChild(card);
  });
}

function openModal(mountain) {
  currentEditId = mountain.id;
  const rec = records[mountain.id] || { climbed: false, date: "", memo: "" };

  modalTitle.textContent = "No." + mountain.id + " " + mountain.name;
  modalSub.textContent = "標高 " + mountain.elev.toLocaleString() + "m / " + mountain.area;
  climbedCheck.checked = rec.climbed;
  climbDate.value = rec.date || new Date().toISOString().slice(0, 10);
  climbMemo.value = rec.memo || "";

  modalOverlay.classList.remove("hidden");
}

function closeModal() {
  modalOverlay.classList.add("hidden");
  currentEditId = null;
}

document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
modalOverlay.addEventListener("click", function(e) {
  if (e.target === modalOverlay) closeModal();
});

document.getElementById("saveModalBtn").addEventListener("click", function() {
  if (currentEditId === null) return;
  records[currentEditId] = {
    climbed: climbedCheck.checked,
    date: climbedCheck.checked ? climbDate.value : "",
    memo: climbMemo.value.trim()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  closeModal();
  render();
});

searchInput.addEventListener("input", render);
filterSelect.addEventListener("change", render);

document.getElementById("exportBtn").addEventListener("click", function() {
  const blob = new Blob([JSON.stringify(records, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "yamanashi100_backup_" + new Date().toISOString().slice(0, 10) + ".json";
  a.click();
  URL.revokeObjectURL(url);
});

const importFile = document.getElementById("importFile");
document.getElementById("importBtn").addEventListener("click", function() {
  importFile.click();
});
importFile.addEventListener("change", function(e) {
  const file = e.target.files.item(0);
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    try {
      const parsed = JSON.parse(ev.target.result);
      records = parsed;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      render();
      alert("データを復元しました！");
    } catch (err) {
      alert("ファイルの読み込みに失敗しました。");
    }
  };
  reader.readAsText(file);
});

render();
