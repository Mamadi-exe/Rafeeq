import { NavLink } from 'react-router-dom';
import { Map, Trophy, ShoppingBag, User } from 'lucide-react';

export default function Navigation() {
    const navItems = [
        { icon: Map, label: 'Map', path: '/' },
        { icon: Trophy, label: 'Rank', path: '/leaderboard' },
        { icon: ShoppingBag, label: 'Shop', path: '/shop' },
        { icon: User, label: 'Profile', path: '/profile' },
    ];

    return (
        <nav style={{
            position: 'fixed',
            bottom: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'calc(100% - 32px)',
            maxWidth: '448px',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            display: 'flex',
            justifyContent: 'space-around',
            padding: '16px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            zIndex: 1000,
            border: '1px solid rgba(0,0,0,0.05)'
        }}>
            {navItems.map(({ icon: Icon, label, path }) => (
                <NavLink
                    key={path}
                    to={path}
                    style={({ isActive }) => ({
                        color: isActive ? 'var(--primary)' : 'var(--text-light)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textDecoration: 'none',
                        fontSize: '0.75rem',
                        gap: '4px',
                        transition: 'all 0.2s',
                        transform: isActive ? 'translateY(-2px)' : 'none',
                        fontWeight: isActive ? 700 : 500
                    })}
                >
                    {({ isActive }) => (
                        <>
                            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            <span>{label}</span>
                        </>
                    )}
                </NavLink>
            ))}
        </nav>
    );
}
