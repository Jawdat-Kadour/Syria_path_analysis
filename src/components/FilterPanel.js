import React from "react";
import "./FilterPanel.css";

function FilterPanel({
  filters,
  onFilterChange,
  roads,
  selectedRoad,
  onRoadSelect,
}) {
  const statusCounts = roads.reduce((acc, road) => {
    acc[road.status] = (acc[road.status] || 0) + 1;
    return acc;
  }, {});

  const typeCounts = roads.reduce((acc, road) => {
    acc[road.type] = (acc[road.type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="filter-panel">
      <div className="filter-section">
        <h3>Filters</h3>

        <div className="filter-group">
          <label>Show by:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="showBy"
                value="status"
                checked={filters.showByStatus}
                onChange={() =>
                  onFilterChange({ ...filters, showByStatus: true })
                }
              />
              Status
            </label>
            <label>
              <input
                type="radio"
                name="showBy"
                value="type"
                checked={!filters.showByStatus}
                onChange={() =>
                  onFilterChange({ ...filters, showByStatus: false })
                }
              />
              Type
            </label>
          </div>
        </div>

        <div className="filter-group">
          <label>Filter by Status:</label>
          <select
            value={filters.status || ""}
            onChange={(e) =>
              onFilterChange({ ...filters, status: e.target.value || null })
            }
          >
            <option value="">All Statuses</option>
            <option value="operational">
              Operational ({statusCounts.operational || 0})
            </option>
            <option value="partially_operational">
              Partially Operational ({statusCounts.partially_operational || 0})
            </option>
            <option value="under_construction">
              Under Construction ({statusCounts.under_construction || 0})
            </option>
            <option value="closed">Closed ({statusCounts.closed || 0})</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Filter by Type:</label>
          <select
            value={filters.type || ""}
            onChange={(e) =>
              onFilterChange({ ...filters, type: e.target.value || null })
            }
          >
            <option value="">All Types</option>
            <option value="international">
              International ({typeCounts.international || 0})
            </option>
            <option value="national">
              National ({typeCounts.national || 0})
            </option>
          </select>
        </div>

        <button
          className="clear-filters-btn"
          onClick={() =>
            onFilterChange({ showByStatus: true, status: null, type: null })
          }
        >
          Clear All Filters
        </button>
      </div>

      <div className="roads-list-section">
        <h3>Roads List ({roads.length})</h3>
        <div className="roads-list">
          {roads.map((road) => (
            <div
              key={road.id}
              className={`road-list-item ${
                selectedRoad && selectedRoad.id === road.id ? "selected" : ""
              }`}
              onClick={() => onRoadSelect(road)}
            >
              <div className="road-list-item-header">
                <h4>{road.name}</h4>
                <span
                  className={`road-status-indicator status-${road.status}`}
                ></span>
              </div>
              <div className="road-list-item-details">
                <span>{road.length} km</span>
                <span className="road-type-badge">{road.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilterPanel;
