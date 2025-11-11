import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView({ vehiclePositions }) {
  return (
    <MapContainer center={[37.77, -122.42]} zoom={5} style={{ height: 400 }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {vehiclePositions.map((v, i) => (
        <Marker key={i} position={[v.lat, v.lng]} />
      ))}
      <Polyline positions={vehiclePositions.map((v) => [v.lat, v.lng])} />
    </MapContainer>
  );
}
