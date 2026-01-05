'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { formatPrice } from '@/data/properties';
import styles from './MapComponent.module.css';

// Fix for default marker icons in Next.js
const createIcon = (isSelected = false) => {
    return L.divIcon({
        className: styles.customMarker,
        html: `
      <div class="${styles.markerInner} ${isSelected ? styles.selected : ''}">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>
    `,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40],
    });
};

// Component to fly to selected property
function FlyToProperty({ property }) {
    const map = useMap();

    useEffect(() => {
        if (property?.coordinates) {
            map.flyTo(property.coordinates, 14, {
                duration: 1.5
            });
        }
    }, [property, map]);

    return null;
}

export default function MapComponent({ properties, selectedProperty, onPropertySelect }) {
    // Sri Lanka center coordinates
    const center = [7.8731, 80.7718];

    return (
        <MapContainer
            center={center}
            zoom={8}
            className={styles.map}
            zoomControl={true}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />

            {selectedProperty && <FlyToProperty property={selectedProperty} />}

            {properties.map(property => (
                <Marker
                    key={property.id}
                    position={property.coordinates}
                    icon={createIcon(selectedProperty?.id === property.id)}
                    eventHandlers={{
                        click: () => onPropertySelect(property),
                    }}
                >
                    <Popup className={styles.popup}>
                        <div className={styles.popupContent}>
                            <h4 className={styles.popupTitle}>{property.title}</h4>
                            <p className={styles.popupLocation}>{property.location}</p>
                            <p className={styles.popupPrice}>{formatPrice(property.price)}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
