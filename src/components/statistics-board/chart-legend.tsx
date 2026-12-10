import type {StatisticDataItem} from "../../types_interfaces/statistic-data-item.tsx";
import Box from "@mui/material/Box";

const percentageFormatter = new Intl.NumberFormat(undefined, {style: 'percent', maximumFractionDigits: 1});
const dialogColumnGap = 'clamp(10px, 4cqw, 24px)';
const columnDivider = {
    content: '""',
    position: 'absolute',
    gridRow: '1 / -1',
    insetBlock: 0,
    insetInlineStart: `calc(${dialogColumnGap} / -2)`,
    width: '1px',
    bgcolor: 'rgba(185, 185, 185, 0.3)',
};

export type ChartItemSelection = {
    selectedItemIds?: ReadonlySet<string>;
    onSelectItem: (itemId: string, multiSelect: boolean) => void;
};

export function ChartLegend({items, total, showAllLabels, onShowMore, chartMargin, selection}: {
    items: StatisticDataItem[];
    total: number;
    showAllLabels: boolean;
    onShowMore?: () => void;
    chartMargin: number;
    selection: ChartItemSelection;
}) {
    const visibleItemCount = 5;
    const sortedItems = [...items].sort((first, second) => second.value - first.value);
    const visibleItems = showAllLabels ? sortedItems : sortedItems.slice(0, visibleItemCount);
    const columnCount = items.length > 10 ? 3 : 2;
    const rowCount = Math.ceil(items.length / columnCount);

    return (
        <Box component="ul" aria-label="Chart legend" sx={{
            display: showAllLabels ? 'grid' : 'flex',
            flexDirection: 'column',
            gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
            gridTemplateRows: rowCount ? `repeat(${rowCount}, auto)` : 'none',
            gridAutoFlow: 'column',
            listStyle: 'none',
            textAlign: 'start',
            fontSize: showAllLabels ? 'clamp(10px, 4.3cqh, 17px)' : 'var(--legend-font-size)',
            lineHeight: 1.15,
            gap: showAllLabels ? `clamp(3px, 1.2cqh, 10px) ${dialogColumnGap}` : 'var(--legend-row-gap)',
            ...(!showAllLabels && {
                minHeight: 'calc(6 * 1.15em + 5 * var(--legend-row-gap) + var(--legend-footer-gap))',
            }),
            ...(showAllLabels && items.length > 1 && {
                position: 'relative',
                '&::before': {...columnDivider, gridColumn: '2 / 3'},
                ...(columnCount === 3 && {'&::after': {...columnDivider, gridColumn: '3 / 4'}}),
            }),
            m: 0,
            p: 0,
            paddingInlineStart: `${chartMargin}px`,
        }}>
            {visibleItems.map(({id, color, label, value}) => (
                <Box component="li" key={id}>
                    <Box
                        component="button"
                        type="button"
                        aria-pressed={selection.selectedItemIds?.has(id) ?? false}
                        onClick={(event) => selection.onSelectItem(id, event.ctrlKey)}
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: 'auto minmax(0, 1fr) auto auto',
                            alignItems: 'center',
                            gap: 0.5,
                            width: '100%',
                            p: 0,
                            border: 0,
                            bgcolor: 'transparent',
                            color: 'inherit',
                            font: 'inherit',
                            textAlign: 'start',
                            cursor: 'pointer',
                            fontVariantNumeric: 'tabular-nums',
                            '&[aria-pressed="true"]': {color: '#fff', fontWeight: 700},
                            '&:focus-visible': {outline: '2px solid #90caf9', outlineOffset: '-2px'},
                        }}
                    >
                        <Box component="span" aria-hidden sx={{width: '0.75em', height: '0.75em', flexShrink: 0, bgcolor: color}} />
                        <Box component="span" sx={{overflowWrap: 'anywhere'}}>{label}</Box>
                        <Box component="span" sx={{whiteSpace: 'nowrap'}}>{value.toLocaleString()}</Box>
                        <Box component="span" sx={{width: '6ch', textAlign: 'end', whiteSpace: 'nowrap'}}>
                            {percentageFormatter.format(total === 0 ? 0 : value / total)}
                        </Box>
                    </Box>
                </Box>
            ))}
            {!showAllLabels && (
                <Box component="li" sx={{display: 'flex', alignItems: 'center', gap: 1, mt: 'var(--legend-footer-gap)'}}>
                    {items.length > visibleItems.length && (onShowMore ? (
                        <Box
                            component="button"
                            type="button"
                            aria-haspopup="dialog"
                            onClick={onShowMore}
                            sx={{
                                flex: 1, textAlign: 'start', p: 0, border: 0,
                                bgcolor: 'transparent', color: '#90caf9', font: 'inherit', cursor: 'pointer',
                                '&:hover, &:focus-visible': {textDecoration: 'underline'},
                            }}
                        >
                            more items...
                        </Box>
                    ) : <Box component="span" sx={{color: '#90caf9'}}>more items...</Box>)}
                    <Box component="span" sx={{marginInlineStart: 'auto', fontVariantNumeric: 'tabular-nums'}}>
                        {visibleItems.length}/{items.length}
                    </Box>
                </Box>
            )}
        </Box>
    );
}
