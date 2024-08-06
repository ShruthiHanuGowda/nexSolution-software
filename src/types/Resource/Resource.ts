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
  reason: 'other ' | 'closed'|string;
  resource: string;
  type: 'dayOnly' | 'repeating';
  times: ITime[];
  date: string;
}
