export type StatisticDataItem = {
    id: string;
    label: string;
    value: number;
    color: string;
};

export type StatisticDataGroup = {
    id: string | number;
    title: string;
    icon?: string;
    data: StatisticDataItem[];
};

export type StatisticsData = {
    countries: StatisticDataGroup;
    mapAreas: StatisticDataGroup;
    mapDamagedAreas: StatisticDataGroup;
    darts: StatisticDataGroup;
    dartsHits: StatisticDataGroup;
    shields: StatisticDataGroup;
    gnomes: StatisticDataGroup;
    wizards: StatisticDataGroup;
    userLevel: StatisticDataGroup;
    userKill: StatisticDataGroup;
};
