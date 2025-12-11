import { MapContainer, TileLayer, useMap, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import { useEffect } from "react";

// Fix default marker icons
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.setIcon(DefaultIcon);

function Routing({ start, end }) {
  const map = useMap();

  useEffect(() => {
    if (!start || !end) return;

    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(start.lat, start.lng),
        L.latLng(end.lat, end.lng),
      ],
      routeWhileDragging: false,
      showAlternatives: false,
      addWaypoints: false,
      lineOptions: {
        styles: [{ color: "blue", opacity: 0.7, weight: 5 }],
      },
    }).addTo(map);

    return () => {
      map.removeControl(routingControl);
    };
  }, [start, end, map]);

  return null;
}

export default function Map({ start, end, startName = "Start", endName = "End" }) {
  if (!start || !end) {
    return <div className="text-center text-gray-400">Loading map...</div>;
  }

  // Calculate center point between start and end
  const centerLat = (start.lat + end.lat) / 2;
  const centerLng = (start.lng + end.lng) / 2;

  return (
    <div style={{ height: "400px", width: "100%", borderRadius: "12px", overflow: "hidden" }}>
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Start Marker */}
        <Marker position={[start.lat, start.lng]}>
          <Popup>
            <div style={{ textAlign: "center" }}>
              <strong>📍 From: {startName}</strong>
            </div>
          </Popup>
        </Marker>

        {/* End Marker */}
        <Marker position={[end.lat, end.lng]}>
          <Popup>
            <div style={{ textAlign: "center" }}>
              <strong>🎯 To: {endName}</strong>
            </div>
          </Popup>
        </Marker>

        {/* Routing Line */}
        <Routing start={start} end={end} />
      </MapContainer>
    </div>
  );
}
