import {statisticsPageData} from './statistics-data.tsx';
import type {StatisticDataGroup, StatisticsData} from '../types_interfaces/statistic-data-item.tsx';
import type {StatDetails} from '../types_interfaces/statiatics-table-details.tsx';

const initialRowCount = 1_000;
export const totalStatisticsRows = 200_000;

const groupKeys = Object.keys(statisticsPageData) as (keyof StatisticsData)[];

export const statisticsTableColumns = groupKeys.map((key) => ({
    accessorKey: key,
    header: statisticsPageData[key].title,
}));

export function filterStatisticsRows(
    rows: StatDetails[],
    selectedItemsByChart: ReadonlyMap<StatisticDataGroup['id'], ReadonlySet<string>>,
): StatDetails[] {
    const filters = groupKeys.flatMap((key) => {
        const group = statisticsPageData[key];
        const selectedIds = selectedItemsByChart.get(group.id);
        if (!selectedIds?.size) return [];

        const labels = new Set(group.data.filter(({id}) => selectedIds.has(id)).map(({label}) => label));
        return [{key, labels}];
    });

    return filters.length === 0 ? rows : rows.filter((row) =>
        filters.every(({key, labels}) => labels.has(row[key])),
    );
}

const samplingGroups = groupKeys.map((key) => {
    let total = 0;
    const choices = statisticsPageData[key].data.map(({label, value}) => {
        total += value;
        return {label, upperBound: total};
    });
    return {key, choices, total};
});

function generateStatisticsRows(startId: number, count: number): StatDetails[] {
    return Array.from({length: count}, (_, offset) => {
        const details = Object.fromEntries(samplingGroups.map(({key, choices, total}) => {
            const sample = Math.random() * total;
            const choice = choices.find(({upperBound}) => sample < upperBound);
            return [key, choice?.label ?? choices[0]?.label ?? ''];
        })) as Record<keyof StatisticsData, string>;

        return {id: startId + offset, ...details};
    });
}

export const initialStatisticsRows = generateStatisticsRows(0, initialRowCount);

export function getNextStatisticsRows(loadedCount: number, batchSize: number): StatDetails[] {
    return generateStatisticsRows(loadedCount, Math.min(batchSize, totalStatisticsRows - loadedCount));
}
