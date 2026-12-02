import {useEffect, useMemo, useRef, useState} from 'react';
import Button from '@mui/material/Button';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import {
    MaterialReactTable,
    useMaterialReactTable,
    type MRT_ColumnDef, type MRT_SortingState, type MRT_RowVirtualizer,
} from 'material-react-table';
import './App.css'
import type {RunDetails} from "./types_interfaces/run-details.tsx";
import {getNextRuns, initialRuns, totalRuns} from "./const/runs-table-data.tsx";

const batchSize = 2_000;
const firstFetchDelay = 30_000;
const fetchDuration = 5_000;
const minBatchDelay = 10_000;
const maxBatchDelay = 15_000;

function App() {
  //should be memoized or stable
  const columns = useMemo<MRT_ColumnDef<RunDetails>[]>(
      () => [
        {
          accessorKey: 'runId', // normal accessorKey
          header: 'Run ID',
          size: 100,
        },
        {
          accessorKey: 'versionName',
          header: 'Version Name',
          size: 150,
        },
        {
          accessorKey: 'exerciseName',
          header: 'Exercise Name',
          size: 150,
        },
        {
          accessorKey: 'user.name', // access nested data with dot notation
          header: 'User Name',
          size: 150,
        },
        {
          accessorKey: 'user.email', // access nested data with dot notation
          header: 'User Email',
          size: 150,
        },
      ],
      [],
  );

  //optionally access the underlying virtualizer instance
  const rowVirtualizerInstanceRef = useRef<MRT_RowVirtualizer>(null);
  const [sorting, setSorting] = useState<MRT_SortingState>([]);
  const [data, setData] = useState(initialRuns);
  const [isFetching, setIsFetching] = useState(false);
  const [resetCount, setResetCount] = useState(0);
  const fetchTimer = useRef<number | undefined>(undefined);
  const startPendingFetch = useRef<(() => void) | undefined>(undefined);

    useEffect(() => {
        let loadedCount = initialRuns.length;

        function scheduleFetch(delay: number) {
            startPendingFetch.current = startFetch;
            fetchTimer.current = window.setTimeout(startFetch, delay);
        }

        function startFetch() {
            window.clearTimeout(fetchTimer.current);
            startPendingFetch.current = undefined;
            setIsFetching(true);
            fetchTimer.current = window.setTimeout(() => {
                const nextRuns = getNextRuns(loadedCount, batchSize);
                loadedCount += nextRuns.length;
                setData((currentRuns) => [...currentRuns, ...nextRuns]);
                setIsFetching(false);

                if (loadedCount < totalRuns) {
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

    function resetRuns() {
        window.clearTimeout(fetchTimer.current);
        startPendingFetch.current = undefined;
        setData(initialRuns);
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
      data, // data must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
      enableBottomToolbar: isFetching,
      renderBottomToolbar: () => (
          <>
              <LinearProgress aria-labelledby="runs-loading-message" />
              <Typography id="runs-loading-message" variant="body2" align="center" sx={{ py: 1 }}>
                  טוען עוד נתונים
              </Typography>
          </>
      ),
      enablePagination: false,
      enableGlobalFilterModes: true,
      enableRowVirtualization: true,
      onSortingChange: setSorting,
      state: { sorting },
      rowVirtualizerInstanceRef, // optional
      muiTableContainerProps: { sx: { maxHeight: '300px' } },
      rowVirtualizerOptions: { overscan: 5 }, // optionally customize the row virtualizer
  });

  //  TODO: consider styling the table

  return (
    <>
        <div className="app-container">
            <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                <Button onClick={resetRuns} sx={{ textTransform: 'none' }}>reset</Button>
                <Button
                    onClick={() => startPendingFetch.current?.()}
                    disabled={isFetching || data.length >= totalRuns}
                    sx={{ textTransform: 'none' }}
                >
                    load more
                </Button>
            </Stack>
            <MaterialReactTable table={table} />
        </div>

    </>
  )
}

export default App
