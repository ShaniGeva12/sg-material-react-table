import {useId, useState} from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import Popover from '@mui/material/Popover';
import {useTheme} from '@mui/material/styles';
import filterIcon from '../../assets/icons/filter.svg';
import type {SelectedChartItems, StatisticDataGroup, StatisticDataItem} from '../../types_interfaces/statistic-data-item.tsx';
import type {ChartItemSelection} from './chart-legend.tsx';

const checkboxSx = {color: '#b9b9b9', '&.Mui-checked, &.MuiCheckbox-indeterminate': {color: '#90caf9'}};

function ChartFilter({group, selection}: {group: StatisticDataGroup; selection: ChartItemSelection}) {
    const {direction} = useTheme();
    const popoverId = useId();
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
    const [draft, setDraft] = useState<SelectedChartItems>(() => new Map());
    const horizontalEnd = direction === 'rtl' ? 'left' : 'right';
    const checkedCount = group.data.filter(({id}) => draft.has(id)).length;
    const allChecked = checkedCount > 0 && checkedCount === group.data.length;

    function updateDraft(item: StatisticDataItem, checked: boolean) {
        setDraft((current) => {
            const next = new Map(current);
            if (checked) next.set(item.id, item);
            else next.delete(item.id);
            return next;
        });
    }

    return (
        <>
            <IconButton
                size="small"
                aria-label={`Filter ${group.title}`}
                aria-haspopup="dialog"
                aria-expanded={Boolean(anchorEl)}
                aria-controls={anchorEl ? popoverId : undefined}
                onClick={(event) => {
                    setDraft(new Map(selection.selectedItems));
                    setAnchorEl(event.currentTarget);
                }}
                sx={{position: 'relative', zIndex: 1, p: '2px', color: 'inherit', fontSize: 'clamp(12px, 7cqh, 26px)'}}
            >
                <Box component="span" aria-hidden sx={{
                    width: '1em', height: '1em', bgcolor: 'currentColor',
                    mask: `url("${filterIcon}") center / contain no-repeat`,
                }} />
            </IconButton>
            <Popover
                open={Boolean(anchorEl)}
                anchorEl={anchorEl}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{vertical: 'bottom', horizontal: horizontalEnd}}
                transformOrigin={{vertical: 'top', horizontal: horizontalEnd}}
                slotProps={{paper: {
                    id: popoverId, role: 'dialog', 'aria-label': `Filter ${group.title}`, dir: direction,
                    sx: {width: 280, bgcolor: '#373C47', color: '#fff', textAlign: 'start'},
                }}}
            >
                <Box sx={{maxHeight: 'min(50dvh, 320px)', overflowY: 'auto', display: 'grid', px: 1.5, py: 0.5}}>
                    <FormControlLabel
                        sx={{m: 0}}
                        label="check all"
                        control={<Checkbox
                            size="small"
                            checked={allChecked}
                            indeterminate={checkedCount > 0 && !allChecked}
                            disabled={group.data.length === 0}
                            onChange={() => setDraft(allChecked ? new Map() : new Map(group.data.map((item) => [item.id, item])))}
                            sx={checkboxSx}
                        />}
                    />
                    {group.data.map((item) => (
                        <FormControlLabel
                            key={item.id}
                            sx={{m: 0}}
                            control={<Checkbox
                                size="small"
                                checked={draft.has(item.id)}
                                onChange={(_, checked) => updateDraft(item, checked)}
                                sx={checkboxSx}
                            />}
                            label={item.label}
                        />
                    ))}
                </Box>
                <Box sx={{display: 'flex', justifyContent: 'flex-end', gap: 1, p: 1, borderTop: '1px solid #626976'}}>
                    <Button size="small" onClick={() => setAnchorEl(null)} sx={{color: 'inherit', textTransform: 'none'}}>
                        cancel
                    </Button>
                    <Button size="small" variant="contained" sx={{textTransform: 'none'}} onClick={() => {
                        selection.onApplyFilter(draft);
                        setAnchorEl(null);
                    }}>
                        apply
                    </Button>
                </Box>
            </Popover>
        </>
    );
}

export default ChartFilter;
