export enum ProjectStatus {
  NotStarted = 'Not Started',
  InProgress = 'In Progress',
  Done = 'Done'
}

export interface Project {
  id: string;
  name: string;
  owner: string;
  status: ProjectStatus;
  createdAt: number;
}

export interface ProjectStats {
  total: number;
  notStarted: number;
  inProgress: number;
  done: number;
}