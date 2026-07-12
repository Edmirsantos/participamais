"use client";

import type { LatLngBoundsExpression } from "leaflet";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import { useEffect, useMemo } from "react";

import type { CommunityProblem, Organization } from "@/types/domain";

function FitMap({ bounds }: { bounds: LatLngBoundsExpression }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(bounds, { padding: [32, 32], maxZoom: 11 });
  }, [bounds, map]);
  return null;
}

export default function CommunityMap({ problems, organizations }: { problems: CommunityProblem[]; organizations: Organization[] }) {
  const bounds = useMemo<LatLngBoundsExpression>(() => {
    const points = [...problems.map((item) => [item.coordinates.latitude, item.coordinates.longitude] as [number, number]), ...organizations.map((item) => [item.coordinates.latitude, item.coordinates.longitude] as [number, number])];
    return points.length > 0 ? points : [[0.32, 6.72], [0.36, 6.76]];
  }, [organizations, problems]);

  return (
    <MapContainer center={[0.3365, 6.7273]} zoom={10} scrollWheelZoom={false} className="h-full min-h-[28rem] w-full" aria-label="Mapa de problemas e organizações">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <FitMap bounds={bounds} />
      {problems.map((problem) => (
        <CircleMarker key={`problem-${problem.id}`} center={[problem.coordinates.latitude, problem.coordinates.longitude]} radius={9} pathOptions={{ color: "#ffffff", weight: 2, fillColor: "#d84a41", fillOpacity: 0.95 }}>
          <Popup><div className="min-w-48"><p className="text-xs font-semibold uppercase text-red-700">Problema comunitário</p><strong className="mt-1 block">{problem.title}</strong><p>{problem.locality}, {problem.district}</p><a href={`/problemas/${problem.id}`}>Ver detalhe</a></div></Popup>
        </CircleMarker>
      ))}
      {organizations.map((organization) => (
        <CircleMarker key={`org-${organization.id}`} center={[organization.coordinates.latitude, organization.coordinates.longitude]} radius={9} pathOptions={{ color: "#ffffff", weight: 2, fillColor: "#1578c6", fillOpacity: 0.95 }}>
          <Popup><div className="min-w-48"><p className="text-xs font-semibold uppercase text-blue-700">Organização</p><strong className="mt-1 block">{organization.name}</strong><p>{organization.district}</p><a href={`/organizacoes/${organization.id}`}>Ver perfil</a></div></Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
