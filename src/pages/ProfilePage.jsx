import { useGameStore } from '../stores/useGameStore';
import { User, Activity, MapPin, Gift, Trophy, Settings } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function ProfilePage() {
    const { user } = useGameStore();
    const progressPercent = (user.xp / user.maxXp) * 100;

    return (
        <div style={{ paddingTop: 30, paddingLeft: 20, paddingRight: 20, paddingBottom: 100 }}>
            {/* Header / Top Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
                <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                    Profile
                </h2>
                <Settings className="text-sm" size={24} />
            </div>

            {/* Profile Card */}
            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 20, background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', color: 'white' }}>
                <div style={{
                    width: 70,
                    height: 70,
                    borderRadius: '50%',
                    border: '3px solid rgba(255,255,255,0.3)',
                    padding: 3,
                }}>
                    <img src={user.avatar} style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'white' }} />
                </div>
                <div>
                    <h3 style={{ fontSize: '1.4rem', color: 'white', marginBottom: 4 }}>{user.username}</h3>
                    <div style={{ opacity: 0.9, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Trophy size={14} color="var(--accent)" /> {user.rank}
                    </div>
                </div>
            </div>

            {/* Walking Graph */}
            <h3 style={{ marginBottom: 16 }}>Activity Overview</h3>
            <div className="card" style={{ height: 250, paddingBottom: 0 }}>
                <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Weekly Distance</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>24.7 km</div>
                </div>
                <div style={{ width: '100%', height: 160, marginLeft: -20 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={user.walkingStats}>
                            <defs>
                                <linearGradient id="colorKm" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#aabbc3', fontSize: 10 }} />
                            <Tooltip
                                contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                cursor={{ stroke: 'var(--primary)', strokeWidth: 1, strokeDasharray: '4 4' }}
                            />
                            <Area type="monotone" dataKey="km" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorKm)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ width: 40, height: 40, background: 'rgba(151, 25, 185, 0.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                        <Activity className="text-accent" size={20} color="var(--primary)" />
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{user.level}</div>
                    <div className="text-sm">Current Level</div>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ width: 40, height: 40, background: 'rgba(255, 165, 2, 0.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                        <MapPin className="text-accent" size={20} color="var(--accent)" />
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>12</div>
                    <div className="text-sm">Zones Visited</div>
                </div>
            </div>

            {/* Wallet Preview */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Gift size={20} color="var(--primary)" /> Recent Rewards
                </h3>
            </div>

            {user.wallet.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', opacity: 0.6, padding: 30, background: 'var(--bg-card)' }}>
                    No rewards yet. Visit the shop!
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {user.wallet.map((v, i) => (
                        <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12 }}>
                            <div style={{
                                width: 40, height: 40,
                                background: 'var(--bg-body)',
                                borderRadius: 12,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.2rem'
                            }}>🎟️</div>
                            <div>
                                <div style={{ fontWeight: 700 }}>{v.title}</div>
                                <div className="text-sm">Redeemed recently</div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
