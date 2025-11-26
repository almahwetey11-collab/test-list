import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskStatus } from './task-status.enum';



NgModule({
  declarations: [],
  imports: [
    CommonModule
  ]

})
export interface Task {
id: number;
title: string;
description: string;
status: TaskStatus;
}
export class ModelsModule { }


