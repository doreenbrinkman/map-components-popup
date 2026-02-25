import { useState } from "react";
import "@esri/calcite-components/components/calcite-button";
import { ParquetMap } from "./components/ParquetMap";

export function App(): React.JSX.Element | null {
  const [isMapOpen, setIsMapOpen] = useState(true);

  return isMapOpen ? (
    <div className="app-container">
      <div className="map-controls">
        <calcite-button appearance="solid" onClick={() => setIsMapOpen(false)}>
          Close Map
        </calcite-button>
      </div>
      <ParquetMap onClose={() => setIsMapOpen(false)} />
    </div>
  ) : null;
}
