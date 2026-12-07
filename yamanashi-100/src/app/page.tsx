"use client";
import React, { useState, useEffect, useMemo, useRef } from "react";
import { createClient } from "@supabase/supabase-js";
import { CheckCircle2, Circle, Mountain, Search, Calendar, FileText, X, Award, Camera, Trash2 } from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

type MountainItem = { id: number; name: string; kana: string; elevation: number; area: string; grade: string };
type ClimbRecord = { climbed: boolean; date: string; memo: string; photos: string[] };

const resizeImage = (file: File): Promise<Blob> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const maxW = 800;
      const scale = img.width > maxW ? maxW / img.width : 1;
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("error"))), "image/jpeg", 0.8);
    };
    img.onerror = reject;
    img.src = url;
  });

export default function Yamanashi100App() {
  const [mountains, setMountains] = useState<MountainItem[]>([]);
  const [records, setRecords] = useState<Record<number, ClimbRecord>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("すべて");
  const [filterStatus, setFilterStatus] = useState<"all" | "climbed" | "unclimbed">("all");
  const [editingMountain, setEditingMountain] = useState<MountainItem | null>(null);
  const [editDate, setEditDate] = useState("");
  const [editMemo, setEditMemo] = useState("");
  const [editPhotos, setEditPhotos] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);  useEffect(() => {
    fetch("/data/mountains.json").then((r) => r.json()).then(setMountains).catch(console.error);
    (async () => {
      const { data, error } = await supabase.from("climb_records").select("*");
      if (!error && data) {
        const map: Record<number, ClimbRecord> = {};
        data.forEach((row: { mountain_id: number; climbed: boolean; climb_date: string; memo: string; photos?: string[] }) => {
          map[row.mountain_id] = { climbed: row.climbed, date: row.climb_date || "", memo: row.memo || "", photos: Array.isArray(row.photos) ? row.photos : [] };
        });
        setRecords(map);
      }
      setLoading(false);
    })();
  }, []);

  const updateRecord = async (id: number, next: ClimbRecord) => {
    setRecords((prev) => ({ ...prev, [id]: next }));
    await supabase.from("climb_records").upsert({ mountain_id: id, climbed: next.climbed, climb_date: next.date, memo: next.memo, photos: next.photos });
  };

  const toggleClimb = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const cur = records[id];
    const next = !cur?.climbed;
    const today = new Date().toISOString().slice(0, 10);
    updateRecord(id, { climbed: next, date: next ? (cur?.date || today) : "", memo: cur?.memo || "", photos: cur?.photos || [] });
  };

  const openModal = (m: MountainItem) => {
    const cur = records[m.id];
    setEditingMountain(m);
    setEditDate(cur?.date || new Date().toISOString().slice(0, 10));
    setEditMemo(cur?.memo || "");
    setEditPhotos(cur?.photos || []);
  };

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingMountain || !e.target.files?.length) return;
    const files = Array.from(e.target.files).slice(0, 5 - editPhotos.length);
    setUploading(true);
    try {
      const urls: string[] = [];
      for (const file of files) {
        const blob = await resizeImage(file);
        const path = `${editingMountain.id}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`;
        const { error } = await supabase.storage.from("climb-photos").upload(path, blob, { contentType: "image/jpeg" });
        if (!error) {
          const { data } = supabase.storage.from("climb-photos").getPublicUrl(path);
          urls.push(data.publicUrl);
        }
      }
      setEditPhotos((prev) => [...prev, ...urls].slice(0, 5));
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSaveModal = () => {
    if (!editingMountain) return;
    updateRecord(editingMountain.id, { climbed: true, date: editDate, memo: editMemo, photos: editPhotos });
    setEditingMountain(null);
  };

  const climbedCount = useMemo(() => Object.values(records).filter((r) => r.climbed).length, [records]);
  const areas = ["すべて", "大菩薩・道志山系", "南アルプス山系", "富士・御坂山系", "八ヶ岳・秩父山系"];

  const filtered = useMemo(() => mountains.filter((m) => {
    const ok = !!records[m.id]?.climbed;
    if (filterStatus === "climbed" && !ok) return false;
    if (filterStatus === "unclimbed" && ok) return false;
    if (selectedArea !== "すべて" && m.area !== selectedArea) return false;
    if (searchQuery && !m.name.includes(searchQuery) && !m.kana.includes(searchQuery)) return false;
    return true;
  }), [mountains, records, filterStatus, selectedArea, searchQuery]);
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", paddingBottom: "40px" }}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/heic,image/webp"
        multiple
        disabled={uploading}
        onChange={handlePhotoSelect}
        style={{ display: "none" }}
      />
      <header style={{ backgroundColor: "#15803d", color: "white", padding: "20px 16px 16px", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}><Mountain size={24} /><h1 style={{ fontSize: "18px", fontWeight: "bold", margin: 0 }}>山梨百名山 登頂記録</h1></div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", fontWeight: "bold", fontSize: "18px" }}><Award size={20} /><span>{loading ? "-" : climbedCount}</span><span style={{ fontSize: "13px", fontWeight: "normal" }}>/ 100座</span></div>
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
          {([{ key: "all", label: "すべて" }, { key: "climbed", label: "登頂済み" }, { key: "unclimbed", label: "未登頂" }] as const).map((t) => (
            <button key={t.key} onClick={() => setFilterStatus(t.key)} style={{ flex: 1, padding: "6px 0", borderRadius: "6px", border: "none", fontSize: "13px", fontWeight: "bold", backgroundColor: filterStatus === t.key ? "#15803d" : "#f1f5f9", color: filterStatus === t.key ? "white" : "#475569", cursor: "pointer" }}>{t.label}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "4px" }}>
          {areas.map((a) => (
            <button key={a} onClick={() => setSelectedArea(a)} style={{ whiteSpace: "nowrap", padding: "5px 10px", borderRadius: "999px", border: "1px solid", borderColor: selectedArea === a ? "#15803d" : "#cbd5e1", backgroundColor: selectedArea === a ? "#dcfce7" : "white", color: selectedArea === a ? "#166534" : "#475569", fontSize: "12px", cursor: "pointer" }}>{a}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: "8px" }}>
        {filtered.map((m) => {
          const rec = records[m.id];
          const ok = !!rec?.climbed;
          const photos = rec?.photos || [];
          return (
            <div key={m.id} onClick={() => openModal(m)} style={{ backgroundColor: "white", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", border: ok ? "1px solid #86efac" : "1px solid #e2e8f0", cursor: "pointer" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "bold" }}>No.{m.id}</span>
                  <span style={{ fontSize: "16px", fontWeight: "bold", color: "#1e293b" }}>{m.name}</span>
                  <span style={{ fontSize: "12px", color: "#64748b" }}>{m.elevation}m</span>
                </div>
                <div style={{ fontSize: "12px", color: "#64748b", marginTop: "3px" }}>{m.area} ・ グレーディング {m.grade}</div>
                {ok && (rec.date || rec.memo) && <div style={{ fontSize: "12px", color: "#15803d", marginTop: "4px" }}>{rec.date && `📅 ${rec.date} `}{rec.memo && `📝 ${rec.memo}`}</div>}
                {photos.length > 0 && (
                  <div style={{ display: "flex", gap: "6px", marginTop: "8px", flexWrap: "wrap" }}>
                    {photos.map((url, idx) => (
                      <img key={idx} src={url} alt="" onClick={(e) => { e.stopPropagation(); setPreviewPhoto(url); }} style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "6px", border: "1px solid #cbd5e1" }} />
                    ))}
                  </div>
                )}
              </div>
              <button onClick={(e) => toggleClimb(m.id, e)} style={{ background: "none", border: "none", padding: "6px", cursor: "pointer" }}>{ok ? <CheckCircle2 size={28} color="#16a34a" fill="#dcfce7" /> : <Circle size={28} color="#cbd5e1" />}</button>
            </div>
          );
        })}
      </div>
      {editingMountain && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", zIndex: 50 }}>
          <div style={{ backgroundColor: "white", borderRadius: "12px", width: "100%", maxWidth: "420px", padding: "20px", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h2 style={{ margin: 0, fontSize: "18px" }}>No.{editingMountain.id} {editingMountain.name}</h2>
              <button onClick={() => setEditingMountain(null)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={22} color="#64748b" /></button>
            </div>
            <div style={{ marginBottom: "12px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "bold", marginBottom: "6px" }}><Calendar size={15} /> 登頂日</label>
              <input type="date" value={editDate} onChange={(e) => setEditDate(e.target.value)} style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
            </div>
            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "bold", marginBottom: "6px" }}><FileText size={15} /> 登山メモ</label>
              <textarea rows={3} value={editMemo} onChange={(e) => setEditMemo(e.target.value)} placeholder="快晴で富士山が綺麗に見えた！" style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
            </div>
            <div style={{ marginBottom: "18px" }}>
                {editPhotos.length < 5 && (
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => {
                      if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                        fileInputRef.current.click();
                      }
                    }}
                    style={{ aspectRatio: "1/1", border: "2px dashed #cbd5e1", borderRadius: "8px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: uploading ? "wait" : "pointer", color: "#64748b", fontSize: "12px", gap: "4px", backgroundColor: "white" }}
                  >
                    <Camera size={20} />
                    <span>{uploading ? "送信中..." : "追加"}</span>
                  </button>
                )}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginBottom: "10px" }}>
                {editPhotos.map((url, idx) => (
                  <div key={idx} style={{ position: "relative", aspectRatio: "1/1" }}>
                    <img src={url} alt="" onClick={() => setPreviewPhoto(url)} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px", border: "1px solid #cbd5e1" }} />
                    <button onClick={() => setEditPhotos((p) => p.filter((_, i) => i !== idx))} style={{ position: "absolute", top: "4px", right: "4px", backgroundColor: "rgba(0,0,0,0.65)", color: "white", border: "none", borderRadius: "999px", width: "24px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Trash2 size={13} /></button>
                  </div>
                ))}
                {editPhotos.length < 5 && (
                  <label style={{ aspectRatio: "1/1", border: "2px dashed #cbd5e1", borderRadius: "8px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: uploading ? "wait" : "pointer", color: "#64748b", fontSize: "12px", gap: "4px" }}>
                    <Camera size={20} />
                    <span>{uploading ? "送信中..." : "追加"}</span>
                    <input type="file" accept="image/*" multiple disabled={uploading} onChange={handlePhotoSelect} style={{ display: "none" }} />
                  </label>
                )}
              </div>
            </div>
            <button onClick={handleSaveModal} disabled={uploading} style={{ width: "100%", padding: "10px", backgroundColor: uploading ? "#94a3b8" : "#15803d", color: "white", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>登頂済みとして保存</button>
          </div>
        </div>
      )}
      {previewPhoto && (
        <div onClick={() => setPreviewPhoto(null)} style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", zIndex: 60 }}>
          <img src={previewPhoto} alt="" style={{ maxWidth: "100%", maxHeight: "90vh", borderRadius: "8px" }} />
        </div>
      )}
    </div>
  );
}
