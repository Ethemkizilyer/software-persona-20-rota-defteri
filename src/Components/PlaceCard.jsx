import React from "react";

const artByType = {
  Sahil: "art-coast",
  Şehir: "art-city",
  Doğa: "art-mountain",
  Kültür: "art-heritage",
  "Yeme-İçme": "art-table",
};

export default function PlaceCard({ place, index, onEdit, onDelete, onToggle }) {
  return (
    <article className={`place-card reveal reveal-${index % 3}`} style={{ "--card-index": index }}>
      <div className={`place-art ${artByType[place.type] ?? "art-city"}`}>
        <span className="art-sun" />
        <span className="art-hill art-hill-back" />
        <span className="art-hill art-hill-front" />
        <span className="art-caption">{place.type}</span>
        <button className={`visited-stamp ${place.visited ? "is-visited" : ""}`} onClick={() => onToggle(place.id)} aria-label={place.visited ? "Gidildi olarak işaretli, planlandı yap" : "Gidildi olarak işaretle"}>
          {place.visited ? "GİDİLDİ ✓" : "SIRADA"}
        </button>
      </div>
      <div className="card-copy">
        <div className="card-location"><span className="pin">✳</span> {place.city}</div>
        <h3>{place.name}</h3>
        <p>{place.note || "Bu durak için henüz bir not yok."}</p>
        <div className="card-actions">
          <button onClick={() => onEdit(place)} aria-label={`${place.name} kaydını düzenle`}>Düzenle <span aria-hidden="true">↗</span></button>
          <button className="delete-link" onClick={() => onDelete(place.id)} aria-label={`${place.name} kaydını sil`}>Sil</button>
        </div>
      </div>
    </article>
  );
}
