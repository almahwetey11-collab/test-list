import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
//import { Task } from '../models/models-module';

import { TaskStatus } from '../models/task-status.enum';

Injectable({
  providedIn: 'root',
})
export enum taskStatus {
  Pending = 'Pending',
  InProgress = 'InProgress',
  Done = 'Done'
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  // -----------------------------
  // BehaviorSubject لتخزين المهام
  // -----------------------------
  private tasksSubject = new BehaviorSubject<Task[]>([]);

  // observable لتستمع له المكونات
  tasks$ = this.tasksSubject.asObservable();

  constructor() {}

  // إرجاع نسخة من المهام الحالية
  private get tasks(): Task[] {
    return this.tasksSubject.getValue();
  }

  // تحديث بيانات المهام داخل BehaviorSubject
  private updateTasks(newTasks: Task[]) {
    this.tasksSubject.next(newTasks);
  }

  // -----------------------------
  // 1️⃣ إضافة مهمة جديدة
  // -----------------------------
  addTask(title: string, description?: string) {
    const newTask: Task = {
      id: Date.now(),
      title,
      description,
      status: TaskStatus.Pending
    };

    this.updateTasks([...this.tasks, newTask]);
  }

  // -----------------------------
  // 2️⃣ تغيير حالة مهمة
  // -----------------------------
  updateStatus(id: number, status: TaskStatus) {
    const updated = this.tasks.map(task =>
      task.id === id ? { ...task, status } : task
    );

    this.updateTasks(updated);
  }

  // -----------------------------
  // 3️⃣ حذف مهمة
  // -----------------------------
  removeTask(id: number) {
    this.updateTasks(this.tasks.filter(task => task.id !== id));
  }

  // -----------------------------
  // 4️⃣ الحصول على مهمة واحدة
  // -----------------------------
  getTask(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }
}
