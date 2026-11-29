import type {RunDetails} from "../types_interfaces/run-details.tsx";

export const data: RunDetails[] = [
    {
        runId: 0,
        startTime: new Date(),
        endTime: new Date(),
        versionName: 'First Version',
        netId: 1,
        exerciseName: 'First Exercise',
        user: {
            // nested data is ok, see accessorKeys in ColumnDef below
            name: 'Shani',
            email: 'shani@mymail.com',
        }
    },
    {
        runId: 1,
        startTime: new Date(),
        endTime: new Date(),
        versionName: 'First Version',
        netId: 1,
        exerciseName: 'Second Exercise',
        user: {
            name: 'Shani1',
            email: 'shani1@mymail.com',
        }
    },
    {
        runId: 2,
        startTime: new Date(),
        endTime: new Date(),
        versionName: 'First Version',
        netId: 2,
        exerciseName: 'Third Exercise',
        user: {
            name: 'Shani2',
            email: 'shani2@mymail.com',
        }
    },
];