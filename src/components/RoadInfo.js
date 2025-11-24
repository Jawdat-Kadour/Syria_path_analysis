import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import "./RoadInfo.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function RoadInfo({ road }) {
  if (!road) {
    return (
      <div className="road-info">
        <div className="road-info-placeholder">
          <h2>Select a road to view details</h2>
          <p>
            Click on any road on the map or from the list to see detailed
            information and analysis.
          </p>
        </div>
      </div>
    );
  }

  // Traffic data chart
  const trafficData = {
    labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"],
    datasets: [
      {
        label: "Traffic Volume",
        data: [
          road.trafficData.averageDailyTraffic * 0.3,
          road.trafficData.averageDailyTraffic * 0.2,
          road.trafficData.averageDailyTraffic * 1.2,
          road.trafficData.averageDailyTraffic * 0.8,
          road.trafficData.averageDailyTraffic * 1.3,
          road.trafficData.averageDailyTraffic * 0.9,
        ],
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        tension: 0.4,
      },
    ],
  };

  // Status distribution chart
  const statusData = {
    labels: [
      "Operational",
      "Partially Operational",
      "Under Construction",
      "Closed",
    ],
    datasets: [
      {
        data: [60, 25, 10, 5],
        backgroundColor: [
          "rgba(34, 197, 94, 0.8)",
          "rgba(245, 158, 11, 0.8)",
          "rgba(59, 130, 246, 0.8)",
          "rgba(239, 68, 68, 0.8)",
        ],
        borderColor: [
          "rgb(34, 197, 94)",
          "rgb(245, 158, 11)",
          "rgb(59, 130, 246)",
          "rgb(239, 68, 68)",
        ],
        borderWidth: 2,
      },
    ],
  };

  const trafficOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Daily Traffic Pattern",
        font: {
          size: 16,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Vehicles per Hour",
        },
      },
    },
  };

  const statusOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
      title: {
        display: true,
        text: "Road Network Status Distribution",
        font: {
          size: 16,
        },
      },
    },
  };

  return (
    <div className="road-info">
      <div className="road-info-header">
        <h2>{road.name}</h2>
        <div className="road-badges">
          <span className={`badge badge-${road.status}`}>
            {road.status.replace("_", " ").toUpperCase()}
          </span>
          <span className={`badge badge-${road.type}`}>
            {road.type.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="road-info-content">
        <div className="info-section">
          <h3>Basic Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Length:</span>
              <span className="info-value">{road.length} km</span>
            </div>
            <div className="info-item">
              <span className="info-label">Status:</span>
              <span className="info-value">
                {road.status.replace("_", " ")}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Type:</span>
              <span className="info-value">{road.type}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Avg. Daily Traffic:</span>
              <span className="info-value">
                {road.trafficData.averageDailyTraffic.toLocaleString()} vehicles
              </span>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h3>Historical Significance</h3>
          <p>{road.historicalSignificance}</p>
        </div>

        <div className="info-section">
          <h3>Current Status</h3>
          <p>{road.currentStatus}</p>
        </div>

        <div className="info-section">
          <h3>Traffic Information</h3>
          <div className="traffic-details">
            <div className="traffic-item">
              <strong>Peak Hours:</strong> {road.trafficData.peakHours}
            </div>
            <div className="traffic-item">
              <strong>Congestion Level:</strong>
              <span
                className={`congestion-level congestion-${road.trafficData.congestionLevel}`}
              >
                {road.trafficData.congestionLevel}
              </span>
            </div>
          </div>
        </div>

        <div className="charts-section">
          <div className="chart-container">
            <Line data={trafficData} options={trafficOptions} />
          </div>
          <div className="chart-container">
            <Doughnut data={statusData} options={statusOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoadInfo;
