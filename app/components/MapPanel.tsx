"use client";

import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, ZoomControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type Props = {
  lat: number;
  lng: number;
  zoom?: number;
  label?: string;
};

export default function MapPanel({ lat, lng, zoom = 15, label = "Breath Spa" }: Props) {
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    const t = setTimeout(() => mapRef.current?.invalidateSize(), 50);
    return () => clearTimeout(t);
  }, []);

  const pin = L.divIcon({
    className: "breath-pin",
    html: `
      <span class="breath-pin__pulse"></span>
      <span class="breath-pin__pulse breath-pin__pulse--lag"></span>
      <span class="breath-pin__dot">
        <span class="breath-pin__inner"></span>
      </span>
      <span class="breath-pin__label">${label}</span>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });

  return (
    <MapContainer
      ref={mapRef}
      center={[lat, lng]}
      zoom={zoom}
      scrollWheelZoom={false}
      zoomControl={false}
      attributionControl={false}
      className="h-full w-full"
      data-lenis-prevent
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        subdomains={["a", "b", "c", "d"]}
        maxZoom={19}
      />
      <ZoomControl position="bottomright" />
      <Marker position={[lat, lng]} icon={pin} />
    </MapContainer>
  );
}
