import { useGameStore } from '../stores/useGameStore';
import { Award, TrendingUp } from 'lucide-react';

const MOCK_LEADERBOARD = [
    { rank: 1, username: 'SpeedDemon', points: 3450, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Annie' },
    { rank: 2, username: 'CityWalker', points: 2980, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
    { rank: 3, username: 'ZoneMaster', points: 2750, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Clyde' },
    { rank: 4, username: 'NightOwl', points: 2100, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dave' },
    { rank: 5, username: 'ParkRanger', points: 1890, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eve' },
];

export default function LeaderboardPage() {
    const { user } = useGameStore();

    // Sort user into the mock list for display purposes (simplified)
    const allUsers = [...MOCK_LEADERBOARD, { ...user, isMe: true }].sort((a, b) => b.points - a.points);

    // Re-rank
    const rankedUsers = allUsers.map((u, i) => ({ ...u, rank: i + 1 }));

    return (
        <div style={{ paddingTop: 80, paddingLeft: 20, paddingRight: 20, paddingBottom: 100 }}>
            <h2 style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
                <Award className="text-accent" /> Global Ranking
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {rankedUsers.map((u) => (
                    <div
                        key={u.username}
                        className="card"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 16,
                            border: u.isMe ? '2px solid var(--primary)' : '1px solid rgba(255,255,255,0.1)',
                            transform: u.isMe ? 'scale(1.02)' : 'none',
                            background: u.isMe ? 'rgba(255,71,87,0.1)' : 'var(--glass)'
                        }}
                    >
                        <div style={{
                            fontSize: '1.5rem',
                            fontWeight: 900,
                            color: u.rank <= 3 ? 'var(--accent)' : 'var(--light)',
                            width: 30,
                            textAlign: 'center'
                        }}>
                            {u.rank}
                        </div>

                        <img src={u.avatar} alt={u.username} style={{ width: 40, height: 40, borderRadius: '50%', background: '#eee' }} />

                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 700 }}>{u.username} {u.isMe && '(You)'}</div>
                            <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>Explorer Lvl {u.level || Math.floor(Math.random() * 5) + 1}</div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: 800, color: 'var(--accent)' }}>{u.points}</div>
                            <div style={{ fontSize: '0.7rem' }}>PTS</div>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: 30, textAlign: 'center', opacity: 0.7, fontSize: '0.9rem' }}>
                <TrendingUp size={20} style={{ verticalAlign: 'middle', marginRight: 8 }} />
                Top 10 players receive weekly vouchers!
            </div>
        </div>
    );
}
