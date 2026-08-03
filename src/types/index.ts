export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface Todo {
  id: string;
  task: string;
  done: boolean;
  createdAt: string;
}
