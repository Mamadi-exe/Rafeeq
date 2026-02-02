import { useGameStore } from '../stores/useGameStore';
import { Settings, Map, BarChart } from 'lucide-react';

export default function AdminPage() {
    const { zones, updateZone } = useGameStore();

    return (
        <div style={{ paddingTop: 80, paddingLeft: 20, paddingRight: 20, paddingBottom: 100 }}>
            <h2 style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
                <Settings className="text-accent" /> Admin Dashboard
            </h2>

            {/* Analytics Overview */}
            <div className="card" style={{ marginBottom: 24 }}>
                <h3 style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <BarChart size={18} /> Quick Analytics
                </h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', textAlign: 'center' }}>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{zones.length}</div>
                        <div className="text-sm">Active Zones</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>1,250</div>
                        <div className="text-sm">Daily Points</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>85%</div>
                        <div className="text-sm">Engagement</div>
                    </div>
                </div>
            </div>

            {/* Zone Management */}
            <h3 style={{ marginBottom: 16 }}>Zone Management</h3>
            <div style={{ display: 'grid', gap: 16 }}>
                {zones.map(zone => (
                    <div key={zone.id} className="card" style={{ borderLeft: `4px solid ${zone.color}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                            <div>
                                <div style={{ fontWeight: 700 }}>{zone.name}</div>
                                <div className="text-sm" style={{ opacity: 0.6 }}>Radius: {zone.radius}m</div>
                            </div>
                            <Map size={16} color={zone.color} />
                        </div>

                        <div style={{ marginBottom: 12 }}>
                            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: 4 }}>Multiplier (Points Boost)</label>
                            <input
                                type="range"
                                min="1"
                                max="5"
                                value={zone.multiplier}
                                onChange={(e) => updateZone(zone.id, { multiplier: parseInt(e.target.value), pointsPerMinute: 5 * parseInt(e.target.value) })}
                                style={{ width: '100%' }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                                <span>1x</span>
                                <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{zone.multiplier}x ({zone.pointsPerMinute} pts/min)</span>
                                <span>5x</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: 8 }}>
                            <button className="btn btn-secondary" style={{ padding: '4px 8px', fontSize: '0.8rem' }}>Edit Location</button>
                            <button className="btn btn-secondary" style={{ padding: '4px 8px', fontSize: '0.8rem', borderColor: '#ff4757', color: '#ff4757' }}>Disable</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
