// 山梨百名山 100座マスターデータ
const MOUNTAINS = [
  { id: 1, name: "富士山", elev: 3776, area: "富士山周辺" },
  { id: 2, name: "北岳", elev: 3193, area: "南アルプス" },
  { id: 3, name: "間ノ岳", elev: 3190, area: "南アルプス" },
  { id: 4, name: "農鳥岳", elev: 3026, area: "南アルプス" },
  { id: 5, name: "塩見岳", elev: 3047, area: "南アルプス" },
  { id: 6, name: "悪沢岳（荒川東岳）", elev: 3141, area: "南アルプス" },
  { id: 7, name: "赤石岳", elev: 3120, area: "南アルプス" },
  { id: 8, name: "仙丈ヶ岳", elev: 3033, area: "南アルプス" },
  { id: 9, name: "甲斐駒ヶ岳", elev: 2967, area: "南アルプス" },
  { id: 10, name: "鳳凰山（観音岳）", elev: 2841, area: "南アルプス" },
  { id: 11, name: "アサヨ峰", elev: 2799, area: "南アルプス" },
  { id: 12, name: "鋸岳", elev: 2685, area: "南アルプス" },
  { id: 13, name: "広河内岳", elev: 2895, area: "南アルプス" },
  { id: 14, name: "白河内岳", elev: 2813, area: "南アルプス" },
  { id: 15, name: "笹山（黒河内岳）", elev: 2733, area: "南アルプス" },
  { id: 16, name: "笊ヶ岳", elev: 2629, area: "南アルプス" },
  { id: 17, name: "布引山", elev: 2584, area: "南アルプス" },
  { id: 18, name: "稲含山（山伏）", elev: 2014, area: "南アルプス" },
  { id: 19, name: "七面山", elev: 1989, area: "身延山地" },
  { id: 20, name: "櫛形山", elev: 2052, area: "南アルプス前衛" },
  { id: 21, name: "源氏山", elev: 1827, area: "南アルプス前衛" },
  { id: 22, name: "甘利山", elev: 1731, area: "南アルプス前衛" },
  { id: 23, name: "千頭星山", elev: 2139, area: "南アルプス" },
  { id: 24, name: "日向山", elev: 1660, area: "南アルプス前衛" },
  { id: 25, name: "鞍掛山", elev: 2037, area: "南アルプス前衛" },
  { id: 26, name: "雨乞岳", elev: 2037, area: "南アルプス前衛" },
  { id: 27, name: "中山", elev: 1255, area: "南アルプス前衛" },
  { id: 28, name: "八ヶ岳（赤岳）", elev: 2899, area: "八ヶ岳" },
  { id: 29, name: "権現岳", elev: 2715, area: "八ヶ岳" },
  { id: 30, name: "編笠山", elev: 2524, area: "八ヶ岳" },
  { id: 31, name: "横岳", elev: 2829, area: "八ヶ岳" },
  { id: 32, name: "天狗岳", elev: 2646, area: "八ヶ岳" },
  { id: 33, name: "飯盛山", elev: 1643, area: "八ヶ岳山麓" },
  { id: 34, name: "横尾山", elev: 1818, area: "奥秩父" },
  { id: 35, name: "瑞牆山", elev: 2230, area: "奥秩父" },
  { id: 36, name: "金峰山", elev: 2599, area: "奥秩父" },
  { id: 37, name: "国師ヶ岳", elev: 2592, area: "奥秩父" },
  { id: 38, name: "北奥千丈岳", elev: 2601, area: "奥秩父" },
  { id: 39, name: "朝日岳", elev: 2579, area: "奥秩父" },
  { id: 40, name: "鉄山", elev: 2531, area: "奥秩父" },
  { id: 41, name: "甲武信ヶ岳", elev: 2475, area: "奥秩父" },
  { id: 42, name: "木賊山", elev: 2468, area: "奥秩父" },
  { id: 43, name: "破風山", elev: 2318, area: "奥秩父" },
  { id: 44, name: "雁坂嶺", elev: 2289, area: "奥秩父" },
  { id: 45, name: "水晶山", elev: 2158, area: "奥秩父" },
  { id: 46, name: "古礼山", elev: 2112, area: "奥秩父" },
  { id: 47, name: "燕山", elev: 2004, area: "奥秩父" },
  { id: 48, name: "笠取山", elev: 1953, area: "奥秩父" },
  { id: 49, name: "唐松尾山", elev: 2109, area: "奥秩父" },
  { id: 50, name: "黒川鶏冠山", elev: 1716, area: "奥秩父" },
  { id: 51, name: "乾徳山", elev: 2031, area: "奥秩父" },
  { id: 52, name: "黒金山", elev: 2232, area: "奥秩父" },
  { id: 53, name: "小楢山", elev: 1713, area: "奥秩父" },
  { id: 54, name: "帯那山", elev: 1422, area: "奥秩父" },
  { id: 55, name: "水ヶ森", elev: 1553, area: "奥秩父" },
  { id: 56, name: "太刀岡山", elev: 1295, area: "奥秩父" },
  { id: 57, name: "羅漢寺山（弥三郎岳）", elev: 1058, area: "奥秩父" },
  { id: 58, name: "茅ヶ岳", elev: 1704, area: "奥秩父" },
  { id: 59, name: "曲岳", elev: 1642, area: "奥秩父" },
  { id: 60, name: "黒富士", elev: 1635, area: "奥秩父" },
  { id: 61, name: "大菩薩嶺", elev: 2057, area: "大菩薩連嶺" },
  { id: 62, name: "小金沢山", elev: 2014, area: "大菩薩連嶺" },
  { id: 63, name: "牛奥ノ雁ヶ腹摺山", elev: 1990, area: "大菩薩連嶺" },
  { id: 64, name: "黒岳（雁ヶ腹摺山）", elev: 1988, area: "大菩薩連嶺" },
  { id: 65, name: "雁ヶ腹摺山", elev: 1874, area: "大菩薩連嶺" },
  { id: 66, name: "ハマイバ丸", elev: 1752, area: "大菩薩連嶺" },
  { id: 67, name: "滝子山", elev: 1620, area: "大菩薩連嶺" },
  { id: 68, name: "源次郎岳", elev: 1477, area: "大菩薩連嶺" },
  { id: 69, name: "棚横手山", elev: 1306, area: "大菩薩連嶺" },
  { id: 70, name: "鶏冠山（横手山峠）", elev: 2177, area: "奥秩父" },
  { id: 71, name: "飛龍山", elev: 2077, area: "奥秩父" },
  { id: 72, name: "雲取山", elev: 2017, area: "奥秩父" },
  { id: 73, name: "七ツ石山", elev: 1757, area: "奥秩父" },
  { id: 74, name: "三頭山", elev: 1531, area: "奥多摩" },
  { id: 75, name: "生藤山", elev: 990, area: "奥多摩" },
  { id: 76, name: "扇山", elev: 1138, area: "郡内山地" },
  { id: 77, name: "百蔵山", elev: 1003, area: "郡内山地" },
  { id: 78, name: "岩殿山", elev: 634, area: "郡内山地" },
  { id: 79, name: "高川山", elev: 976, area: "郡内山地" },
  { id: 80, name: "九鬼山", elev: 970, area: "郡内山地" },
  { id: 81, name: "倉岳山", elev: 990, area: "郡内山地" },
  { id: 82, name: "今倉山", elev: 1470, area: "道志山塊" },
  { id: 83, name: "菜畑山", elev: 1283, area: "道志山塊" },
  { id: 84, name: "御正体山", elev: 1681, area: "道志山塊" },
  { id: 85, name: "石割山", elev: 1413, area: "道志山塊" },
  { id: 86, name: "大室山", elev: 1588, area: "道志山塊" },
  { id: 87, name: "加入道山", elev: 1418, area: "道志山塊" },
  { id: 88, name: "菰釣山", elev: 1379, area: "道志山塊" },
  { id: 89, name: "杓子山", elev: 1598, area: "富士山周辺" },
  { id: 90, name: "三ツ峠山", elev: 1785, area: "御坂山地" },
  { id: 91, name: "本社ヶ丸", elev: 1631, area: "御坂山地" },
  { id: 92, name: "黒岳（御坂）", elev: 1793, area: "御坂山地" },
  { id: 93, name: "節刀ヶ岳", elev: 1736, area: "御坂山地" },
  { id: 94, name: "鬼ヶ岳", elev: 1738, area: "御坂山地" },
  { id: 95, name: "王岳", elev: 1623, area: "御坂山地" },
  { id: 96, name: "竜ヶ岳", elev: 1485, area: "天子山地" },
  { id: 97, name: "毛無山", elev: 1964, area: "天子山地" },
  { id: 98, name: "長者ヶ岳", elev: 1336, area: "天子山地" },
  { id: 99, name: "思親山", elev: 1031, area: "天子山地" },
  { id: 100, name: "篠井山", elev: 1394, area: "天子山地" }
];

