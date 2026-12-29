import {useId, useState} from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import Popover from '@mui/material/Popover';
import {useTheme} from '@mui/material/styles';
import filterIcon from '../../assets/icons/filter.svg';
import type {StatisticDataGroup} from '../../types_interfaces/statistic-data-item.tsx';
import type {ChartItemSelection} from './chart-legend.tsx';

function ChartFilter({group, selection}: {group: StatisticDataGroup; selection: ChartItemSelection}) {
    const {direction} = useTheme();
    const popoverId = useId();
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
    const [draft, setDraft] = useState(new Set<string>());
    const horizontalEnd = direction === 'rtl' ? 'left' : 'right';

    function updateDraft(label: string, checked: boolean) {
        setDraft((current) => {
            const next = new Set(current);
            if (checked) next.add(label);
            else next.delete(label);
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
                    setDraft(new Set(selection.selectedItemLabels));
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
                    {group.data.map(({id, label}) => (
                        <FormControlLabel
                            key={id}
                            sx={{m: 0}}
                            control={<Checkbox
                                size="small"
                                checked={draft.has(label)}
                                onChange={(_, checked) => updateDraft(label, checked)}
                                sx={{color: '#b9b9b9', '&.Mui-checked': {color: '#90caf9'}}}
                            />}
                            label={label}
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
