import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import {PieChart} from '@mui/x-charts/PieChart';
import globeIcon from '../assets/icons/globe.svg';
import windowRestoreIcon from '../assets/icons/window-restore.svg';
import type {StatisticDataGroup, StatisticDataItem} from '../types_interfaces/statistic-data-item.tsx';

const chartMargin = 4;
const percentageFormatter = new Intl.NumberFormat(undefined, {style: 'percent', maximumFractionDigits: 1});
const headerIcons = import.meta.glob<string>('../assets/icons/*.svg', {
    eager: true,
    import: 'default',
    query: '?url',
});

const headerIconSx = {
    width: 'clamp(12px, 7cqh, 20px)',
    height: 'clamp(12px, 7cqh, 20px)',
    bgcolor: 'currentColor',
};

type ChartCardProps = {
    group: StatisticDataGroup;
    fillAvailableSpace?: boolean;
    showAllLabels?: boolean;
    headerAction?: {label: string; onClick: () => void; opensDialog?: boolean; iconUrl?: string};
};

function ChartLegend({items, total, showAllLabels, onShowMore}: {
    items: StatisticDataItem[];
    total: number;
    showAllLabels: boolean;
    onShowMore?: () => void;
}) {
    const visibleItemCount = 5;
    const visibleItems = showAllLabels ? items : items.slice(0, visibleItemCount);

    return (
        <Box component="ul" aria-label="Chart legend" sx={{
            display: showAllLabels ? 'grid' : 'flex',
            flexDirection: 'column',
            gridTemplateColumns: `repeat(${items.length > 10 ? 3 : 2}, minmax(0, 1fr))`,
            listStyle: 'none',
            textAlign: 'start',
            fontSize: 'clamp(8px, 5cqh, 12px)',
            lineHeight: 1.15,
            gap: showAllLabels ? 'clamp(4px, 2cqh, 12px) clamp(10px, 4cqw, 24px)' : '2px 8px',
            m: 0,
            p: 0,
            paddingInlineStart: `${chartMargin}px`,
        }}>
            {visibleItems.map(({id, color, label, value}) => (
                <Box component="li" key={id} sx={{
                    display: 'grid',
                    gridTemplateColumns: 'auto minmax(0, 1fr) auto auto',
                    alignItems: 'center',
                    gap: 0.5,
                    fontVariantNumeric: 'tabular-nums',
                }}>
                    <Box component="span" aria-hidden sx={{width: '0.75em', height: '0.75em', flexShrink: 0, bgcolor: color}} />
                    <Box component="span" sx={{overflowWrap: 'anywhere'}}>{label}</Box>
                    <Box component="span" sx={{whiteSpace: 'nowrap'}}>{value.toLocaleString()}</Box>
                    <Box component="span" sx={{width: '6ch', textAlign: 'end', whiteSpace: 'nowrap'}}>
                        {percentageFormatter.format(total === 0 ? 0 : value / total)}
                    </Box>
                </Box>
            ))}
            {!showAllLabels && items.length > visibleItemCount && (
                <Box component="li" sx={{color: '#90caf9'}}>
                    {onShowMore ? (
                        <Box
                            component="button"
                            type="button"
                            aria-haspopup="dialog"
                            onClick={onShowMore}
                            sx={{
                                display: 'block', width: '100%', textAlign: 'start', p: 0, border: 0,
                                bgcolor: 'transparent', color: 'inherit', font: 'inherit', cursor: 'pointer',
                                '&:hover, &:focus-visible': {textDecoration: 'underline'},
                            }}
                        >
                            more items...
                        </Box>
                    ) : 'more items...'}
                </Box>
            )}
        </Box>
    );
}

function ChartCard({group, fillAvailableSpace = false, showAllLabels = false, headerAction}: ChartCardProps) {
    const total = group.data.reduce((sum, {value}) => sum + value, 0);
    const iconName = group.icon?.replace(/\.svg$/, '') ?? 'globe';
    const groupIcon = headerIcons[`../assets/icons/${iconName}.svg`] ?? globeIcon;
    const actionIcon = headerAction?.iconUrl ?? windowRestoreIcon;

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
                title={group.title}
                avatar={<Box aria-hidden sx={{...headerIconSx, mask: `url("${groupIcon}") center / contain no-repeat`}} />}
                action={(
                    <>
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
                    </>
                )}
                sx={{position: 'relative', bgcolor: '#414650', p: 'clamp(3px, 3cqh, 16px)', gap: 1, textAlign: 'start'}}
                slotProps={{
                    avatar: {sx: {m: 0}},
                    action: {sx: {m: 0, alignSelf: 'center'}},
                    title: {
                        component: 'h2',
                        variant: 'h6',
                        color: 'inherit',
                        sx: {fontSize: 'clamp(11px, 7cqh, 20px)', lineHeight: 1.2},
                    },
                }}
            />
            <CardContent sx={{
                flex: 1,
                minHeight: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(6px, 4cqh, 14px)',
                p: 'clamp(4px, 3cqw, 12px)',
                '&:last-child': {pb: 'clamp(4px, 3cqw, 12px)'},
            }}>
                <Box sx={{display: 'flex', alignItems: 'center', gap: 1, textAlign: 'start'}}>
                    <Box sx={{width: 'min(38cqw, 34cqh)', aspectRatio: '1', flexShrink: 0}}>
                        <PieChart
                            title={group.title}
                            margin={chartMargin}
                            sx={{width: '100%', height: '100%'}}
                            hideLegend
                            slotProps={{pieArc: {stroke: 'none'}}}
                            series={[{
                                data: group.data,
                                innerRadius: '60%',
                            }]}
                        />
                    </Box>
                    <Box component="p" sx={{fontSize: 'clamp(11px, 6cqh, 18px)', fontWeight: 600}}>
                        Total: {total.toLocaleString()}
                    </Box>
                </Box>
                <ChartLegend
                    items={group.data}
                    total={total}
                    showAllLabels={showAllLabels}
                    onShowMore={headerAction?.opensDialog ? headerAction.onClick : undefined}
                />
            </CardContent>
        </Card>
    );
}

export default ChartCard;
