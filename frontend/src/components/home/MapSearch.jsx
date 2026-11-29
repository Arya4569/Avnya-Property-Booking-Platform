import React, { useEffect, useMemo } from "react";
import { assetUrl } from "../../utils/assetUrl";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Link } from "react-router-dom";
import "./MapSearch.css";

// Fix standard leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// City fallback coordinates if property lat/lng is missing
const cityCoords = {
  pune: [18.5204, 73.8567],
  mumbai: [19.076, 72.8777],
  goa: [15.2993, 74.124],
  bengaluru: [12.9716, 77.5946],
  bangalore: [12.9716, 77.5946],
  hyderabad: [17.385, 78.4867],
  nashik: [19.9975, 73.7898],
  delhi: [28.6139, 77.209],
  jaipur: [26.9124, 75.7873],
};

// Component to dynamically fit map bounds to all markers
const FitBounds = ({ markers }) => {
  const map = useMap();

  useEffect(() => {
    if (!markers || markers.length === 0) return;
    try {
      const bounds = L.latLngBounds(markers.map((m) => [m.lat, m.lng]));
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
    } catch (e) {
      console.warn("Could not fit map bounds:", e);
    }
  }, [markers, map]);

  return null;
};

const createPriceIcon = (price, isSelected) => {
  const formattedPrice = `₹${(price || 0).toLocaleString("en-IN")}`;
  return L.divIcon({
    className: "custom-price-marker-wrapper",
    html: `<div class="map-price-marker ${isSelected ? "selected" : ""}">${formattedPrice}</div>`,
    iconSize: [60, 28],
    iconAnchor: [30, 14],
  });
};

const MapSearch = ({ properties, activePropertyId, onSelectProperty }) => {
  // Extract coordinates for each property
  const markers = useMemo(() => {
    if (!properties || !Array.isArray(properties)) return [];

    return properties
      .map((p) => {
        let lat = p.location?.lat;
        let lng = p.location?.lng;

        if (!lat || !lng) {
          const cityKey = p.address?.city?.toLowerCase()?.replace(/\s+/g, "");
          if (cityCoords[cityKey]) {
            // Add tiny jitter so markers don't sit directly on top of each other
            const jitter = (Math.random() - 0.5) * 0.04;
            lat = cityCoords[cityKey][0] + jitter;
            lng = cityCoords[cityKey][1] + jitter;
          }
        }

        if (lat && lng) {
          return {
            id: p._id,
            lat: Number(lat),
            lng: Number(lng),
            property: p,
          };
        }
        return null;
      })
      .filter(Boolean);
  }, [properties]);

  const defaultCenter = markers.length > 0 ? [markers[0].lat, markers[0].lng] : [18.5204, 73.8567];

  return (
    <div className="map-search-container">
      <MapContainer
        center={defaultCenter}
        zoom={11}
        scrollWheelZoom={true}
        className="map-search-leaflet"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {markers.length > 0 && <FitBounds markers={markers} />}

        {markers.map((m) => {
          const isSelected = activePropertyId === m.id;
          const p = m.property;
          const imgUrl = assetUrl(p.images?.[0]?.url || "/assets/image1.jpeg");

          return (
            <Marker
              key={m.id}
              position={[m.lat, m.lng]}
              icon={createPriceIcon(p.price, isSelected)}
              eventHandlers={{
                click: () => {
                  if (onSelectProperty) onSelectProperty(m.id);
                },
              }}
            >
              <Popup className="map-property-popup">
                <div className="popup-card">
                  <img src={imgUrl} alt={p.propertyName} className="popup-img" />
                  <div className="popup-body">
                    <div className="popup-rating">
                      ★ {p.rating ? p.rating.toFixed(1) : "New"} · {p.propertyType || "Stay"}
                    </div>
                    <h5 className="popup-title">{p.propertyName}</h5>
                    <div className="popup-location">
                      {p.address?.city?.toUpperCase()}, {p.address?.state || "India"}
                    </div>
                    <div className="popup-bottom">
                      <div className="popup-price">
                        <strong>₹{p.price?.toLocaleString("en-IN")}</strong> / night
                      </div>
                      <Link
                        to={`/propertylist/${p._id}`}
                        className="popup-view-btn"
                      >
                        View Stay
                      </Link>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default MapSearch;
