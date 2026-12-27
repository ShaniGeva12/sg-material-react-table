import type {StatisticDataItem, StatisticsData} from "../types_interfaces/statistic-data-item.tsx";

export const dartsStatusData: StatisticDataItem[] = [
    {id: 'point', label: 'Point Edge Dart', value: 42, color: '#16856c'},
    {id: 'round', label: 'Round Edge Dart', value: 24, color: '#3478c6'},
    {id: 'square', label: 'Square Edge Dart', value: 16, color: '#8054b3'},
    {id: 'triangle', label: 'Triangular Dart', value: 11, color: '#cf525d'},
    {id: 'none', label: 'No Edge Dart', value: 7, color: '#c27b1a'},
];

export const countriesStatusData: StatisticDataItem[] = [
    {id: 'California', label: 'קליפורניה + LA - לוס אנג\'ס - עבודה', value: 35, color: '#16856c'},
    {id: 'Texas', label: 'Texas', value: 30, color: '#3478c6'},
    {id: 'Spain', label: 'Spain', value: 15, color: '#8054b3'},
    {id: 'Greece', label: 'Greece', value: 10, color: '#cf525d'},
    {id: 'Israel', label: 'Israel', value: 2, color: '#c27b1a'},
    {id: 'Canada', label: 'Canada', value: 2, color: '#fa119d'},
    {id: 'Chicago', label: 'Chicago', value: 2, color: '#0cc8ff'},
    {id: 'Italy', label: 'Italy', value: 2, color: '#01fb3d'},
    {id: 'Russia', label: 'Russia', value: 2, color: '#630044'},
];

export const dartsHitsStatusData: StatisticDataItem[] = [
    {id: 'Success', label: 'Success', value: 50, color: '#01fb3d'},
    {id: 'Failure', label: 'Failure', value: 20, color: '#ff0000'},
    {id: 'NonTarget', label: 'Non Target', value: 15, color: '#c27b1a'},
    {id: 'Unknown', label: 'Unknown', value: 15, color: '#767c7e'},
];

export const mapAreasStatusData: StatisticDataItem[] = [
    {id: '1', label: 'Basic', value: 35, color: '#16856c'},
    {id: '2', label: 'Rome', value: 30, color: '#3478c6'},
    {id: '3', label: 'Los Angeles', value: 15, color: '#8054b3'},
    {id: '4', label: 'Tel Aviv', value: 10, color: '#cf525d'},
    {id: '5', label: 'New York', value: 2, color: '#c27b1a'},
    {id: '6', label: 'Toronto', value: 2, color: '#fa119d'},
    {id: '7', label: 'St.Louis', value: 2, color: '#0cc8ff'},
    {id: '8', label: 'Siberia', value: 2, color: '#01fb3d'},
    {id: '9', label: 'Natanya', value: 2, color: '#630044'},
    {id: '10', label: 'Helena', value: 15, color: '#767c7e'},
];

const additionalDamagedAreas = [
    'Amsterdam', 'Athens', 'Auckland', 'Bangkok', 'Barcelona', 'Beijing', 'Berlin', 'Bogota', 'Boston', 'Brussels',
    'Budapest', 'Buenos Aires', 'Cairo', 'Cape Town', 'Casablanca', 'Copenhagen', 'Dallas', 'Denver', 'Doha', 'Dublin',
    'Edinburgh', 'Geneva', 'Hamburg', 'Helsinki', 'Hong Kong', 'Istanbul', 'Jakarta', 'Jerusalem', 'Krakow', 'Lima',
    'Lisbon', 'London', 'Madrid', 'Manila', 'Melbourne', 'Mexico City', 'Miami', 'Milan', 'Montreal', 'Munich',
    'Nairobi', 'Osaka', 'Oslo', 'Paris', 'Prague', 'Reykjavik', 'Riga', 'Santiago', 'Seattle', 'Seoul',
    'Singapore', 'Sofia', 'Stockholm', 'Sydney', 'Tallinn', 'Tokyo', 'Vancouver', 'Vienna', 'Warsaw', 'Zurich',
];

export const mapDamagedAreasStatusData: StatisticDataItem[] = [
    {id: '1', label: 'California', value: 35, color: '#16856c'},
    {id: '2', label: 'Texas', value: 30, color: '#3478c6'},
    {id: '3', label: 'Spain', value: 15, color: '#8054b3'},
    {id: '4', label: 'Greece', value: 10, color: '#cf525d'},
    {id: '5', label: 'Toronto', value: 2, color: '#c27b1a'},
    {id: '6', label: 'Canada', value: 2, color: '#fa119d'},
    {id: '7', label: 'Chicago', value: 2, color: '#0cc8ff'},
    {id: '8', label: 'Helena', value: 2, color: '#01fb3d'},
    {id: '9', label: 'Russia', value: 2, color: '#630044'},
    {id: '10', label: 'Unknown', value: 15, color: '#767c7e'},
    {id: '11', label: 'Ca', value: 35, color: '#f8d000'},
    {id: '12', label: 'Te', value: 30, color: '#0077ff'},
    {id: '13', label: 'Sp', value: 15, color: '#a377d8'},
    {id: '14', label: 'חיפה Haifa city', value: 10, color: '#970d19'},
    {id: '15', label: 'Is', value: 2, color: '#c24c1a'},
    {id: '16', label: 'Can', value: 2, color: '#df92c0'},
    {id: '17', label: 'Chic', value: 2, color: '#026685'},
    {id: '18', label: 'Ita', value: 2, color: '#3e784c'},
    {id: '19', label: 'Rus', value: 2, color: '#1d0c37'},
    {id: '20', label: 'KC', value: 15, color: '#151617'},
    ...additionalDamagedAreas.map((label, index) => ({
        id: String(index + 21),
        label,
        value: 1 + (index * 7) % 9,
        color: `hsl(${(index * 137) % 360} 58% 52%)`,
    })),
];


