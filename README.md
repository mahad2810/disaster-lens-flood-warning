# DisasterLens Frontend (Next.js 14)

The frontend client for DisasterLens, an advanced urban flood warning system built for the Samsung Innovation Campus.

This application provides a highly polished, mobile-first, responsive interface featuring a real-time glowing 3D WebGL map of the city's flood vulnerabilities.

## Technology Stack
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS, Shadcn UI
- **3D Rendering**: Deck.gl & MapLibre for handling 700,000+ geospatial coordinates smoothly in the browser via WebGL.
- **State**: React hooks seamlessly managing debounced API calls to the Python backend.

## Features
- **Dynamic Risk Sliders**: Users can override live weather data to simulate extreme future climate scenarios.
- **Threat Level Monitoring**: Instant updates to city-wide Threat Badges based on ensemble model outputs.
- **Real-Time Data Visualization**: Fluid, color-coded particle maps reacting instantly to backend inference grids.

## Running Locally

1. Install Node modules:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000` to interact with the map!

Make sure the FastAPI backend is running simultaneously on port `8000`.
