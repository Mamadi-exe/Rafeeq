import { useGameStore } from '../stores/useGameStore';
import { ShoppingBag, Star, Info } from 'lucide-react';
import { useState } from 'react';

const VOUCHERS = [
    { id: 'v1', title: 'Free Delivery', cost: 500, description: '100% off delivery fee on your next order.', icon: '🚚', color: '#2ED573' },
    { id: 'v2', title: '10% Off Order', cost: 1200, description: 'Get 10% discount up to $5.', icon: '🏷️', color: '#1E90FF' },
    { id: 'v3', title: 'Free Burger', cost: 2500, description: 'Redeemable at BurgerKing locations.', icon: '🍔', color: '#FFA502' },
    { id: 'v4', title: 'Coffee for $1', cost: 300, description: 'Morning catchup.', icon: '☕', color: '#FF4757' },
];

export default function ShopPage() {
    const { user, redeemVoucher } = useGameStore();
    const [justRedeemed, setJustRedeemed] = useState(null);

    const handleRedeem = (voucher) => {
        if (user.points >= voucher.cost) {
            redeemVoucher(voucher);
            setJustRedeemed(voucher.id);
            setTimeout(() => setJustRedeemed(null), 2000);
        }
    };

    return (
        <div style={{ paddingTop: 80, paddingLeft: 20, paddingRight: 20, paddingBottom: 100 }}>
            <h2 style={{ marginBottom: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
                <ShoppingBag className="text-accent" /> Rewards Shop
            </h2>
            <p style={{ opacity: 0.7, marginBottom: 24, fontSize: '0.9rem' }}>
                Exchange your hard-earned points for exclusive perks.
            </p>

            <div style={{ display: 'grid', gap: 16 }}>
                {VOUCHERS.map(v => {
                    const canAfford = user.points >= v.cost;
                    const isRedeemed = justRedeemed === v.id;

                    return (
                        <div key={v.id} className="card" style={{
                            position: 'relative',
                            overflow: 'hidden',
                            borderColor: isRedeemed ? 'var(--secondary)' : 'rgba(255,255,255,0.1)'
                        }}>
                            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                                <div style={{
                                    background: v.color,
                                    width: 60, height: 60,
                                    borderRadius: 12,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '2rem'
                                }}>
                                    {v.icon}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '1.1rem' }}>{v.title}</h3>
                                    <p style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: 4 }}>{v.description}</p>
                                </div>
                            </div>

                            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700, color: canAfford ? 'white' : 'rgba(255,255,255,0.4)' }}>
                                    {v.cost} <span style={{ fontSize: '0.7rem', fontWeight: 400 }}>PTS</span>
                                </div>

                                <button
                                    className="btn"
                                    onClick={() => handleRedeem(v)}
                                    disabled={!canAfford}
                                    style={{
                                        background: isRedeemed ? 'var(--secondary)' : (canAfford ? 'var(--primary)' : 'rgba(255,255,255,0.1)'),
                                        color: canAfford ? 'white' : 'rgba(255,255,255,0.3)',
                                        opacity: canAfford ? 1 : 0.5,
                                        width: 100,
                                        padding: '8px',
                                        fontSize: '0.8rem'
                                    }}
                                >
                                    {isRedeemed ? 'Redeemed!' : 'Redeem'}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
