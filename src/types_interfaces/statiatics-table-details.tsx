import type {StatisticsData} from './statistic-data-item.tsx';

export type StatDetails = Record<keyof StatisticsData, string> & {
    id: number;
};
