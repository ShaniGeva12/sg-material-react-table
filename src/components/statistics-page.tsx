import {useRef, useState} from 'react';
import Box from '@mui/material/Box';
import ChartCard from './chart-card.tsx';
import ChartDialog from './chart-dialog.tsx';
import {statisticsPageData} from '../const/statistics-data.tsx';
import type {StatisticDataGroup} from '../types_interfaces/statistic-data-item.tsx';

const cardGap = 'clamp(8px, 1.5vmin, 16px)';

function StatisticsPage() {
    const gridRef = useRef<HTMLDivElement>(null);
    const [selectedChart, setSelectedChart] = useState<{group: StatisticDataGroup; width: number; height: number}>();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    function openChart(group: StatisticDataGroup) {
        const grid = gridRef.current;
        const card = grid?.firstElementChild;
        if (!grid || !card) return;

        const {width, height} = card.getBoundingClientRect();
        const {columnGap, rowGap} = window.getComputedStyle(grid);
        setSelectedChart({
            group,
            width: width * 2 + Number.parseFloat(columnGap),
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
                height: '100dvh',
                p: 'clamp(4px, 1.5vmin, 16px)',
                display: 'grid',
                gridTemplateColumns: {
                    xs: 'repeat(2, minmax(0, 1fr))',
                    md: 'repeat(4, minmax(0, 1fr))',
                },
                '@media (min-width: 560px) and (orientation: landscape)': {
                    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                },
                gridAutoRows: 'minmax(0, 1fr)',
                rowGap: cardGap,
                columnGap: cardGap,
            }}
        >
            {Object.values(statisticsPageData).map((group) => (
                <ChartCard
                    key={group.id}
                    group={group}
                    fillAvailableSpace
                    headerAction={{label: `Expand ${group.title}`, onClick: () => openChart(group), opensDialog: true}}
                />
            ))}
            {selectedChart && (
                <ChartDialog {...selectedChart} open={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
            )}
        </Box>
    );
}

export default StatisticsPage;
