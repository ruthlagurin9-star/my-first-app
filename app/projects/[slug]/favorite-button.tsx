"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      onClick={() => setIsFavorite(!isFavorite)}
      className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}