const STORAGE_KEY = "yamanashi_100_records_v1";
let records = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
let currentEditId = null;

// DOM要素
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

// 描画処理
function render() {
  const keyword = searchInput.value.trim().toLowerCase();
  const filter = filterSelect.value;

  const climbedCount = Object.values(records).filter(r => r.climbed).length;
  progressText.textContent = `${climbedCount} / 100 座 (${climbedCount}%)`;
  progressBar.style.width = `${climbedCount}%`;

  listEl.innerHTML = "";

  const filtered = MOUNTAINS.filter(m => {
    const rec = records[m.id];
    const isClimbed = rec && rec.climbed;
    if (filter === "climbed" && !isClimbed) return false;
    if (filter === "unclimbed" && isClimbed) return false;
    if (keyword) {
      const target = `${m.name} ${m.area}`.toLowerCase();
      if (!target.includes(keyword)) return false;
    }
    return true;
  });

  filtered.forEach(m => {
    const rec = records[m.id] || { climbed: false, date: "", memo: "" };
    const card = document.createElement("div");
    card.className = `mountain-card ${rec.climbed ? "climbed" : ""}`;
    card.innerHTML = `
      <div class="m-info">
        <div class="m-header">
          <span class="m-no">No.${m.id}</span>
          <span class="m-name">${m.name}</span>
        </div>
        <div class="m-meta">標高 ${m.elev.toLocaleString()}m ・ ${m.area}</div>
        ${rec.climbed ? `<div class="m-record">🚩 ${rec.date || "登頂済"} ${rec.memo ? "📝" : ""}</div>` : ""}
      </div>
      <div class="m-status">${rec.climbed ? "✅" : "⛰️"}</div>
    `;
    card.addEventListener("click", () => openModal(m));
    listEl.appendChild(card);
  });
}

