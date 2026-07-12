"use client";

import { CircleMarker, MapContainer, TileLayer, useMapEvents } from "react-leaflet";

import type { Coordinates } from "@/types/domain";

function ClickHandler({ value, onChange }: { value: Coordinates; onChange: (coordinates: Coordinates) => void }) {
  useMapEvents({
    click(event) {
      onChange({ latitude: Number(event.latlng.lat.toFixed(6)), longitude: Number(event.latlng.lng.toFixed(6)) });
    }
  });
  return <CircleMarker center={[value.latitude, value.longitude]} radius={10} pathOptions={{ color: "#fff", weight: 3, fillColor: "#d84a41", fillOpacity: 1 }} />;
}

export default function LocationPickerMap({ value, onChange }: { value: Coordinates; onChange: (coordinates: Coordinates) => void }) {
  return (
    <MapContainer center={[value.latitude, value.longitude]} zoom={13} scrollWheelZoom className="h-72 w-full" aria-label="Escolher localização no mapa">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <ClickHandler value={value} onChange={onChange} />
    </MapContainer>
  );
}
