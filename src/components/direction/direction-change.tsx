import Button from '@mui/material/Button';

type DirectionChangeProps = {
    isRtl: boolean;
    onToggle: () => void;
};

function DirectionChange({isRtl, onToggle}: DirectionChangeProps) {
    return (
        <Button
            size="small"
            variant="outlined"
            aria-pressed={isRtl}
            onClick={onToggle}
            sx={{alignSelf: 'flex-start', mx: 2, mt: 1, textTransform: 'none'}}
        >
            direction change
        </Button>
    );
}

export default DirectionChange;
