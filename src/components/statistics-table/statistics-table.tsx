import {useEffect, useMemo, useRef, useState} from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import {
    MaterialReactTable,
    useMaterialReactTable,
    type MRT_ColumnDef, type MRT_SortingState, type MRT_RowVirtualizer,
} from 'material-react-table';
import {filterStatisticsRows, getNextStatisticsRows, initialStatisticsRows, statisticsTableColumns, totalStatisticsRows} from "../../const/statistics-table-data.tsx";
import type {StatisticDataGroup} from '../../types_interfaces/statistic-data-item.tsx';
import type {StatDetails} from "../../types_interfaces/statiatics-table-details.tsx";

const batchSize = 2_000;
const fetchDuration = 5_000;

const columns: MRT_ColumnDef<StatDetails>[] = statisticsTableColumns;

function StatisticsTable({selectedItemsByChart}: {
    selectedItemsByChart: ReadonlyMap<StatisticDataGroup['id'], ReadonlySet<string>>;
}) {
  //optionally access the underlying virtualizer instance
  const rowVirtualizerInstanceRef = useRef<MRT_RowVirtualizer>(null);
  const [sorting, setSorting] = useState<MRT_SortingState>([]);
  const [data, setData] = useState(initialStatisticsRows);
  const filteredRows = useMemo(() => filterStatisticsRows(data, selectedItemsByChart), [data, selectedItemsByChart]);
  const [isFetching, setIsFetching] = useState(false);
  const fetchTimer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(fetchTimer.current), []);

    function loadMoreRows() {
        if (fetchTimer.current !== undefined || data.length >= totalStatisticsRows) return;

        setIsFetching(true);
        fetchTimer.current = window.setTimeout(() => {
            const nextRows = getNextStatisticsRows(data.length, batchSize);
            setData((currentRows) => [...currentRows, ...nextRows]);
            fetchTimer.current = undefined;
            setIsFetching(false);
        }, fetchDuration);
    }

    function resetRows() {
        window.clearTimeout(fetchTimer.current);
        fetchTimer.current = undefined;
        setData(initialStatisticsRows);
        setIsFetching(false);
    }

    useEffect(() => {
        // Return to the first row when sorting or chart selections change.
        try {
            rowVirtualizerInstanceRef.current?.scrollToIndex?.(0);
        } catch (error) {
            console.error(error);
        }
    }, [sorting, selectedItemsByChart]);

  const table = useMaterialReactTable({
      columns,
      getRowId: (row) => String(row.id),
      data: filteredRows,
      enableBottomToolbar: isFetching,
      renderBottomToolbar: () => (
          <>
              <LinearProgress aria-labelledby="statistics-loading-message" />
              <Typography id="statistics-loading-message" variant="body2" align="center" sx={{ py: 1 }}>
                  טוען עוד נתונים
              </Typography>
          </>
      ),
      enablePagination: false,
      enableGlobalFilterModes: true,
      enableRowVirtualization: true,
      muiTableBodyCellProps: {
          align: 'inherit',
          sx: {textAlign: 'start', justifyContent: 'flex-start'},
      },
      muiTableHeadCellProps: {
          align: 'inherit',
          sx: {textAlign: 'start'},
      },
      onSortingChange: setSorting,
      state: { sorting },
      rowVirtualizerInstanceRef, // optional
      rowVirtualizerOptions: { overscan: 5 }, // optionally customize the row virtualizer
  });

  //  TODO: consider styling the table

  return (
    <Box component="section" aria-label="Statistics table">
        <MaterialReactTable table={table} />
        <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 2 }}>
            <Button onClick={resetRows} sx={{ textTransform: 'none' }}>reset</Button>
            <Button
                onClick={loadMoreRows}
                disabled={isFetching || data.length >= totalStatisticsRows}
                sx={{ textTransform: 'none' }}
            >
                load more
            </Button>
        </Stack>
    </Box>
  )
}

export default StatisticsTable
