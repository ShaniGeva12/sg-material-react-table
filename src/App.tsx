import { useMemo } from 'react';
import {
  MaterialReactTable,
  useMaterialReactTable,
  type MRT_ColumnDef,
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

  const table = useMaterialReactTable({
      columns,
      data, //data must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
      enableBottomToolbar: false,
      enablePagination: false,
  });

  return (
    <>
      <MaterialReactTable table={table} />
    </>
  )
}

export default App
