export type StatDetails = {
    runId: number;
    startTime: Date;
    endTime: Date;
    versionName: string;
    netId: number;
    exerciseName: string;
    user?: statUser;
};

export type statUser = {
  name: string;
  email: string;
};