// モーダル操作
function openModal(mountain) {
  currentEditId = mountain.id;
  const rec = records[mountain.id] || { climbed: false, date: "", memo: "" };

  modalTitle.textContent = `No.${mountain.id} ${mountain.name}`;
  modalSub.textContent = `標高 ${mountain.elev.toLocaleString()}m / ${mountain.area}`;
  climbedCheck.checked = rec.climbed;
  climbDate.value = rec.date || new Date().toISOString().split("T")[0];
  climbMemo.value = rec.memo || "";

  modalOverlay.classList.remove("hidden");
}

function closeModal() {
  modalOverlay.classList.add("hidden");
  currentEditId = null;
}

document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});

document.getElementById("saveModalBtn").addEventListener("click", () => {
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

// 検索・フィルター
searchInput.addEventListener("input", render);
filterSelect.addEventListener("change", render);

// バックアップ（JSON出力）
document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(records, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `yamanashi100_backup_${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

// 復元（JSON読込）
const importFile = document.getElementById("importFile");
document.getElementById("importBtn").addEventListener("click", () => importFile.click());
importFile.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      records = parsed;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      render();
      alert("データを復元しました！");
    } catch {
      alert("ファイルの読み込みに失敗しました。");
    }
  };
  reader.readAsText(file);
});
// 初期描画
render();
