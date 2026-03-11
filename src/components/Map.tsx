import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { Coords } from "../types";

type Props = {
  coords: Coords
  onMapClick: (lat:number, lon:number)=>void
};

export default function Map({coords, onMapClick}: Props) {
  const {lat,lon}= coords;
  return (
    <MapContainer center={[lat, lon]} zoom={5} scrollWheelZoom={false} style={{ height: "300px", width: "100%" }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapClick onMapClick={onMapClick} />
      <Marker position={[lat, lon]} />
    </MapContainer>
  );
}

function MapClick({ onMapClick }: { onMapClick: (lat:number, lon:number)=>void }) {
  // using useMap hook
  const map = useMap();

  map.on("click", (e)=>{
    console.log(e)
    map.panTo([e.latlng.lat, e.latlng.lng])
    onMapClick(e.latlng.lat, e.latlng.lng);
})
  return null;
}