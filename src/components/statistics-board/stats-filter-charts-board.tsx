import {useRef, useState} from 'react';
import Box from '@mui/material/Box';
import ChartCard from './chart-card.tsx';
import ChartDialog from './chart-dialog.tsx';
import type {ChartItemSelection} from './chart-legend.tsx';
import type {StatisticDataGroup} from '../../types_interfaces/statistic-data-item.tsx';

const cardGap = 'clamp(6px, 1.35vmin, 24px)';
type StatisticsPageProps = {
    groups: StatisticDataGroup[];
    selectedItemsByChart: ReadonlyMap<StatisticDataGroup['id'], ReadonlySet<string>>;
    onSelectItem: (chartId: StatisticDataGroup['id'], itemLabel: string, multiSelect: boolean) => void;
    onApplyFilter: (chartId: StatisticDataGroup['id'], itemLabels: ReadonlySet<string>) => void;
};

function StatsFilterChartsBoard({groups, selectedItemsByChart, onSelectItem, onApplyFilter}: StatisticsPageProps) {
    const gridRef = useRef<HTMLDivElement>(null);
    const [selectedChart, setSelectedChart] = useState<{chartId: StatisticDataGroup['id']; width: number; height: number}>();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const dialogGroup = groups.find(({id}) => id === selectedChart?.chartId);

    function getSelection(chartId: StatisticDataGroup['id']): ChartItemSelection {
        return {
            selectedItemLabels: selectedItemsByChart.get(chartId),
            onSelectItem: (itemLabel, multiSelect) => onSelectItem(chartId, itemLabel, multiSelect),
            onApplyFilter: (itemLabels) => onApplyFilter(chartId, itemLabels),
        };
    }

    function openChart(group: StatisticDataGroup) {
        const grid = gridRef.current;
        const card = grid?.firstElementChild;
        if (!grid || !card) return;

        const {width, height} = card.getBoundingClientRect();
        const {columnGap, rowGap} = window.getComputedStyle(grid);
        setSelectedChart({
            chartId: group.id,
            width: width * 3 + Number.parseFloat(columnGap) * 2,
            height: height * 2 + Number.parseFloat(rowGap),
        });
        setIsDialogOpen(true);
    }

    return (
        <Box
            ref={gridRef}
            sx={{
                boxSizing: 'border-box',
                width: '100%',
                flex: 1,
                minHeight: 0,
                p: cardGap,
                display: 'grid',
                gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                gridAutoRows: 'minmax(0, 1fr)',
                rowGap: cardGap,
                columnGap: cardGap,
            }}
        >
            {groups.map((group) => (
                <ChartCard
                    key={group.id}
                    group={group}
                    selection={getSelection(group.id)}
                    fillAvailableSpace
                    headerAction={{label: `Expand ${group.title}`, onClick: () => openChart(group), opensDialog: true}}
                />
            ))}
            {selectedChart && dialogGroup && (
                <ChartDialog
                    group={dialogGroup}
                    width={selectedChart.width}
                    height={selectedChart.height}
                    selection={getSelection(dialogGroup.id)}
                    open={isDialogOpen}
                    onClose={() => setIsDialogOpen(false)}
                />
            )}
        </Box>
    );
}

export default StatsFilterChartsBoard;
