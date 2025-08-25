import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../models/task';

import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDividerModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  allTasks: Task[] = [];
  loading = false;
  msg: string | null = null;

  search = '';
  status = 'all';
  sort = 'createdAt';
  dir: 'asc' | 'desc' = 'desc';

  @Output() edit = new EventEmitter<Task>(); // emit task for editing

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  fetchTasks(): void {
    this.loading = true;
    this.taskService.list().subscribe({
      next: (res) => {
        this.allTasks = res;
        this.applyFilters();
        this.loading = false;
        this.msg = null;
      },
      error: (e) => {
        this.msg = e?.error?.message ?? 'Failed to load tasks';
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    let filtered = [...this.allTasks];
    if (this.search) {
      const s = this.search.toLowerCase();
      filtered = filtered.filter(
        t =>
          t.title.toLowerCase().includes(s) ||
          (t.description?.toLowerCase().includes(s) ?? false)
      );
    }
    if (this.status === 'open') filtered = filtered.filter(t => !t.isCompleted);
    if (this.status === 'done') filtered = filtered.filter(t => t.isCompleted);

    filtered.sort((a, b) => {
      let valA: any = a[this.sort as keyof Task];
      let valB: any = b[this.sort as keyof Task];
      if (this.sort === 'createdAt') {
        valA = new Date(valA).getTime();
        valB = new Date(valB).getTime();
      } else {
        valA = valA?.toString().toLowerCase() ?? '';
        valB = valB?.toString().toLowerCase() ?? '';
      }
      if (valA < valB) return this.dir === 'asc' ? -1 : 1;
      if (valA > valB) return this.dir === 'asc' ? 1 : -1;
      return 0;
    });

    this.tasks = filtered;
  }

  refresh(): void {
    this.fetchTasks();
  }

  toggle(task: Task): void {
    this.taskService.toggle(task.id).subscribe({
      next: () => this.fetchTasks(),
      error: (e) => (this.msg = e?.error?.message ?? 'Action failed')
    });
  }

  remove(id: number): void {
    this.taskService.delete(id).subscribe({
      next: () => this.fetchTasks(),
      error: (e) => (this.msg = e?.error?.message ?? 'Delete failed')
    });
  }

  onEdit(task: Task): void {
    this.edit.emit(task);
  }
}