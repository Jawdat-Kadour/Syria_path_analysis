import React, { useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { roadStatusColors, roadTypeColors } from "../data/roadsData";
import "./Map.css";

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// Component to handle map bounds
function MapBounds({ roads }) {
  const map = useMap();

  useEffect(() => {
    if (roads.length > 0) {
      const bounds = L.latLngBounds(roads.flatMap((road) => road.coordinates));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [map, roads]);

  return null;
}

function Map({ roads, selectedRoad, onRoadClick, filters }) {
  const mapRef = useRef(null);

  const getRoadColor = (road) => {
    if (selectedRoad && selectedRoad.id === road.id) {
      return "#ff0000"; // Highlight selected road in red
    }
    return filters.showByStatus
      ? roadStatusColors[road.status]
      : roadTypeColors[road.type] || "#666";
  };

  const getRoadWeight = (road) => {
    return selectedRoad && selectedRoad.id === road.id ? 6 : 4;
  };

  const filteredRoads = roads.filter((road) => {
    if (filters.status && road.status !== filters.status) return false;
    if (filters.type && road.type !== filters.type) return false;
    return true;
  });

  return (
    <div className="map-container">
      <MapContainer
        center={[35.0, 38.0]}
        zoom={7}
        style={{ height: "100%", width: "100%" }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapBounds roads={filteredRoads} />
        {filteredRoads.map((road) => (
          <Polyline
            key={road.id}
            positions={road.coordinates}
            pathOptions={{
              color: getRoadColor(road),
              weight: getRoadWeight(road),
              opacity: 0.8,
            }}
            eventHandlers={{
              click: () => onRoadClick(road),
            }}
          >
            <Popup>
              <div className="road-popup">
                <h3>{road.name}</h3>
                <p>
                  <strong>Length:</strong> {road.length} km
                </p>
                <p>
                  <strong>Status:</strong> {road.status.replace("_", " ")}
                </p>
                <p>
                  <strong>Type:</strong> {road.type}
                </p>
                <button onClick={() => onRoadClick(road)}>View Details</button>
              </div>
            </Popup>
          </Polyline>
        ))}
      </MapContainer>
    </div>
  );
}

export default Map;
