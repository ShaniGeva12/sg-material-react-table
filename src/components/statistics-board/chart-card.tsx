import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import {useTheme} from '@mui/material/styles';
import {chartsTooltipClasses} from '@mui/x-charts/ChartsTooltip';
import {PieChart} from '@mui/x-charts/PieChart';
import {useDrawingArea} from '@mui/x-charts/hooks';
import expandIcon from '../../assets/icons/expand.svg';
import type {StatisticDataGroup} from '../../types_interfaces/statistic-data-item.tsx';
import {ChartLegend, type ChartItemSelection} from './chart-legend.tsx';
import {getChartIcon} from './chart-icons.ts';
import ChartFilter from './chart-filter.tsx';

const chartMargin = 4;
const chartBackground = '#373C47';
const donutHolePercent = 55;
const emptyPieItems = [{id: 'no-data', label: 'no data', value: 1, color: 'rgba(211, 211, 211, 0.45)'}];

function DialogPieCenter() {
    const {left, top, width, height} = useDrawingArea();

    return (
        <circle
            cx={left + width / 2}
            cy={top + height / 2}
            r={Math.min(width, height) / 2 * donutHolePercent / 100}
            fill={chartBackground}
            fillOpacity={0.4}
            pointerEvents="none"
            aria-hidden="true"
        />
    );
}

const headerIconSx = {
    width: 'clamp(12px, 7cqh, 26px)',
    height: 'clamp(12px, 7cqh, 26px)',
    bgcolor: 'currentColor',
};

type ChartCardProps = {
    group: StatisticDataGroup;
    selection: ChartItemSelection;
    fillAvailableSpace?: boolean;
    showAllLabels?: boolean;
    headerAction?: {label: string; onClick: () => void; opensDialog?: boolean; iconUrl?: string};
};

function ChartCard({group, selection, fillAvailableSpace = false, showAllLabels = false, headerAction}: ChartCardProps) {
    const {direction} = useTheme();
    const total = group.data.reduce((sum, {value}) => sum + value, 0);
    const pieItems = group.data.filter(({value}) => value > 0);
    const hasData = pieItems.length > 0;
    const groupIcon = getChartIcon(group.icon);
    const actionIcon = headerAction?.iconUrl ?? expandIcon;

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
                '--legend-font-size': 'clamp(9px, 5.5cqh, 17px)',
                '--legend-row-gap': 'clamp(2px, 1cqh, 5px)',
                '--legend-footer-gap': 'clamp(3px, 2cqh, 8px)',
                bgcolor: chartBackground,
                color: '#b9b9b9',
            }}
        >
            <CardHeader
                title={group.title}
                avatar={<Box aria-hidden sx={{...headerIconSx, mask: `url("${groupIcon}") center / contain no-repeat`}} />}
                action={(
                    <Box sx={{display: 'flex', alignItems: 'center', gap: 0.5}}>
                        <ChartFilter group={group} selection={selection} />
                        <Box aria-hidden sx={{...headerIconSx, mask: `url("${actionIcon}") center / contain no-repeat`}} />
                        {headerAction && (
                            <Box
                                component="button"
                                type="button"
                                aria-label={headerAction.label}
                                aria-haspopup={headerAction.opensDialog ? 'dialog' : undefined}
                                onClick={headerAction.onClick}
                                sx={{
                                    position: 'absolute', inset: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer',
                                    '&:focus-visible': {outline: '2px solid #90caf9', outlineOffset: '-2px'},
                                }}
                            />
                        )}
                    </Box>
                )}
                sx={{position: 'relative', bgcolor: '#414650', p: 'clamp(3px, 2.5cqh, 18px)', gap: 1, textAlign: 'start'}}
                slotProps={{
                    avatar: {sx: {m: 0}},
                    action: {sx: {m: 0, alignSelf: 'center'}},
                    title: {
                        component: 'h2',
                        variant: 'h6',
                        color: 'inherit',
                        sx: {fontSize: 'clamp(11px, 7.5cqh, 28px)', lineHeight: 1.2},
                    },
                }}
            />
            <CardContent sx={{
                flex: 1,
                minHeight: 0,
                display: 'grid',
                ...(showAllLabels ? {
                    gridTemplateColumns: 'min(22cqw, 42cqh) minmax(0, 1fr)',
                    gridTemplateRows: 'minmax(0, 1fr)',
                    alignItems: 'start',
                } : {
                    gridTemplateRows: 'minmax(0, 1fr) auto',
                }),
                gap: 'clamp(4px, 2.5cqh, 14px)',
                p: 'clamp(4px, min(3cqw, 2.5cqh), 14px)',
                '&:last-child': {pb: 'clamp(4px, min(3cqw, 2.5cqh), 14px)'},
            }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: showAllLabels ? 'column' : 'row',
                    alignItems: showAllLabels ? 'start' : 'center',
                    gap: 1,
                    textAlign: 'start',
                }}>
                    <Box sx={showAllLabels ? {width: '100%', aspectRatio: '1'} : {
                        width: 'min(38cqw, 48cqh)', height: '100%', flexShrink: 0,
                    }}>
                        <PieChart
                            title={group.title}
                            margin={chartMargin}
                            sx={{width: '100%', height: '100%'}}
                            hideLegend
                            onItemClick={hasData ? (event, {dataIndex}) => {
                                const item = pieItems[dataIndex];
                                if (item) selection.onSelectItem(item.label, event.ctrlKey);
                            } : undefined}
                            slotProps={{
                                pieArc: {stroke: 'none'},
                                tooltip: {
                                    dir: direction,
                                    sx: {
                                        textAlign: 'start',
                                        [`& .${chartsTooltipClasses.labelCell}`]: {
                                            paddingInlineStart: 1.5,
                                            paddingInlineEnd: hasData ? 1 : 1.5,
                                        },
                                        ...(!hasData && {
                                            [`& .${chartsTooltipClasses.valueCell}`]: {display: 'none'},
                                        }),
                                    },
                                },
                            }}
                            series={[{
                                data: hasData ? pieItems : emptyPieItems,
                                innerRadius: showAllLabels || !hasData ? 0 : `${donutHolePercent}%`,
                                valueFormatter: hasData ? undefined : () => '',
                            }]}
                        >
                            {showAllLabels && hasData && <DialogPieCenter />}
                        </PieChart>
                    </Box>
                    {!showAllLabels && (
                        <Box component="p" sx={{fontSize: 'clamp(11px, 6.5cqh, 24px)', fontWeight: 600, lineHeight: 1.2}}>
                            Total: {total.toLocaleString()}
                        </Box>
                    )}
                </Box>
                <ChartLegend
                    selection={selection}
                    items={group.data}
                    total={total}
                    showAllLabels={showAllLabels}
                    onShowMore={headerAction?.opensDialog ? headerAction.onClick : undefined}
                    chartMargin={chartMargin}
                />
            </CardContent>
        </Card>
    );
}

export default ChartCard;
