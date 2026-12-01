import {useEffect, useMemo, useRef, useState} from 'react';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import {
    MaterialReactTable,
    useMaterialReactTable,
    type MRT_ColumnDef, type MRT_SortingState, type MRT_RowVirtualizer,
} from 'material-react-table';
import './App.css'
import type {RunDetails} from "./types_interfaces/run-details.tsx";
import {data} from "./const/runs-table-data.tsx";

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

  // TODO: Add loader while fetching data
  //  TODO: consider styling the table

  return (
    <>
        <div className="app-container">
            <MaterialReactTable table={table} />
        </div>

    </>
  )
}

export default App
