import { Injectable, signal } from "@angular/core";
import { Task } from "./task.model";

@Injectable({
  providedIn: 'root'
})

export class TasksService {
 private tasks = signal<Task[]>([])

 allTasks = this.tasks.asReadonly();

  addTask(taskDate: { title: string; description: string; }) {
    const newTask: Task = {
      ...taskDate,
      id: Math.random().toString(),
      status: 'OPEN'
    }
    this.tasks.update((oldTasks) => [...oldTasks, newTask])
  }
}