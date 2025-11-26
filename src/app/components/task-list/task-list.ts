
import { Component } from '@angular/core';

import { TaskStatus } from '../../models/task-status.enum';
import { Task } from '../../models/models-module';
import { Observable, map } from 'rxjs';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskListComponent {

  filterStatus: TaskStatus | 'All' = 'All';
  TaskStatus = TaskStatus;

  constructor(public taskService: TaskService) {}

  get tasks$() {
    return this.taskService.tasks$;
  }

  get filteredTasks$() {
    return this.tasks$.pipe(
      map(tasks => {
        if (this.filterStatus === 'All') return tasks;
        return tasks.filter(t => t.status === this.filterStatus);
      })
    );
  }

  addTask(titleInput: HTMLInputElement, descInput: HTMLInputElement) {
    if (!titleInput.value.trim()) return;
    this.taskService.addTask(titleInput.value, descInput.value);
    titleInput.value = '';
    descInput.value = '';
  }

  removeTask(id: number) {
    this.taskService.removeTask(id);
  }

  changeStatus(id: number, status: TaskStatus) {
    this.taskService.updateStatus(id, status);
  }
}
