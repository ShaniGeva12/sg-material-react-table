import {useEffect, useRef, useState} from 'react';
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
import {getNextStatisticsRows, initialStatisticsRows, statisticsTableColumns, totalStatisticsRows} from "../../const/statistics-table-data.tsx";
import type {StatDetails} from "../../types_interfaces/statiatics-table-details.tsx";

const batchSize = 2_000;
const firstFetchDelay = 30_000;
const fetchDuration = 5_000;
const minBatchDelay = 10_000;
const maxBatchDelay = 15_000;

const columns: MRT_ColumnDef<StatDetails>[] = statisticsTableColumns;

function StatisticsTable() {
  //optionally access the underlying virtualizer instance
  const rowVirtualizerInstanceRef = useRef<MRT_RowVirtualizer>(null);
  const [sorting, setSorting] = useState<MRT_SortingState>([]);
  const [data, setData] = useState(initialStatisticsRows);
  const [isFetching, setIsFetching] = useState(false);
  const [resetCount, setResetCount] = useState(0);
  const fetchTimer = useRef<number | undefined>(undefined);
  const startPendingFetch = useRef<(() => void) | undefined>(undefined);

    useEffect(() => {
        let loadedCount = initialStatisticsRows.length;

        function scheduleFetch(delay: number) {
            startPendingFetch.current = startFetch;
            fetchTimer.current = window.setTimeout(startFetch, delay);
        }

        function startFetch() {
            window.clearTimeout(fetchTimer.current);
            startPendingFetch.current = undefined;
            setIsFetching(true);
            fetchTimer.current = window.setTimeout(() => {
                const nextRows = getNextStatisticsRows(loadedCount, batchSize);
                loadedCount += nextRows.length;
                setData((currentRows) => [...currentRows, ...nextRows]);
                setIsFetching(false);

                if (loadedCount < totalStatisticsRows) {
                    const delay = minBatchDelay + Math.random() * (maxBatchDelay - minBatchDelay);
                    scheduleFetch(delay);
                }
            }, fetchDuration);
        }

        scheduleFetch(firstFetchDelay);
        return () => {
            window.clearTimeout(fetchTimer.current);
            startPendingFetch.current = undefined;
        };
    }, [resetCount]);

    function resetRows() {
        window.clearTimeout(fetchTimer.current);
        startPendingFetch.current = undefined;
        setData(initialStatisticsRows);
        setIsFetching(false);
        setResetCount((count) => count + 1);
    }

    useEffect(() => {
        //scroll to the top of the table when the sorting changes
        try {
            rowVirtualizerInstanceRef.current?.scrollToIndex?.(0);
        } catch (error) {
            console.error(error);
        }
    }, [sorting]);

  const table = useMaterialReactTable({
      columns,
      getRowId: (row) => String(row.id),
      data, // data must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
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
        <Stack direction="row" spacing={1} useFlexGap sx={{ mb: 2 }}>
            <Button onClick={resetRows} sx={{ textTransform: 'none' }}>reset</Button>
            <Button
                onClick={() => startPendingFetch.current?.()}
                disabled={isFetching || data.length >= totalStatisticsRows}
                sx={{ textTransform: 'none' }}
            >
                load more
            </Button>
        </Stack>
        <MaterialReactTable table={table} />
    </Box>
  )
}

export default StatisticsTable
