import type {StatDetails} from "../types_interfaces/statiatics-table-details.tsx";

const sampleStatisticsTableData = [
    {
        runId: 0,
        startTime: new Date(),
        endTime: new Date(),
        versionName: '1-version',
        netId: 1,
        exerciseName: 'First Exercise',
        user: {
            // nested data is ok, see accessorKeys in ColumnDef
            name: 'Shani',
            email: 'shani@mymail.com',
        }
    },
    {
        runId: 1,
        startTime: new Date(),
        endTime: new Date(),
        versionName: '2-version',
        netId: 1,
        exerciseName: 'Second Exercise',
        user: {
            name: 'Mikky',
            email: 'Mikky@mymail.com',
        }
    },
    {
        runId: 2,
        startTime: new Date(),
        endTime: new Date(),
        versionName: '3-version',
        netId: 2,
        exerciseName: 'Third Exercise',
        user: {
            name: 'Ronni',
            email: 'ronni@mymail.com',
        }
    },
] satisfies StatDetails[];

const firstNames = [
    'Noa', 'Eitan', 'Yael', 'Daniel', 'Tamar', 'Itay', 'Maya', 'Omer', 'Dana', 'Amit',
    'Michal', 'Lior', 'Adi', 'Ariel', 'Noga', 'Yonatan', 'Avital', 'Idan', 'Shira', 'Yuval',
    'Emily', 'James', 'Olivia', 'Benjamin', 'Emma', 'William', 'Amelia', 'Henry', 'Sophia', 'Lucas',
    'Charlotte', 'Ethan', 'Abigail', 'Jack', 'Grace', 'Samuel', 'Natalie', 'Noah', 'Hannah', 'Michael',
];

const lastNames = [
    'Cohen', 'Levi', 'Mizrahi', 'Peretz', 'Biton', 'Friedman', 'Shapiro', 'Katz',
    'Dayan', 'Asulin', 'Ohayon', 'Golan', 'Barak', 'Smith', 'Johnson', 'Williams', 'Brown',
    'Jones', 'Garcia', 'Miller', 'Davis', 'Wilson', 'Anderson', 'Taylor', 'Thomas',
];

const middleInitialLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nameCombinationCount = firstNames.length * lastNames.length;
const initialRunCount = 1_000;
export const totalRuns = 200_000;
const maxVersion = 300;
const highestRepeatableVersion = 290;
const initialGeneratedVersions = Array.from({length: initialRunCount - sampleStatisticsTableData.length}, (_, index) => {
    const version = sampleStatisticsTableData.length + index + 1;
    return version <= maxVersion ? version : Math.floor(Math.random() * highestRepeatableVersion) + 1;
});

for (let index = initialGeneratedVersions.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [initialGeneratedVersions[index], initialGeneratedVersions[swapIndex]] = [
        initialGeneratedVersions[swapIndex], initialGeneratedVersions[index],
    ];
}

const firstGeneratedRunId = Math.max(...sampleStatisticsTableData.map(({runId}) => runId)) + 1;
const lastSampleEndTime = sampleStatisticsTableData[sampleStatisticsTableData.length - 1].endTime.getTime();
const minuteInMs = 60_000;

function generateStatistics(startIndex: number, count: number): StatDetails[] {
    return Array.from({length: count}, (_, offset) => {
        const index = startIndex + offset;
        const version = initialGeneratedVersions[index] ?? Math.floor(Math.random() * highestRepeatableVersion) + 1;
        const sample = sampleStatisticsTableData[index % sampleStatisticsTableData.length];
        const endTime = lastSampleEndTime - (index + 1) * minuteInMs;
        const firstName = firstNames[index % firstNames.length];
        const lastName = lastNames[Math.floor(index / firstNames.length) % lastNames.length];
        const middleInitialIndex = Math.floor(index / nameCombinationCount) - 1;
        const middleInitials = middleInitialIndex < 0 ? [] : [
            middleInitialLetters[Math.floor(middleInitialIndex / middleInitialLetters.length)],
            middleInitialLetters[middleInitialIndex % middleInitialLetters.length],
        ];
        const nameParts = [firstName, ...middleInitials, lastName];

        return {
            ...sample,
            runId: firstGeneratedRunId + index,
            startTime: new Date(endTime - (index % 5 + 1) * minuteInMs),
            endTime: new Date(endTime),
            versionName: `${version}-version`,
            user: {
                name: nameParts.join(' '),
                email: `${nameParts.join('.').toLowerCase()}@example.com`,
            },
        };
    });
}

export const initialRuns: StatDetails[] = [
    ...sampleStatisticsTableData,
    ...generateStatistics(0, initialRunCount - sampleStatisticsTableData.length),
];

export function getNextRuns(loadedCount: number, batchSize: number): StatDetails[] {
    return generateStatistics(loadedCount - sampleStatisticsTableData.length, Math.min(batchSize, totalRuns - loadedCount));
}
