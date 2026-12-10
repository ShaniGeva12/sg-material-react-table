import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import directionIcon from '../../assets/icons/arrow-right-arrow-left.svg';

type DirectionChangeProps = {
    isRtl: boolean;
    onToggle: () => void;
};

function DirectionChange({isRtl, onToggle}: DirectionChangeProps) {
    return (
        <Tooltip title="direction change">
            <Button
                size="small"
                variant="outlined"
                aria-label="direction change"
                aria-pressed={isRtl}
                onClick={onToggle}
                sx={{
                    flexShrink: 0, marginInlineStart: 2, mt: 1, minWidth: 0,
                    fontSize: 'var(--dashboard-control-font)',
                }}
            >
                <Box component="span" aria-hidden sx={{
                    width: '1.25em',
                    height: '1.5em',
                    bgcolor: 'currentColor',
                    mask: `url("${directionIcon}") center / contain no-repeat`,
                }} />
            </Button>
        </Tooltip>
    );
}

export default DirectionChange;
