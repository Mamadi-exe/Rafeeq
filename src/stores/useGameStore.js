import { create } from 'zustand';
import { ZONES } from '../constants';

export const useGameStore = create((set) => ({
    user: {
        username: 'Qatari Explorer',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed',
        points: 2450,
        rank: 'Elite Walker',
        level: 8,
        xp: 1200,
        maxXp: 2000,
        wallet: [],
        walkingStats: [
            { day: 'Mon', km: 2.5 },
            { day: 'Tue', km: 3.2 },
            { day: 'Wed', km: 1.8 },
            { day: 'Thu', km: 4.5 },
            { day: 'Fri', km: 3.0 },
            { day: 'Sat', km: 5.5 },
            { day: 'Sun', km: 4.2 },
        ]
    },

    location: {
        lat: 25.2854, // The Pearl / Doha area
        lng: 51.5310,
    },

    isSimulating: false,
    activeZone: null,
    zones: [
        { id: 1, name: 'The Pearl', description: 'Luxury shopping & dining', lat: 25.371, lng: 51.551, radius: 400, color: '#9719B9', pointsPerMinute: 20, type: 'farm', owner: 'System', captureProgress: 0 },
        { id: 2, name: 'Souq Waqif', description: 'Traditional market', lat: 25.288, lng: 51.533, radius: 300, color: '#FFA502', pointsPerMinute: 15, type: 'farm', owner: 'System', captureProgress: 0 },
        { id: 3, name: 'Katara', description: 'Cultural Village', lat: 25.361, lng: 51.524, radius: 350, color: '#2ED573', pointsPerMinute: 18, type: 'farm', owner: 'System', captureProgress: 0 },
        { id: 4, name: 'Villaggio Mall', description: 'Italian-themed shopping', lat: 25.263, lng: 51.442, radius: 400, color: '#9719B9', pointsPerMinute: 10, type: 'farm', owner: 'System', captureProgress: 0 },
        { id: 5, name: 'Education City', description: 'Top Capture Zone', lat: 25.313, lng: 51.423, radius: 500, color: '#FF4757', pointsPerMinute: 0, type: 'capture', owner: 'Rival Clan', captureProgress: 40 },
        { id: 6, name: 'Lusail Stadium', description: 'Legendary Capture Zone', lat: 25.421, lng: 51.490, radius: 450, color: '#FF4757', pointsPerMinute: 0, type: 'capture', owner: 'Rival Clan', captureProgress: 10 },
        { id: 7, name: 'MIA Park', description: 'Museum of Islamic Art', lat: 25.295, lng: 51.539, radius: 300, color: '#9719B9', pointsPerMinute: 12, type: 'farm', owner: 'System', captureProgress: 0 },
    ],

    setIsSimulating: (isSim) => set({ isSimulating: isSim }),

    // Actions
    updateLocation: (lat, lng) => set((state) => ({ location: { lat, lng } })),

    updateZone: (id, updates) => set((state) => ({
        zones: state.zones.map(z => z.id === id ? { ...z, ...updates } : z)
    })),

    captureZone: (id, amount) => set((state) => {
        const zoneIndex = state.zones.findIndex(z => z.id === id);
        if (zoneIndex === -1) return state;

        const zone = state.zones[zoneIndex];
        if (zone.type !== 'capture') return state;

        // If owned by user, nothing to capture (maybe defend?)
        if (zone.owner === state.user.username) return state;

        let newProgress = zone.captureProgress + amount;
        let newOwner = zone.owner;
        let newColor = zone.color;

        if (newProgress >= 100) {
            newProgress = 100; // Cap at 100
            newOwner = state.user.username; // Claim ownership
            newColor = '#9719B9'; // Turn to User Color
        }

        const newZones = [...state.zones];
        newZones[zoneIndex] = { ...zone, captureProgress: newProgress, owner: newOwner, color: newColor };

        return { zones: newZones };
    }),

    addPoints: (amount) => set((state) => {
        const newPoints = state.user.points + amount;
        const newXp = state.user.xp + amount;
        // Simple level up logic
        if (newXp >= state.user.maxXp) {
            return {
                user: {
                    ...state.user,
                    points: newPoints,
                    level: state.user.level + 1,
                    xp: newXp - state.user.maxXp,
                    maxXp: Math.floor(state.user.maxXp * 1.5)
                }
            };
        }
        return {
            user: { ...state.user, points: newPoints, xp: newXp }
        };
    }),

    setActiveZone: (zone) => set({ activeZone: zone }),

    redeemVoucher: (voucher) => set((state) => {
        if (state.user.points < voucher.cost) return state;
        return {
            user: {
                ...state.user,
                points: state.user.points - voucher.cost,
                wallet: [...state.user.wallet, { ...voucher, redeemedAt: new Date() }]
            }
        };
    })
}));
