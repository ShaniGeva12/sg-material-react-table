import Dialog from '@mui/material/Dialog';
import compressIcon from '../../assets/icons/compress.svg';
import ChartCard from './chart-card.tsx';
import type {ChartItemSelection} from './chart-legend.tsx';
import type {StatisticDataGroup} from '../../types_interfaces/statistic-data-item.tsx';

type ChartDialogProps = {
    group: StatisticDataGroup;
    selection: ChartItemSelection;
    open: boolean;
    onClose: () => void;
    width: number;
    height: number;
};

function ChartDialog({group, selection, open, onClose, width, height}: ChartDialogProps) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-label={group.title}
            maxWidth={false}
            slotProps={{paper: {sx: {
                display: 'grid',
                width,
                minWidth: group.data.length > 10 ? 'min(520px, calc(100dvw - 8px))' : undefined,
                height,
                maxWidth: 'calc(100dvw - 8px)',
                maxHeight: 'calc(100dvh - 8px)',
                m: 0,
            }}}}
        >
            <ChartCard
                group={group}
                selection={selection}
                fillAvailableSpace
                showAllLabels
                headerAction={{label: `Close ${group.title}`, onClick: onClose, iconUrl: compressIcon}}
            />
        </Dialog>
    );
}

export default ChartDialog;
