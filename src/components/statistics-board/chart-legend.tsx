import {useLayoutEffect, useRef, useState} from 'react';
import type {SelectedChartItems, StatisticDataItem} from "../../types_interfaces/statistic-data-item.tsx";
import Box from "@mui/material/Box";

const percentageFormatter = new Intl.NumberFormat(undefined, {style: 'percent', maximumFractionDigits: 20});
const zeroDigit = new Intl.NumberFormat().format(0);

function formatPercentage(ratio: number) {
    return percentageFormatter.formatToParts(ratio).map(({type, value}) => {
        if (type !== 'fraction') return value;

        const digits = Array.from(value);
        const firstNonzero = digits.findIndex((digit) => digit !== zeroDigit);
        return digits.slice(0, firstNonzero + 1).join('');
    }).join('');
}

export type ChartItemSelection = {
    selectedItems?: Readonly<SelectedChartItems>;
    onSelectItem: (item: StatisticDataItem, multiSelect: boolean) => void;
    onApplyFilter: (items: Readonly<SelectedChartItems>) => void;
};

export function ChartLegend({items, total, showAllLabels, onShowMore, chartMargin, selection}: {
    items: StatisticDataItem[];
    total: number;
    showAllLabels: boolean;
    onShowMore?: () => void;
    chartMargin: number;
    selection: ChartItemSelection;
}) {
    const visibleItemCount = 4;
    const sortedItems = items.filter(({value}) => value > 0).sort((first, second) => second.value - first.value);
    const matchingItemCount = sortedItems.length;
    const visibleItems = showAllLabels ? sortedItems : sortedItems.slice(0, visibleItemCount);
    const legendRef = useRef<HTMLUListElement>(null);
    const [columnCount, setColumnCount] = useState(1);

    useLayoutEffect(() => {
        const legend = legendRef.current;
        const firstRow = legend?.firstElementChild;
        if (!showAllLabels || !legend || !firstRow) return;

        const observer = new ResizeObserver(() => {
            const rowHeight = firstRow.getBoundingClientRect().height;
            const rowGap = Number.parseFloat(getComputedStyle(firstRow).marginBlockEnd);
            const rowsPerColumn = Math.max(1, Math.floor((legend.clientHeight + rowGap) / (rowHeight + rowGap)));
            setColumnCount(Math.ceil(matchingItemCount / rowsPerColumn));
        });
        observer.observe(legend);
        observer.observe(firstRow);
        return () => observer.disconnect();
    }, [matchingItemCount, showAllLabels]);

    return (
        <Box component="ul" ref={legendRef} aria-label="Chart legend" sx={{
            listStyle: 'none',
            textAlign: 'start',
            fontSize: showAllLabels ? 'clamp(10px, 4.3cqh, 17px)' : 'var(--legend-font-size)',
            lineHeight: 1.15,
            ...(showAllLabels ? {
                alignSelf: 'stretch',
                minHeight: 0,
                columnFill: 'auto',
                columnCount,
                columnWidth: '160px',
                columnGap: 'clamp(10px, 4cqw, 24px)',
                columnRule: '1px solid rgba(185, 185, 185, 0.3)',
                overflowX: 'auto',
                '& > li': {breakInside: 'avoid', marginBlockEnd: 'clamp(3px, 1.2cqh, 10px)'},
            } : {
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--legend-row-gap)',
                minHeight: 'calc(6 * 1.15em + 5 * var(--legend-row-gap) + var(--legend-footer-gap))',
            }),
            m: 0,
            p: 0,
            paddingInlineStart: `${chartMargin}px`,
        }}>
            {visibleItems.map((item) => (
                <Box component="li" key={item.id}>
                    <Box
                        component="button"
                        type="button"
                        aria-pressed={selection.selectedItems?.has(item.id) ?? false}
                        onClick={(event) => selection.onSelectItem(item, event.ctrlKey)}
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: 'auto minmax(0, 1fr) auto auto',
                            alignItems: 'center',
                            gap: 0.5,
                            width: '100%',
                            boxSizing: 'border-box',
                            p: 0,
                            paddingInline: showAllLabels ? '4px' : 0,
                            paddingBlock: showAllLabels ? '2px' : 0,
                            border: 0,
                            bgcolor: 'transparent',
                            color: 'inherit',
                            font: 'inherit',
                            textAlign: 'start',
                            cursor: 'pointer',
                            fontVariantNumeric: 'tabular-nums',
                            '&[aria-pressed="true"]': {
                                color: '#fff',
                                fontWeight: 700,
                                ...(showAllLabels && {
                                    bgcolor: 'rgba(34, 37, 45, 0.7)',
                                    '& .chart-legend-swatch': {outline: '1px solid #fff', outlineOffset: '1px'},
                                }),
                            },
                            '&:focus-visible': {outline: '2px solid #90caf9', outlineOffset: '-2px'},
                        }}
                    >
                        <Box component="span" aria-hidden className="chart-legend-swatch" sx={{
                            width: '0.75em', height: '0.75em', flexShrink: 0, bgcolor: item.color,
                            margin: showAllLabels ? '2px' : 0,
                        }} />
                        <Box component="span" title={showAllLabels ? item.label : undefined} sx={showAllLabels ? {
                            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                        } : {overflowWrap: 'anywhere'}}>{item.label}</Box>
                        <Box component="span" sx={{whiteSpace: 'nowrap'}}>{item.value.toLocaleString()}</Box>
                        <Box component="span" sx={{minWidth: '6ch', textAlign: 'end', whiteSpace: 'nowrap'}}>
                            {formatPercentage(total === 0 ? 0 : item.value / total)}
                        </Box>
                    </Box>
                </Box>
            ))}
            {!showAllLabels && (
                <Box component="li" sx={{
                    display: 'flex', alignItems: 'center', gap: 1,
                    marginBlockStart: 'auto', paddingBlockStart: 'var(--legend-footer-gap)',
                    paddingBlockEnd: '0.25rem',
                }}>
                    {matchingItemCount > visibleItems.length && (onShowMore ? (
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
                        {visibleItems.length}/{matchingItemCount}
                    </Box>
                </Box>
            )}
        </Box>
    );
}
