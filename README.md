# Syrian Roads Path Analysis

An interactive map application for analyzing international and national roads in Syria. Built with React and Leaflet.js.

## Features

- **Interactive Map**: Explore Syrian roads on an interactive map with zoom and pan capabilities
- **Road Information**: View detailed information about each road including:
  - Road name and length
  - Historical significance
  - Current status
  - Traffic data and patterns
- **Filtering**: Filter roads by status (operational, partially operational, etc.) or type (international, national)
- **Visual Analysis**: Interactive charts showing:
  - Daily traffic patterns
  - Road network status distribution
- **Road Highlighting**: Selected roads are highlighted on the map
- **Responsive Design**: Works on desktop and mobile devices

## Technologies Used

- **React 18**: Modern React with hooks
- **Leaflet.js**: Interactive mapping library
- **React-Leaflet**: React bindings for Leaflet
- **Chart.js**: Data visualization library
- **React-Chartjs-2**: React wrapper for Chart.js

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
  ├── components/
  │   ├── Map.js          # Main map component
  │   ├── RoadInfo.js     # Road details and charts
  │   └── FilterPanel.js  # Filtering and road list
  ├── data/
  │   └── roadsData.js    # Road data
  ├── App.js              # Main application component
  └── index.js            # Entry point
```

## Usage

1. **Select a Road**: Click on any road on the map or from the roads list in the left panel
2. **View Details**: Road information and analysis will appear in the right panel
3. **Filter Roads**: Use the filter panel to filter by status or type
4. **Toggle View**: Switch between status-based and type-based coloring
5. **Explore Charts**: View traffic patterns and network statistics in the charts

## Road Data

The application includes sample data for major Syrian roads:
- M4 Highway (Aleppo-Latakia)
- M5 Highway (Damascus-Aleppo)
- M1 Highway (Damascus-Beirut)
- M2 Highway (Damascus-Amman)
- M20 Highway (Aleppo-Turkey Border)
- M42 Highway (Homs-Palmyra)
- M45 Highway (Deir ez-Zor-Baghdad Route)
- Coastal Highway (Tartus-Latakia)

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## License

This project is open source and available for educational purposes.

