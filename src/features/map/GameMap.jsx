import { MapContainer, TileLayer, Circle, Popup, Marker, useMapEvents, useMap } from 'react-leaflet';
import { divIcon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useGameStore } from '../../stores/useGameStore';
import { useEffect, useState } from 'react';
import { Play, Pause, Navigation } from 'lucide-react';

// Custom hook to update map view when user moves
function MapUpdater({ center }) {
    const map = useMap();
    useEffect(() => {
        map.flyTo(center, map.getZoom());
    }, [center, map]);
    return null;
}

// Map Click to Move (Simulation)
function MapController({ onMove }) {
    useMapEvents({
        click(e) {
            onMove(e.latlng.lat, e.latlng.lng);
        },
    });
    return null;
}

export default function GameMap() {
    const { location, updateLocation, setActiveZone, zones, isSimulating, setIsSimulating } = useGameStore();

    // Walking Simulation Logic
    useEffect(() => {
        let interval;
        if (isSimulating) {
            interval = setInterval(() => {
                const state = useGameStore.getState();
                const { location } = state;

                // Random small movement to simulate walking
                const latChange = (Math.random() - 0.5) * 0.0002;
                const lngChange = (Math.random() - 0.5) * 0.0002;

                // We call the internal logic helper
                // Note: we can't call handleMove directly because it closes over the *stale* scope variables if we don't include it in deps
                // So we manually reproduce the logic or access fresh state here.

                const newLat = location.lat + latChange;
                const newLng = location.lng + lngChange;

                const distanceMoved = mapDistance(location.lat, location.lng, newLat, newLng);

                if (distanceMoved > 0.5) {
                    const pointsEarned = Math.floor(distanceMoved);
                    if (pointsEarned > 0) {
                        state.addPoints(pointsEarned);
                    }
                }

                state.updateLocation(newLat, newLng);

                // Check active zone
                const activeZone = state.zones.find(zone => {
                    const distance = mapDistance(newLat, newLng, zone.lat, zone.lng);
                    return distance <= zone.radius;
                });

                if (activeZone && activeZone.type === 'capture') {
                    // Simulate capturing: 5% progress per second while walking inside
                    state.captureZone(activeZone.id, 5);
                }

                state.setActiveZone(activeZone || null);

            }, 1000); // Move every second
        }
        return () => clearInterval(interval);
    }, [isSimulating]); // Only re-run when simulation toggle changes

    const handleMove = (lat, lng) => {
        // Calculate distance from previous location to new location
        const distanceMoved = mapDistance(location.lat, location.lng, lat, lng); // meters

        // Award points if distance is significant (e.g., > 1 meter) to avoid jitter
        if (distanceMoved > 0.5) {
            // 1 Point per meter walked
            const pointsEarned = Math.floor(distanceMoved);
            if (pointsEarned > 0) {
                // We could batch this or throttle it in a real app, 
                // but for simulation it adds excitement to see points go up fast
                useGameStore.getState().addPoints(pointsEarned);
            }
        }

        updateLocation(lat, lng);

        // Check if in any zone
        const activeZone = zones.find(zone => {
            const distance = mapDistance(lat, lng, zone.lat, zone.lng);
            return distance <= zone.radius;
        });

        if (activeZone && activeZone.type === 'capture') {
            // Manual move capture trigger
            useGameStore.getState().captureZone(activeZone.id, 2);
        }

        setActiveZone(activeZone || null);
    };

    // Simple distance calc
    const mapDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371e3; // meters
        const φ1 = lat1 * Math.PI / 180;
        const φ2 = lat2 * Math.PI / 180;
        const Δφ = (lat2 - lat1) * Math.PI / 180;
        const Δλ = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    };

    // Custom user icon (Rafeeq Style)
    const userIcon = divIcon({
        className: 'custom-user-icon',
        html: `<div style="
            background-color: var(--primary);
            width: 24px;
            height: 24px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            position: relative;
        ">
            <div style="
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 8px;
                height: 8px;
                background: white;
                border-radius: 50%;
            "></div>
        </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });

    return (
        <div style={{ height: '100vh', width: '100%', position: 'absolute', top: 0, left: 0, zIndex: 0 }}>
            <MapContainer
                center={[location.lat, location.lng]}
                zoom={15}
                style={{ height: '100%', width: '100%', background: '#F8F9FA' }}
                zoomControl={false}
            >
                {/* Light Mode / Clean Map Tiles (CartoDB Positron) */}
                <TileLayer
                    attribution='&copy; OpenStreetMap & CartoDB'
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                />

                <MapUpdater center={[location.lat, location.lng]} />
                <MapController onMove={handleMove} />

                {/* User Marker */}
                <Marker position={[location.lat, location.lng]} icon={userIcon} />

                {/* Zones */}
                {zones.map(zone => (
                    <Circle
                        key={zone.id}
                        center={[zone.lat, zone.lng]}
                        radius={zone.radius}
                        pathOptions={{
                            color: zone.color,
                            fillColor: zone.color,
                            fillOpacity: zone.type === 'capture' ? 0.3 : 0.15,
                            weight: 2,
                            dashArray: zone.type === 'capture' ? null : '5, 5'
                        }}
                    >
                        <Popup>
                            <strong>{zone.name}</strong><br />
                            <div style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: 4 }}>{zone.description}</div>

                            {zone.type === 'capture' ? (
                                <div style={{ marginTop: 8 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, marginBottom: 4 }}>
                                        <span>Owner: {zone.owner}</span>
                                        <span>{Math.round(zone.captureProgress)}%</span>
                                    </div>
                                    <div style={{ width: '100%', height: 6, background: 'rgba(0,0,0,0.1)', borderRadius: 4, overflow: 'hidden' }}>
                                        <div style={{ width: `${zone.captureProgress}%`, height: '100%', background: zone.color, transition: 'width 0.3s' }} />
                                    </div>
                                    <div style={{ fontSize: '0.7rem', marginTop: 4, color: 'var(--text-light)' }}>
                                        {zone.owner === useGameStore.getState().user.username ? 'Defend this zone!' : 'Walk here to capture!'}
                                    </div>
                                </div>
                            ) : (
                                <span style={{ color: '#FFA502' }}>+{zone.pointsPerMinute} pts/min (Farm)</span>
                            )}
                        </Popup>
                    </Circle>
                ))}
            </MapContainer>

            {/* Simulation Controls */}
            <div style={{
                position: 'absolute',
                top: 20,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 400,
                display: 'flex',
                gap: 12
            }}>
                <button
                    className="card"
                    onClick={() => setIsSimulating(!isSimulating)}
                    style={{
                        padding: '10px 20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        borderRadius: 30,
                        cursor: 'pointer',
                        border: 'none',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        fontWeight: 700,
                        color: isSimulating ? 'var(--primary)' : 'var(--text-main)'
                    }}
                >
                    {isSimulating ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                    {isSimulating ? 'Walking...' : 'Start Walk'}
                </button>
            </div>
        </div>
    );
}
