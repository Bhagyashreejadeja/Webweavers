import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useFleetStore } from '../../store/fleetStore';
import L from 'leaflet';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const getSegmentColor = (damage) => {
    if (damage <= 3) return '#10B981'; // Green
    if (damage <= 7) return '#F59E0B'; // Yellow
    return '#EF4444'; // Red
};

const MapController = ({ bounds }) => {
    const map = useMap();
    useEffect(() => {
        if (bounds && bounds.length > 0) {
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [bounds, map]);
    return null;
};

const RoadHealthMap = () => {
    const roadSegments = useFleetStore((state) => state.roadSegments);
    const reportHazard = useFleetStore((state) => state.reportHazard);

    // Initial center if no segments (Center of India roughly)
    const defaultCenter = [20.5937, 78.9629];

    // Calculate bounds for all segments
    const allCoords = roadSegments.flatMap(s => s.coords);
    const bounds = allCoords.length > 0 ? allCoords : null;

    return (
        <div className="h-[400px] w-full rounded-2xl overflow-hidden border-2 border-slate-100 shadow-inner group relative">
            <MapContainer
                center={defaultCenter}
                zoom={5}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={false}
            >
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                />

                {roadSegments.map((segment) => (
                    <Polyline
                        key={segment.id}
                        positions={segment.coords}
                        pathOptions={{
                            color: getSegmentColor(segment.damage),
                            weight: 6,
                            opacity: 0.8,
                            lineCap: 'round'
                        }}
                    >
                        <Popup className="custom-popup">
                            <div className="p-2 space-y-2">
                                <p className="text-xs font-black uppercase tracking-widest text-slate-500">{segment.name}</p>
                                <div className="flex items-center justify-between gap-4">
                                    <span className="text-sm font-bold">Damage Index:</span>
                                    <span className={`text-sm font-black ${segment.damage > 7 ? 'text-red-600' : 'text-slate-900'}`}>{segment.damage}/10</span>
                                </div>
                                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                    <div
                                        className="h-full transition-all duration-500"
                                        style={{
                                            width: `${segment.damage * 10}%`,
                                            backgroundColor: getSegmentColor(segment.damage)
                                        }}
                                    />
                                </div>
                                <button
                                    onClick={() => reportHazard(segment.id, 1)}
                                    className="w-full mt-2 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-red-600 transition-colors"
                                >
                                    Report Local Hazard (+1)
                                </button>
                            </div>
                        </Popup>
                    </Polyline>
                ))}

                {bounds && <MapController bounds={bounds} />}
            </MapContainer>

            {/* Map Legend Overlay */}
            <div className="absolute bottom-4 right-4 z-[1000] bg-white/90 backdrop-blur-md p-3 rounded-xl border border-slate-200 shadow-xl space-y-2 pointer-events-none">
                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Road Health Status</p>
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-[10px] font-bold text-slate-600">Optimum (1-3)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                        <span className="text-[10px] font-bold text-slate-600">Moderate (4-7)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <span className="text-[10px] font-bold text-slate-600">Hazardous (8-10)</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoadHealthMap;
