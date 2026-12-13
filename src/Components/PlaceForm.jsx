import React from "react";

import { placeTypes } from "../interfaces/place.js";

export default function PlaceForm({ place, onSave, onCancel }) {
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSave({
      name: String(data.get("name")).trim(),
      city: String(data.get("city")).trim(),
      type: String(data.get("type")),
      note: String(data.get("note")).trim(),
      visited: data.get("visited") === "on",
    });
    event.currentTarget.reset();
  }

  return (
    <form className="place-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="eyebrow">{place ? "ROTANI DÜZENLE" : "YENİ BİR DURAK"}</span>
        <h2>{place ? "Planı güncelle" : "Aklındaki yeri ekle"}</h2>
      </div>
      <label>
        Yer adı
        <input name="name" defaultValue={place?.name} placeholder="Örn. Eski Datça sokakları" required maxLength="70" />
      </label>
      <div className="form-row">
        <label>
          Şehir
          <input name="city" defaultValue={place?.city} placeholder="Şehir" required maxLength="40" />
        </label>
        <label>
          Tür
          <select name="type" defaultValue={place?.type ?? placeTypes[0]}>
            {placeTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
      </div>
      <label>
        Kendine bir not
        <textarea name="note" defaultValue={place?.note} placeholder="Oraya varınca ne yapmak istersin?" rows="2" maxLength="160" />
      </label>
      <label className="check-label">
        <input type="checkbox" name="visited" defaultChecked={place?.visited ?? false} />
        Buraya zaten gittim
      </label>
      <div className="form-actions">
        <button className="button button-primary" type="submit">{place ? "Değişiklikleri kaydet" : "Rotama ekle"} <span aria-hidden="true">↗</span></button>
        {place && <button className="button button-quiet" type="button" onClick={onCancel}>Vazgeç</button>}
      </div>
    </form>
  );
}
