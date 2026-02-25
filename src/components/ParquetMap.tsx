import { useEffect, useRef } from "react";
import Map from "@arcgis/core/Map";
//import FeatureLayer from "@arcgis/core/layers/FeatureLayer";
import ParquetLayer from "@arcgis/core/layers/ParquetLayer";

import "@arcgis/map-components/components/arcgis-map";
import "@arcgis/map-components/components/arcgis-popup";
import "@esri/calcite-components/components/calcite-shell";
import "@esri/calcite-components/components/calcite-shell-panel";
import "@esri/calcite-components/components/calcite-panel";

let sharedMap: Map | null = null;

type ParquetMapProps = {
  onClose?: () => void;
};

export function ParquetMap({ onClose }: ParquetMapProps): React.JSX.Element {
  const mapElementRef = useRef<HTMLArcgisMapElement | null>(null);

  useEffect(() => {
    const viewElement = mapElementRef.current;
    if (!viewElement) {
      return;
    }

    if (!sharedMap) {
      const layer = new ParquetLayer({
        urls: [
          "https://jsapi.maps.arcgis.com/sharing/rest/content/items/6ab6f959c1684eb5a54db91644a89747/data",
        ],
      });
      // const layer = new FeatureLayer({
      //   url: "https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/ACS_Marital_Status_Boundaries/FeatureServer/2",
      // });

      sharedMap = new Map({
        basemap: {
          portalItem: {
            id: "3582b744bba84668b52a16b0b6942544",
          },
        },
        layers: [layer],
      });
    }

    viewElement.map = sharedMap;
    viewElement.constraints.minScale = 36978595.474472;

    // NOTE: clearing out the popup eliminates the console errors
    // return () => {
    //   const mapEl = mapElementRef.current;
    //   if (mapEl && mapEl.popup) {
    //     mapEl.popup.clear();
    //   }
    // };
  }, []);

  return (
    <calcite-shell>
      <calcite-shell-panel slot="panel-start" width="l">
        <calcite-panel closable oncalcitePanelClose={onClose}>
          <arcgis-map center="-98.3098, 38.2465" zoom={12} ref={mapElementRef}>
            <arcgis-popup
              slot="popup"
              defaultPopupTemplateEnabled
            ></arcgis-popup>
          </arcgis-map>
        </calcite-panel>
      </calcite-shell-panel>
    </calcite-shell>
  );
}
