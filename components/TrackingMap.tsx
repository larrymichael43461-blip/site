'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Shipment } from '@/lib/db';

// Fix Leaflet default icon issue
const DefaultIcon = L.icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface TrackingMapProps {
  shipment: Shipment;
}

export default function TrackingMap({ shipment }: TrackingMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize map
    if (!map.current) {
      map.current = L.map(mapContainer.current).setView(
        [shipment.latitude, shipment.longitude],
        13
      );

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map.current);
    }

    // Update marker position
    if (markerRef.current) {
      markerRef.current.setLatLng([shipment.latitude, shipment.longitude]);
    } else {
      markerRef.current = L.marker([shipment.latitude, shipment.longitude], {
        icon: DefaultIcon,
      })
        .bindPopup(
          `<div class="text-sm"><strong>${shipment.trackingId}</strong><br/>${shipment.status}</div>`
        )
        .addTo(map.current!);
    }

    // Center map on marker
    map.current.setView([shipment.latitude, shipment.longitude], 13);
  }, [shipment.latitude, shipment.longitude, shipment.trackingId, shipment.status]);

  return <div ref={mapContainer} className="w-full h-full" />;
}
