import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import { usePhotos } from "../hooks/UsePhotos";
import YearNav from "../components/YearNav";
import MonthBar from "../components/MonthBar";
import PhotoCard from "../components/PhotoCard";
import Lightbox from "../components/Lightbox";
import type { Photo } from "../types/index";
import { useStaggeredReveal } from "../hooks/useStaggeredReveal";
import SkeletonGrid from '../components/SkeletonGrid'

export default function Gallery() {
  const { role } = useAuth();
  const navigate = useNavigate();
  const [year, setYear] = useState(2025);
  const [month, setMonth] = useState<number | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<Photo | null>(null);

  const { photos, loading, error } = usePhotos(year, month);
  const { setRef } = useStaggeredReveal(photos);

  const availableMonths = useMemo(() => {
    return [...new Set(photos.map((p) => p.month))].sort((a, b) => a - b);
  }, [photos]);

  async function handleSignOut() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <div
      style={{ minHeight: "100vh", background: "#0d0c0b", color: "#f0e6d0" }}
    >
      {/* Header */}
      <header
        className="site-header"
        style={{
          padding: "56px 48px 32px",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,220,160,0.10)",
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(2.4rem, 5vw, 4.2rem)",
              fontWeight: 300,
              color: "#f0e6d0",
              lineHeight: 1,
            }}
          >
            Bram <em style={{ fontStyle: "italic", color: "#d4a24c" }}>&</em>{" "}
            Sahiba
          </h1>
          <span
            style={{
              display: "block",
              marginTop: 6,
              fontSize: "0.85rem",
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 300,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(240,230,208,0.45)",
            }}
          >
            Together since 2023 · a love story in pictures
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {role === "admin" && (
            <button
              onClick={() => navigate("/upload")}
              style={{
                background: "rgba(212,162,76,0.18)",
                border: "1px solid #d4a24c",
                borderRadius: 4,
                padding: "8px 20px",
                cursor: "pointer",
                color: "#d4a24c",
                fontSize: "0.72rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              Upload
            </button>
          )}
          <button
            onClick={handleSignOut}
            style={{
              background: "none",
              border: "1px solid rgba(255,220,160,0.15)",
              borderRadius: 4,
              padding: "8px 20px",
              cursor: "pointer",
              color: "rgba(240,230,208,0.45)",
              fontSize: "0.72rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            Sign out
          </button>
        </div>
      </header>

      <YearNav
        activeYear={year}
        onChange={(y: any) => {
          setYear(y);
          setMonth(null);
        }}
      />
      <MonthBar
        activeMonth={month}
        availableMonths={availableMonths}
        onChange={setMonth}
      />

      {/* Grid */}
      <div
        className="photo-grid"
        style={{ padding: "40px 48px 80px", columns: "3 280px", columnGap: 16 }}
      >
        {loading && <SkeletonGrid />}
        {error && <p style={{ color: "#e07070" }}>Error: {error}</p>}
        {!loading && photos.length === 0 && (
          <p
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontStyle: "italic",
              color: "rgba(240,230,208,0.45)",
              fontSize: "1.4rem",
            }}
          >
            No memories for this period yet…
          </p>
        )}
        {photos.map((photo, i) => (
          <div key={photo.id} ref={setRef(photo.id)} style={{ opacity: 0 }}>
            <PhotoCard
              photo={photo}
              onClick={setLightboxPhoto}
              animationDelay={i * 45}
            />
          </div>
        ))}
      </div>

      {lightboxPhoto && (
        <Lightbox
          photo={lightboxPhoto}
          onClose={() => setLightboxPhoto(null)}
        />
      )}
    </div>
  );
}
