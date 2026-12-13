import React, { useEffect, useMemo, useState } from "react";
import PlaceCard from "../Components/PlaceCard.jsx";
import PlaceForm from "../Components/PlaceForm.jsx";
import { readPlaces, savePlaces } from "../interfaces/place.js";

export default function HomePage() {
  const [places, setPlaces] = useState(readPlaces);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Tümü");

  useEffect(() => savePlaces(places), [places]);

  const visitedCount = places.filter((place) => place.visited).length;
  const visiblePlaces = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("tr");
    return places.filter((place) => {
      const matchesQuery = !normalized || `${place.name} ${place.city} ${place.note}`.toLocaleLowerCase("tr").includes(normalized);
      const matchesFilter = filter === "Tümü" || (filter === "Gidildi" ? place.visited : !place.visited);
      return matchesQuery && matchesFilter;
    });
  }, [places, query, filter]);

  function savePlace(values) {
    if (editing) {
      setPlaces((current) => current.map((place) => place.id === editing.id ? { ...place, ...values } : place));
      setEditing(null);
      return;
    }
    setPlaces((current) => [{ id: crypto.randomUUID(), ...values }, ...current]);
  }

  function deletePlace(id) {
    setPlaces((current) => current.filter((place) => place.id !== id));
    if (editing?.id === id) setEditing(null);
  }

  function toggleVisited(id) {
    setPlaces((current) => current.map((place) => place.id === id ? { ...place, visited: !place.visited } : place));
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Rota Defteri ana sayfa"><span className="brand-mark">r.</span> rota defteri</a>
        <div className="topbar-note"><span className="live-dot" /> KENDİ KÜÇÜK ATLASIN</div>
        <a className="topbar-link" href="#places">Rotam <span>{places.length.toString().padStart(2, "0")}</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="eyebrow">YAVAŞLA · MERAK ET · YOLA ÇIK</span>
          <h1>Güzel yerler,<br /><em>aklında</em> kalmasın.</h1>
          <p>Bir gün gitmek istediğin yerleri biriktir. Küçük notlar bırak. Sonra, kendine bir rota çiz.</p>
          <div className="hero-stats">
            <div><strong>{places.length.toString().padStart(2, "0")}</strong><span>kaydedilen durak</span></div>
            <i />
            <div><strong>{visitedCount.toString().padStart(2, "0")}</strong><span>anıya dönüşen</span></div>
          </div>
          <a className="text-link" href="#places">Defterime bak <span>↓</span></a>
        </div>
        <div className="hero-side">
          <div className="hero-poster" aria-label="Rota Defteri için dekoratif çizim">
            <div className="poster-sun" />
            <div className="poster-ring ring-one" />
            <div className="poster-ring ring-two" />
            <div className="poster-horizon" />
            <span className="poster-label">HER YOL<br />BİR YERDE<br /><b>BAŞLAR.</b></span>
            <span className="poster-coordinate">38° 25' N / 27° 08' E</span>
            <span className="poster-stamp">RD<br />№ 01</span>
          </div>
          <span className="poster-note">Bir sonraki güzel yerini<br />sen seç.</span>
          <span className="hero-index">01 — 04 / KENDİ ATLASIN</span>
        </div>
      </section>

      <section className="workspace" id="places">
        <aside className="form-column">
          <PlaceForm key={editing?.id ?? "new"} place={editing} onSave={savePlace} onCancel={() => setEditing(null)} />
          <div className="privacy-note"><span>✳</span><p>Notların bu tarayıcıda saklanır.<br />Defter senin, rota senin.</p></div>
        </aside>
        <section className="list-column" aria-label="Kaydedilen yerler">
          <div className="section-heading">
            <div><span className="eyebrow">YOL NOTLARIN</span><h2>Durakların<span className="heading-period">.</span></h2></div>
            <span className="result-count">{visiblePlaces.length} YER</span>
          </div>
          <div className="list-tools">
            <label className="search-box"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Yer ya da şehir ara" aria-label="Yer veya şehir ara" /></label>
            <div className="filter-tabs" role="group" aria-label="Ziyaret durumuna göre filtrele">
              {["Tümü", "Sırada", "Gidildi"].map((option) => <button key={option} className={filter === option ? "active" : ""} onClick={() => setFilter(option)}>{option}</button>)}
            </div>
          </div>
          {visiblePlaces.length ? (
            <div className="places-grid">
              {visiblePlaces.map((place, index) => <PlaceCard key={place.id} place={place} index={index} onEdit={setEditing} onDelete={deletePlace} onToggle={toggleVisited} />)}
            </div>
          ) : (
            <div className="empty-state"><span>◎</span><h3>Burada henüz bir iz yok.</h3><p>Aramanı değiştir ya da yeni bir durak ekle.</p></div>
          )}
          <footer className="page-footer"><span>ROTA DEFTERİ · KÜÇÜK BİR YOL ARKADAŞI</span><span>YOL AÇIK.</span></footer>
        </section>
      </section>
    </main>
  );
}
