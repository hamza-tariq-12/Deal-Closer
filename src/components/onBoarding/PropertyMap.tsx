/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import proj4 from "proj4";

// Fix marker icon issue
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x.src ?? markerIcon2x,
  iconUrl: markerIcon.src ?? markerIcon,
  shadowUrl: markerShadow.src ?? markerShadow,
});

// Props
interface PropertyMapProps {
  lat: number;
  long: number;
  wkid: number;
}

const RecenterMap = ({ latlng }: { latlng: { lat: number; lng: number } }) => {
  const map = useMap();

  useEffect(() => {
    if (latlng) {
      map.setView([latlng.lat, latlng.lng], 18); // 18 is zoom
    }
  }, [latlng, map]);

  return null;
};

const PropertyMap: React.FC<PropertyMapProps> = ({ lat, long, wkid }) => {
  const [latlng, setLatlng] = useState<{ lat: number; lng: number } | null>(
    null
  );
  //console.log("lat",lat);
  //console.log("lng",long);
  //console.log("wkid",wkid);
  useEffect(() => {
    if (lat !== undefined && long !== undefined && wkid !== undefined) {
      //console.log("coordinates received:", { lat, long, wkid });

      if (wkid === 2056) {
        // Swiss LV95 to WGS84
        proj4.defs(
          "EPSG:2056",
          "+proj=somerc +lat_0=46.95240555555556 +lon_0=7.439583333333333 +k_0=1 +x_0=2600000 +y_0=1200000 +ellps=bessel +units=m +no_defs"
        );
        const [lng, latConverted] = proj4("EPSG:2056", "WGS84", [long, lat]);
        setLatlng({ lat: latConverted, lng });
      } else if (wkid === 21781) {
        // Swiss LV03 to WGS84
        proj4.defs(
          "EPSG:21781",
          "+proj=somerc +lat_0=46.95240555555556 +lon_0=7.439583333333333 +k_0=1 +x_0=600000 +y_0=200000 +ellps=bessel +units=m +no_defs"
        );
        const [lng, latConverted] = proj4("EPSG:21781", "WGS84", [long, lat]);
        setLatlng({ lat: latConverted, lng });
      } else if (wkid === 4326) {
        // Already in WGS84 (lat/long)
        setLatlng({ lat, lng: long });
      } else {
        console.error("Unknown spatialReference:", wkid);
      }
    }
  }, [lat, long, wkid]);

  if (
    lat === undefined ||
    long === undefined ||
    wkid === undefined ||
    !latlng
  ) {
    return <p className='mt-4'>No location data available.</p>;
  }

  return (
    <div className='w-full h-full'>
      <MapContainer
        center={[latlng.lat, latlng.lng]}
        zoom={18}
        scrollWheelZoom={true}
        className='h-full w-full rounded-md'
      >
        <TileLayer
          url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
          attribution='&copy; OpenStreetMap contributors'
        />
        <Marker position={[latlng.lat, latlng.lng]}>
          <Popup>Property Location</Popup>
        </Marker>

        {/* Recenter map when latlng changes */}
        <RecenterMap latlng={latlng} />
      </MapContainer>
    </div>
  );
};

export default PropertyMap;
