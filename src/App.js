import React, { useState, useMemo } from "react";
import Map from "./components/Map";
import RoadInfo from "./components/RoadInfo";
import FilterPanel from "./components/FilterPanel";
import { roadsData } from "./data/roadsData";
import "./App.css";

function App() {
  const [selectedRoad, setSelectedRoad] = useState(null);
  const [filters, setFilters] = useState({
    showByStatus: true,
    status: null,
    type: null,
  });

  const filteredRoads = useMemo(() => {
    return roadsData.filter((road) => {
      if (filters.status && road.status !== filters.status) return false;
      if (filters.type && road.type !== filters.type) return false;
      return true;
    });
  }, [filters]);

  const handleRoadClick = (road) => {
    setSelectedRoad(road);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    // Clear selection if the selected road is filtered out
    if (selectedRoad) {
      const isStillVisible = filteredRoads.some(
        (r) => r.id === selectedRoad.id
      );
      if (!isStillVisible) {
        setSelectedRoad(null);
      }
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Syrian Roads Path Analysis</h1>
        <p>
          Interactive map for analyzing international and national roads in
          Syria
        </p>
      </header>
      <div className="app-content">
        <aside className="sidebar-left">
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            roads={filteredRoads}
            selectedRoad={selectedRoad}
            onRoadSelect={handleRoadClick}
          />
        </aside>
        <main className="map-area">
          <Map
            roads={filteredRoads}
            selectedRoad={selectedRoad}
            onRoadClick={handleRoadClick}
            filters={filters}
          />
        </main>
        <aside className="sidebar-right">
          <RoadInfo road={selectedRoad} />
        </aside>
      </div>
    </div>
  );
}

export default App;
