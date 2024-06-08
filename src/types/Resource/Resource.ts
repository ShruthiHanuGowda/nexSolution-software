export interface IResource {
  name: string;
  group: string;
  branches: string[];
}

export interface ITime {
  startAt: string;
  endAt: string;
}

export interface IResourceWorkingHours {
  isNotSchedule: boolean;
  reason: string;
  resource: string;
  type: string;
  times: ITime[];
  date: string;
}
