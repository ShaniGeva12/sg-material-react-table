import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import {useTheme} from '@mui/material/styles';
import arrowLeftIcon from '../../assets/icons/arrow-left-long.svg';
import arrowRightIcon from '../../assets/icons/arrow-right-long.svg';
import type {SelectedGroupsWithItems, StatisticDataGroup, StatisticDataItem} from '../../types_interfaces/statistic-data-item.tsx';
import {getChartIcon} from '../statistics-board/chart-icons.ts';

const chipColors = {
    color: '#5ca7ff',
    borderColor: 'currentColor',
    bgcolor: '#2a2d36',
};

const clearAllColors = {
    color: '#b9b9b9',
    borderColor: 'transparent',
    bgcolor: 'transparent',
};

type ChipsHeaderProps = {
    groups: StatisticDataGroup[];
    selectedItemsByChart: Readonly<SelectedGroupsWithItems>;
    onDeleteChip: (chartId: StatisticDataGroup['id']) => void;
    onClearAll: () => void;
};

function SelectedItemLabel({label, color}: Pick<StatisticDataItem, 'label' | 'color'>) {
    return (
        <Box component="span" sx={{display: 'inline-flex', alignItems: 'center', gap: 0.5, verticalAlign: 'middle'}}>
            <Box component="span" aria-hidden sx={{width: 8, height: 8, flexShrink: 0, bgcolor: color}} />
            <bdi>{label}</bdi>
        </Box>
    );
}

function ChipsHeader({groups, selectedItemsByChart, onDeleteChip, onClearAll}: ChipsHeaderProps) {
    const {direction} = useTheme();
    const arrowIcon = direction === 'rtl' ? arrowLeftIcon : arrowRightIcon;
    const chips = [...selectedItemsByChart].flatMap(([chartId, selectedItems]) => {
        const group = groups.find(({id}) => id === chartId);
        if (!group) return [];

        const items = group.data.filter(({id}) => selectedItems.has(id));
        if (items.length === 0) return [];

        return [(
            <Chip
                key={group.id}
                size="small"
                variant="outlined"
                dir={direction}
                sx={{
                    ...chipColors,
                    minWidth: 0,
                    fontSize: 'var(--dashboard-control-font)',
                    height: '2em',
                    '&:hover, &.Mui-focusVisible': {bgcolor: chipColors.bgcolor},
                    '& .MuiChip-label': {display: 'flex', alignItems: 'center', gap: 0.5},
                    '& .MuiChip-icon': {
                        color: 'inherit',
                        flexShrink: 0,
                        margin: 0,
                        marginInlineStart: '4px',
                        marginInlineEnd: '-4px',
                    },
                    '& .MuiChip-deleteIcon': {
                        color: 'inherit',
                        fontSize: '1.3em',
                        flexShrink: 0,
                        margin: 0,
                        marginInlineStart: '-4px',
                        marginInlineEnd: '4px',
                        '&:hover': {color: 'inherit'},
                    },
                }}
                icon={<Box component="span" aria-hidden sx={{
                    width: '1em',
                    height: '1em',
                    bgcolor: 'currentColor',
                    mask: `url("${getChartIcon(group.icon)}") center / contain no-repeat`,
                }} />}
                label={<>
                    <bdi>{group.title}</bdi>
                    <span>/</span>
                    {items.length === 1 ? <SelectedItemLabel {...items[0]} /> : (
                        <Tooltip
                            describeChild
                            slotProps={{tooltip: {sx: {boxSizing: 'border-box', maxHeight: '75dvh', overflowY: 'auto'}}}}
                            title={
                                <Box component="ul" dir={direction} sx={{
                                    m: 0, p: 0, listStyle: 'none', textAlign: 'start',
                                    display: 'grid', rowGap: '0.5rem', fontSize: 'var(--dashboard-control-font)',
                                }}>
                                    {items.map((item) => <li key={item.id}><SelectedItemLabel {...item} /></li>)}
                                </Box>
                            }
                        >
                            <Box component="bdi" tabIndex={0}>{items.length} selected</Box>
                        </Tooltip>
                    )}
                </>}
                onDelete={() => onDeleteChip(group.id)}
            />
        )];
    });

    return (
        <Box component="header" aria-label="Selected chart items" sx={{display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1, px: 2, pt: 1}}>
            <Button
                size="small"
                variant="outlined"
                disabled={chips.length === 0}
                onClick={onClearAll}
                startIcon={<HighlightOffIcon sx={{color: clearAllColors.color}} />}
                sx={{
                    ...clearAllColors,
                    gap: 0.25,
                    fontSize: 'var(--dashboard-control-font)',
                    textTransform: 'none',
                    paddingInlineStart: 0,
                    paddingInlineEnd: 1,
                    borderRadius: 0,
                    borderInlineEndColor: clearAllColors.color,
                    '& .MuiButton-startIcon': {m: 0},
                    '&:hover:not(.Mui-disabled)': {
                        borderColor: clearAllColors.borderColor,
                        borderInlineEndColor: clearAllColors.color,
                        textDecoration: 'underline',
                    },
                    '&.Mui-disabled': {...clearAllColors, opacity: 0.45},
                }}
            >
                clear all
            </Button>
            {chips.map((chip, index) => (
                <Box key={chip.key} sx={{display: 'flex', alignItems: 'center', gap: 1, maxWidth: '100%'}}>
                    {index > 0 && (
                        <Box component="span" aria-hidden sx={{
                            width: 16,
                            height: 16,
                            flexShrink: 0,
                            bgcolor: '#d3d3d3',
                            mask: `url("${arrowIcon}") center / contain no-repeat`,
                        }} />
                    )}
                    {chip}
                </Box>
            ))}
        </Box>
    );
}

export default ChipsHeader;
