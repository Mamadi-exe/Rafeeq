import { useGameStore } from '../stores/useGameStore';
import { Zap, Hexagon } from 'lucide-react';

export default function Header() {
    const { user } = useGameStore();

    return (
        <header style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            padding: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 100%)',
            zIndex: 1000,
            pointerEvents: 'none' /* Let clicks pass through to map */
        }}>
            <div style={{ pointerEvents: 'auto', background: 'rgba(0,0,0,0.5)', padding: '4px 12px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px', backdropFilter: 'blur(4px)' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--primary)' }}>
                    <img src={user.avatar} alt="Avatar" style={{ width: '100%', height: '100%' }} />
                </div>
                <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700 }}>{user.username}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--secondary)' }}>Lvl {user.level}</div>
                </div>
            </div>

            <div style={{ pointerEvents: 'auto', background: 'rgba(0,0,0,0.5)', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '6px', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <Zap size={16} fill="var(--accent)" color="var(--accent)" />
                <span style={{ fontWeight: 800, fontSize: '1rem' }}>{user.points.toLocaleString()}</span>
            </div>
        </header>
    );
}
