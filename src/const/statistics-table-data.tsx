import {statisticsPageData} from './statistics-data.tsx';
import type {SelectedGroupsWithItems, StatisticDataGroup, StatisticsData} from '../types_interfaces/statistic-data-item.tsx';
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
    selectedItemsByChart: Readonly<SelectedGroupsWithItems>,
): StatDetails[] {
    const filters = groupKeys.flatMap((key) => {
        const items = selectedItemsByChart.get(statisticsPageData[key].id);
        if (!items?.size) return [];

        const labels = new Set(Array.from(items.values(), ({label}) => label));
        return [{key, labels}];
    });

    return filters.length === 0 ? rows : rows.filter((row) =>
        filters.every(({key, labels}) => labels.has(row[key])),
    );
}

export function summarizeStatisticsRows(rows: readonly StatDetails[]): StatisticDataGroup[] {
    return groupKeys.map((key) => {
        const group = statisticsPageData[key];
        const counts = new Map<string, number>();
        for (const row of rows) {
            const label = row[key];
            counts.set(label, (counts.get(label) ?? 0) + 1);
        }

        return {...group, data: group.data.map((item) => ({...item, value: counts.get(item.label) ?? 0}))};
    });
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
