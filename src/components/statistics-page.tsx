import Box from '@mui/material/Box';
import ChartCard from './chart-card.tsx';

const cardGap = 'clamp(8px, 1.5vmin, 16px)';

function StatisticsPage() {
    return (
        <Box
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
                '& > *': {height: 'auto', minHeight: 0, maxWidth: 'none'},
            }}
        >
            {Array.from({length: 8}, (_, index) => <ChartCard key={index} />)}
        </Box>
    );
}

export default StatisticsPage;
