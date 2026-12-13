export const placeTypes = ["Sahil", "Şehir", "Doğa", "Kültür", "Yeme-İçme"];

export const starterPlaces = [
  {
    id: "datca",
    name: "Eski Datça sokakları",
    city: "Muğla",
    type: "Sahil",
    note: "Taş evlerin arasında acele etmeden kaybol.",
    visited: false,
  },
  {
    id: "safranbolu",
    name: "Safranbolu’da bir sabah",
    city: "Karabük",
    type: "Kültür",
    note: "Avlulu evler, kahve kokusu ve uzun bir yürüyüş.",
    visited: true,
  },
  {
    id: "kazdaglari",
    name: "Kazdağları patikası",
    city: "Balıkesir",
    type: "Doğa",
    note: "Güne erken başla; su matarası almayı unutma.",
    visited: false,
  },
];

export function readPlaces() {
  try {
    const value = JSON.parse(localStorage.getItem("rota-defteri.places") ?? "null");
    return Array.isArray(value) ? value : starterPlaces;
  } catch {
    return starterPlaces;
  }
}

export function savePlaces(places) {
  localStorage.setItem("rota-defteri.places", JSON.stringify(places));
}
