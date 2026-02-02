import GameMap from '../features/map/GameMap';
import { useGameStore } from '../stores/useGameStore';
import { useEffect } from 'react';

export default function MapPage() {
    const { activeZone, addPoints } = useGameStore();

    // Point Accumulation Simulation
    useEffect(() => {
        let interval;
        if (activeZone) {
            interval = setInterval(() => {
                // Points are per minute, but we update faster for demo feeling (every 3s give 1/20th)
                // Let's make it faster: every 1s give some points
                addPoints(Math.ceil(activeZone.pointsPerMinute / 6)); // roughly correct per minute
            }, 10000); // 10 seconds for demo pacing
        }
        return () => clearInterval(interval);
    }, [activeZone, addPoints]);

    return (
        <>
            <GameMap />

            {/* Zone Status Indicator */}
            {activeZone && (
                <div className="animate-pop" style={{
                    position: 'absolute',
                    bottom: 100,
                    left: 20,
                    right: 20,
                    background: 'rgba(46, 213, 115, 0.9)', // Green
                    padding: '16px',
                    borderRadius: '16px',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
                    zIndex: 500,
                    backdropFilter: 'blur(4px)'
                }}>
                    <div>
                        <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', opacity: 0.9 }}>Current Zone</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{activeZone.name}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>+{activeZone.pointsPerMinute}</div>
                        <div style={{ fontSize: '0.75rem' }}>pts/min</div>
                    </div>
                </div>
            )}
        </>
    );
}