export const shieldsStatusData: StatisticDataItem[] = [
    {id: 'buckler', label: 'Iron Buckler', value: 35, color: '#16856c'},
    {id: 'kite', label: 'Knight’s Kite Shield', value: 25, color: '#3478c6'},
    {id: 'tower', label: 'Dwarven Tower Shield', value: 20, color: '#8054b3'},
    {id: 'runic', label: 'Runic Ward Shield', value: 12, color: '#cf525d'},
    {id: 'dragonhide', label: 'Dragonhide Shield', value: 8, color: '#c27b1a'},
];

export const gnomesStatusData: StatisticDataItem[] = [
    {id: 'forest', label: 'Forest Gnome', value: 32, color: '#16856c'},
    {id: 'rock', label: 'Rock Gnome', value: 27, color: '#3478c6'},
    {id: 'deep', label: 'Deep Gnome', value: 19, color: '#8054b3'},
    {id: 'tinker', label: 'Tinker Gnome', value: 14, color: '#cf525d'},
    {id: 'frost', label: 'Frost Gnome', value: 8, color: '#c27b1a'},
];

export const wizardsStatusData: StatisticDataItem[] = [
    {id: 'evoker', label: 'Evoker', value: 30, color: '#16856c'},
    {id: 'illusionist', label: 'Illusionist', value: 25, color: '#3478c6'},
    {id: 'necromancer', label: 'Necromancer', value: 20, color: '#8054b3'},
    {id: 'diviner', label: 'Diviner', value: 15, color: '#cf525d'},
    {id: 'conjurer', label: 'Conjurer', value: 10, color: '#c27b1a'},
];

const userLevelStatusData: StatisticDataItem[] = [
    {id: 'level-1-10', label: 'Level 1–10', value: 36, color: '#16856c'},
    {id: 'level-11-20', label: 'Level 11–20', value: 27, color: '#3478c6'},
    {id: 'level-21-30', label: 'Level 21–30', value: 19, color: '#8054b3'},
    {id: 'level-31-40', label: 'Level 31–40', value: 12, color: '#cf525d'},
    {id: 'level-41-plus', label: 'Level 41+', value: 6, color: '#c27b1a'},
];

const userKillStatusData: StatisticDataItem[] = [
    {id: 'kills-0', label: '0 kills', value: 14, color: '#16856c'},
    {id: 'kills-1-4', label: '1–4 kills', value: 34, color: '#3478c6'},
    {id: 'kills-5-9', label: '5–9 kills', value: 26, color: '#8054b3'},
    {id: 'kills-10-19', label: '10–19 kills', value: 17, color: '#cf525d'},
    {id: 'kills-20-plus', label: '20+ kills', value: 9, color: '#c27b1a'},
];

export const statisticsPageData: StatisticsData = {
    countries: {
        id: 0,
        title: 'Countries',
        icon: 'globe',
        data: countriesStatusData,
    },
    mapAreas: {
        id: 1,
        title: 'Map Areas',
        icon: 'map',
        data: mapAreasStatusData,
    },
    mapDamagedAreas: {
        id: 2,
        title: 'Map Damaged Areas',
        icon: 'explosion.svg',
        data: mapDamagedAreasStatusData,
    },
    darts: {
        id: 3,
        title: 'Darts',
        icon: 'rocket',
        data: dartsStatusData,
    },
    dartsHits: {
        id: 4,
        title: 'Darts Hits',
        icon: 'bullseye',
        data: dartsHitsStatusData,
    },
    shields: {
        id: 5,
        title: 'Shields',
        icon: 'shield-halved',
        data: shieldsStatusData,
    },
    gnomes: {
        id: 6,
        title: 'Gnomes',
        icon: 'shapes',
        data: gnomesStatusData,
    },
    wizards: {
        id: 7,
        title: 'Wizards',
        icon: 'hat-wizard',
        data: wizardsStatusData,
    },
    userLevel: {
        id: 8,
        title: 'User Level',
        icon: 'chart-simple',
        data: userLevelStatusData,
    },
    userKill: {
        id: 9,
        title: 'User Kill',
        icon: 'crosshairs',
        data: userKillStatusData,
    },
};
