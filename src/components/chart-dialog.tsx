import Dialog from '@mui/material/Dialog';
import pictureInPictureIcon from '../assets/icons/picture-in-picture.svg';
import ChartCard from './chart-card.tsx';
import type {StatisticDataGroup} from '../types_interfaces/statistic-data-item.tsx';

type ChartDialogProps = {
    group: StatisticDataGroup;
    open: boolean;
    onClose: () => void;
    width: number;
    height: number;
};

function ChartDialog({group, open, onClose, width, height}: ChartDialogProps) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-label={group.title}
            maxWidth={false}
            slotProps={{paper: {sx: {
                display: 'grid',
                width,
                height,
                maxWidth: 'calc(100dvw - 8px)',
                maxHeight: 'calc(100dvh - 8px)',
                m: 0,
            }}}}
        >
            <ChartCard
                group={group}
                fillAvailableSpace
                showAllLabels
                headerAction={{label: `Close ${group.title}`, onClick: onClose, iconUrl: pictureInPictureIcon}}
            />
        </Dialog>
    );
}

export default ChartDialog;
