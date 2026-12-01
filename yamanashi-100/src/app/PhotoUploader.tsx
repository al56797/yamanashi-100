"use client";
import React, { useState } from "react";
import { SupabaseClient } from "@supabase/supabase-js";
import { Camera, Trash2 } from "lucide-react";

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
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Compress failed"))), "image/jpeg", 0.8);
    };
    img.onerror = reject;
    img.src = url;
  });

export function PhotoUploader({
  supabase,
  mountainId,
  photos,
  onChange,
  onPreview,
  uploading,
  setUploading,
}: {
  supabase: SupabaseClient;
  mountainId: number;
  photos: string[];
  onChange: (urls: string[]) => void;
  onPreview: (url: string) => void;
  uploading: boolean;
  setUploading: (v: boolean) => void;
}) {
  const handleSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    const files = Array.from(e.target.files).slice(0, 5 - photos.length);
    setUploading(true);
    try {
      const added: string[] = [];
      for (const file of files) {
        const blob = await resizeImage(file);
        const path = `${mountainId}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`;
        const { error } = await supabase.storage.from("climb-photos").upload(path, blob, { contentType: "image/jpeg" });
        if (!error) {
          const { data } = supabase.storage.from("climb-photos").getPublicUrl(path);
          added.push(data.publicUrl);
        }
      }
      onChange([...photos, ...added].slice(0, 5));
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div style={{ marginBottom: "18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: "bold", marginBottom: "8px" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Camera size={15} /> 写真（最大5枚）</span>
        <span style={{ color: "#64748b" }}>{photos.length} / 5枚</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
        {photos.map((url, idx) => (
          <div key={idx} style={{ position: "relative", aspectRatio: "1/1" }}>
            <img src={url} alt="" onClick={() => onPreview(url)} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px", border: "1px solid #cbd5e1" }} />
            <button onClick={() => onChange(photos.filter((_, i) => i !== idx))} style={{ position: "absolute", top: "4px", right: "4px", backgroundColor: "rgba(0,0,0,0.65)", color: "white", border: "none", borderRadius: "999px", width: "24px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><Trash2 size={13} /></button>
          </div>
        ))}
        {photos.length < 5 && (
          <label style={{ aspectRatio: "1/1", border: "2px dashed #cbd5e1", borderRadius: "8px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: uploading ? "wait" : "pointer", color: "#64748b", fontSize: "12px", gap: "4px" }}>
            <Camera size={20} />
            <span>{uploading ? "送信中..." : "追加"}</span>
            <input type="file" accept="image/*" multiple disabled={uploading} onChange={handleSelect} style={{ display: "none" }} />
          </label>
        )}
      </div>
    </div>
  );
}
