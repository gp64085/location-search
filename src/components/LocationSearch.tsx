import { useState } from "react";
import type { Place } from "../api/Place";
import { search } from "../api/search";

interface LocationSearchProps {
  onPlaceClick: (place: Place) => void;
}

function LocationSearch({ onPlaceClick }: LocationSearchProps) {
  const [term, setTerm] = useState<string>("");
  const [places, setPlaces] = useState<Place[]>([]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const placesData = await search(term);
    setPlaces(placesData);
  };

  return (
    <div className="flex flex-col justify-center items-center gap-4 py-3">
      <form className="flex flex-col justify-start" onSubmit={handleSubmit}>
        <label className="font-bold">Search</label>
        <input
          type="text"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className="border border-gray-300 rounded-md shadow-sm focus:border-indigo-300 h-10"
          id="term"
        />
      </form>

      <h1 className="font-bold mt-6">Found Locations</h1>
      <div className="grid grid-cols-[1fr_40px] gap-2 mt-2 items-center justify-center">
        {places.map((place) => (
          <>
          <p className="text-sm">{place.name}</p>
          <button className="bg-blue-500 text-xs text-white font-bold rounded cursor-pointer" onClick={() => onPlaceClick(place)}>Go</button>
          <div className="border-b w-full col-span-2"></div>
          </>
        ))}
      </div>
    </div>
  );
}

export default LocationSearch;
