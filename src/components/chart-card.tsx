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

function ChartCard() {
    return (
        <Card
            variant="outlined"
            sx={{width: '100%', maxWidth: 380, bgcolor: '#373C47', color: '#b9b9b9'}}
        >
            <CardHeader
                title="Run status"
                sx={{bgcolor: '#414650'}}
                slotProps={{title: {component: 'h2', variant: 'h6', color: 'inherit'}}}
            />
            <CardContent sx={{pt: 0}}>
                <PieChart
                    title="Runs by status"
                    height={240}
                    slotProps={{
                        pieArc: {stroke: 'none'},
                        legend: {sx: {color: 'inherit'}},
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
