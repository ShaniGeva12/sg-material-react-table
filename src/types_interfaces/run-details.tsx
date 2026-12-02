export type RunDetails = {
    runId: number;
    startTime: Date;
    endTime: Date;
    versionName: string;
    netId: number;
    exerciseName: string;
    user?: User;
};

export type User = {
  name: string;
  email: string;
};