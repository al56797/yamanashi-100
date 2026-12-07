"use client";

import React, { useState, useEffect, useMemo } from "react";
import { CheckCircle2, Circle, Mountain, Search, Calendar, FileText, X, Award } from "lucide-react";

type MountainItem = { id: number; name: string; kana: string; elevation: number; area: string; grade: string };
type ClimbRecord = { climbed: boolean; date: string; memo: string };

export default function Yamanashi100App() {
  const [mountains, setMountains] = useState<MountainItem[]>([]);
  const [records, setRecords] = useState<Record<number, ClimbRecord>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("すべて");
  const [filterStatus, setFilterStatus] = useState<"all" | "climbed" | "unclimbed">("all");
  const [editingMountain, setEditingMountain] = useState<MountainItem | null>(null);
  const [editDate, setEditDate] = useState("");
  const [editMemo, setEditMemo] = useState("");

  useEffect(() => {
    fetch("/data/mountains.json")
      .then((res) => res.json())
      .then((data) => setMountains(data))
      .catch((err) => console.error(err));

    const saved = localStorage.getItem("yamanashi_100_records");
    if (saved) {
      try { setRecords(JSON.parse(saved)); } catch (e) { console.error(e); }
    }
  }, []);

  const saveRecords = (newRecords: Record<number, ClimbRecord>) => {
    setRecords(newRecords);
    localStorage.setItem("yamanashi_100_records", JSON.stringify(newRecords));
  };

  const toggleClimb = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const current = records[id];
    const nextClimbed = !current?.climbed;
    const today = new Date().toISOString().split("T")[0];
    saveRecords({
      ...records,
      [id]: { climbed: nextClimbed, date: nextClimbed ? (current?.date || today) : "", memo: current?.memo || "" },
    });
  };

  const openModal = (m: MountainItem) => {
    const current = records[m.id];
    setEditingMountain(m);
    setEditDate(current?.date || new Date().toISOString().split("T")[0]);
    setEditMemo(current?.memo || "");
  };

  const handleSaveModal = () => {
    if (!editingMountain) return;
    saveRecords({
      ...records,
      [editingMountain.id]: { climbed: true, date: editDate, memo: editMemo },
    });
    setEditingMountain(null);
  };

  const climbedCount = useMemo(() => Object.values(records).filter((r) => r.climbed).length, [records]);
  const areas = ["すべて", "大菩薩・道志山系", "南アルプス山系", "富士・御坂山系", "八ヶ岳・秩父山系"];

  const filteredMountains = useMemo(() => {
    return mountains.filter((m) => {
      const isClimbed = !!records[m.id]?.climbed;
      if (filterStatus === "climbed" && !isClimbed) return false;
      if (filterStatus === "unclimbed" && isClimbed) return false;
      if (selectedArea !== "すべて" && m.area !== selectedArea) return false;
      if (searchQuery && !m.name.includes(searchQuery) && !m.kana.includes(searchQuery)) return false;
      return true;
    });
  }, [mountains, records, filterStatus, selectedArea, searchQuery]);

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", paddingBottom: "40px" }}>
      <header style={{ backgroundColor: "#15803d", color: "white", padding: "20px 16px 16px", position: "sticky", top: 0, zIndex: 10, boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Mountain size={24} />
            <h1 style={{ fontSize: "18px", fontWeight: "bold", margin: 0 }}>山梨百名山 登頂記録</h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", fontWeight: "bold", fontSize: "18px" }}>
            <Award size={20} />
            <span>{climbedCount}</span>
            <span style={{ fontSize: "13px", fontWeight: "normal" }}>/ 100座</span>
          </div>
        </div>
        <div style={{ marginTop: "12px", backgroundColor: "rgba(255,255,255,0.25)", borderRadius: "999px", height: "8px", overflow: "hidden" }}>
          <div style={{ width: `${climbedCount}%`, backgroundColor: "#fde047", height: "100%", transition: "width 0.3s ease" }} />
        </div>
      </header>

      <div style={{ padding: "12px 16px", backgroundColor: "white", borderBottom: "1px solid #e2e8f0" }}>
        <div style={{ position: "relative", marginBottom: "10px" }}>
          <Search size={16} style={{ position: "absolute", left: "12px", top: "11px", color: "#94a3b8" }} />
          <input type="text" placeholder="山名・よみがなで検索..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ width: "100%", padding: "8px 12px 8px 36px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", boxSizing: "border-box" }} />
        </div>
        <div style={{ display: "flex", gap: "6px", marginBottom: "10px" }}>
          {[{ key: "all", label: "すべて" }, { key: "climbed", label: "登頂済み" }, { key: "unclimbed", label: "未登頂" }].map((tab) => (
            <button key={tab.key} onClick={() => setFilterStatus(tab.key as "all" | "climbed" | "unclimbed")} style={{ flex: 1, padding: "6px 0", borderRadius: "6px", border: "none", fontSize: "13px", fontWeight: "bold", backgroundColor: filterStatus === tab.key ? "#15803d" : "#f1f5f9", color: filterStatus === tab.key ? "white" : "#475569", cursor: "pointer" }}>{tab.label}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "4px" }}>
          {areas.map((area) => (
            <button key={area} onClick={() => setSelectedArea(area)} style={{ whiteSpace: "nowrap", padding: "5px 10px", borderRadius: "999px", border: "1px solid", borderColor: selectedArea === area ? "#15803d" : "#cbd5e1", backgroundColor: selectedArea === area ? "#dcfce7" : "white", color: selectedArea === area ? "#166534" : "#475569", fontSize: "12px", cursor: "pointer" }}>{area}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: "8px" }}>
        {filteredMountains.map((m) => {
          const rec = records[m.id];
          const isClimbed = !!rec?.climbed;
          return (
            <div key={m.id} onClick={() => openModal(m)} style={{ backgroundColor: "white", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", border: isClimbed ? "1px solid #86efac" : "1px solid #e2e8f0", cursor: "pointer" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "bold" }}>No.{m.id}</span>
                  <span style={{ fontSize: "16px", fontWeight: "bold", color: "#1e293b" }}>{m.name}</span>
                  <span style={{ fontSize: "12px", color: "#64748b" }}>{m.elevation}m</span>
                </div>
                <div style={{ fontSize: "12px", color: "#64748b", marginTop: "3px" }}>{m.area} ・ グレーディング {m.grade}</div>
                {isClimbed && (rec.date || rec.memo) && (
                  <div style={{ fontSize: "12px", color: "#15803d", marginTop: "4px", display: "flex", alignItems: "center", gap: "8px" }}>
                    {rec.date && <span>📅 {rec.date}</span>}
                    {rec.memo && <span style={{ color: "#475569" }}>📝 {rec.memo}</span>}
                  </div>
                )}
              </div>
              <button onClick={(e) => toggleClimb(m.id, e)} style={{ background: "none", border: "none", padding: "6px", cursor: "pointer" }} aria-label="登頂切り替え">
                {isClimbed ? <CheckCircle2 size={28} color="#16a34a" fill="#dcfce7" /> : <Circle size={28} color="#cbd5e1" />}
              </button>
            </div>
          );
        })}
      </div>

      {editingMountain && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", zIndex: 50 }}>
          <div style={{ backgroundColor: "white", borderRadius: "12px", width: "100%", maxWidth: "400px", padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h2 style={{ margin: 0, fontSize: "18px" }}>No.{editingMountain.id} {editingMountain.name}</h2>
              <button onClick={() => setEditingMountain(null)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={22} color="#64748b" /></button>
            </div>
            <div style={{ marginBottom: "12px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "bold", marginBottom: "6px" }}><Calendar size={15} /> 登頂日</label>
              <input type="date" value={editDate} onChange={(e) => setEditDate(e.target.value)} style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
            </div>
            <div style={{ marginBottom: "18px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "bold", marginBottom: "6px" }}><FileText size={15} /> 登山メモ（天気・ルート・感想など）</label>
              <textarea rows={3} value={editMemo} onChange={(e) => setEditMemo(e.target.value)} placeholder="快晴で富士山が綺麗に見えた！" style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
            </div>
            <button onClick={handleSaveModal} style={{ width: "100%", padding: "10px", backgroundColor: "#15803d", color: "white", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>登頂済みとして保存</button>
          </div>
        </div>
      )}
    </div>
  );
}
