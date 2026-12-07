import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import {PieChart} from '@mui/x-charts/PieChart';

const runStatusData = [
    {id: 'completed', label: 'Completed', value: 42, color: '#16856c'},
    {id: 'running', label: 'Running', value: 24, color: '#3478c6'},
    {id: 'queued', label: 'Queued', value: 16, color: '#8054b3'},
    {id: 'failed', label: 'Failed', value: 11, color: '#cf525d'},
    {id: 'canceled', label: 'Canceled', value: 7, color: '#c27b1a'},
];

function ChartCard({fillAvailableSpace = false}: {fillAvailableSpace?: boolean}) {
    return (
        <Card
            variant="outlined"
            sx={{
                boxSizing: 'border-box',
                width: '100%',
                maxWidth: fillAvailableSpace ? 'none' : 380,
                height: fillAvailableSpace ? 'auto' : 320,
                minHeight: 0,
                containerType: 'size',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: '#373C47',
                color: '#b9b9b9',
            }}
        >
            <CardHeader
                title="Run status"
                sx={{bgcolor: '#414650', p: 'clamp(3px, 3cqh, 16px)'}}
                slotProps={{title: {
                    component: 'h2',
                    variant: 'h6',
                    color: 'inherit',
                    sx: {fontSize: 'clamp(11px, 7cqh, 20px)', lineHeight: 1.2},
                }}}
            />
            <CardContent sx={{flex: 1, minHeight: 0, p: 0, '&:last-child': {pb: 0}}}>
                <PieChart
                    title="Runs by status"
                    margin={4}
                    sx={{width: '100%', height: '100%'}}
                    slotProps={{
                        pieArc: {stroke: 'none'},
                        legend: {sx: {
                            color: 'inherit',
                            fontSize: 'clamp(8px, 5cqh, 12px)',
                            gap: 'clamp(2px, 2cqh, 8px)',
                            m: 'clamp(2px, 2cqw, 8px)',
                            '& .MuiChartsLegend-series': {gap: 'clamp(2px, 2cqw, 8px)'},
                        }},
                    }}
                    series={[{
                        data: runStatusData,
                        innerRadius: '60%',
                    }]}
                />
            </CardContent>
        </Card>
    );
}

export default ChartCard;
