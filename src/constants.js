export const ZONES = [
    {
        id: 1,
        name: 'Central Park Hub',
        lat: 51.505,
        lng: -0.09,
        radius: 150, // meters
        pointsPerMinute: 10,
        color: '#2ED573',
        description: 'High traffic area. 2x multiplier active!',
        multiplier: 2
    },
    {
        id: 2,
        name: 'Riverside Walk',
        lat: 51.508,
        lng: -0.095,
        radius: 120,
        pointsPerMinute: 5,
        color: '#1E90FF',
        description: 'Scenic route. Standard points.',
        multiplier: 1
    },
    {
        id: 3,
        name: 'Market Square',
        lat: 51.503,
        lng: -0.085,
        radius: 100,
        pointsPerMinute: 15,
        color: '#FFA502',
        description: 'Bonus zone! limited time.',
        multiplier: 3
    }
];

export const LEVELS = [
    { level: 1, xp: 0, title: 'Novice' },
    { level: 2, xp: 500, title: 'Walker' },
    { level: 3, xp: 1200, title: 'Explorer' },
    { level: 4, xp: 2500, title: 'Runner' },
    { level: 5, xp: 5000, title: 'Champion' }
];
