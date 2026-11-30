import type {RunDetails} from "../types_interfaces/run-details.tsx";

const sampleRuns = [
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
] satisfies RunDetails[];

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
const totalRuns = 200_000;
const maxVersion = 300;
const highestRepeatableVersion = 290;
const generatedRunCount = totalRuns - sampleRuns.length;
const generatedVersions = Array.from({length: generatedRunCount}, (_, index) => {
    const version = sampleRuns.length + index + 1;
    return version <= maxVersion ? version : Math.floor(Math.random() * highestRepeatableVersion) + 1;
});

for (let index = generatedVersions.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [generatedVersions[index], generatedVersions[swapIndex]] = [generatedVersions[swapIndex], generatedVersions[index]];
}

const firstGeneratedRunId = Math.max(...sampleRuns.map(({runId}) => runId)) + 1;
const lastSampleEndTime = sampleRuns[sampleRuns.length - 1].endTime.getTime();
const minuteInMs = 60_000;

export const data: RunDetails[] = [
    ...sampleRuns,
    ...generatedVersions.map((version, index) => {
        const sample = sampleRuns[index % sampleRuns.length];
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
    }),
];
