import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../models/task';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatCheckboxModule
  ],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  private _task: Task | null = null;

  @Input()
  set task(value: Task | null) {
    this._task = value;
    if (value) {
      this.form.setValue({
        id: value.id ?? 0,
        title: value.title ?? '',
        description: value.description ?? '',
        isCompleted: value.isCompleted ?? false
      });
    } else {
      this.reset();
    }
  }
  get task(): Task | null {
    return this._task;
  }

  @Output() saved = new EventEmitter<string>();

  form = this.fb.group({
    id: [0],
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: [''],
    isCompleted: [false]
  });

  constructor(private fb: FormBuilder, private taskService: TaskService) {}

  reset() {
    this.form.reset({ id: 0, title: '', description: '', isCompleted: false });
    this._task = null;
  }

  save() {
    if (!this.form.valid) {
      this.saved.emit('Please fill all required fields');
      return;
    }

    const payload = {
      title: this.form.value.title ?? '',
      description: this.form.value.description ?? '',
      isCompleted: this.form.value.isCompleted ?? false
    };

    if (this.form.value.id && this.form.value.id > 0) {
      // Update
      this.taskService.update(this.form.value.id, payload).subscribe({
        next: () => {
          this.reset();
          this.saved.emit('Task updated successfully');
        },
        error: (e) => this.saved.emit(e?.error?.message ?? 'Update failed')
      });
    } else {
      // Create
      this.taskService.create(payload).subscribe({
        next: () => {
          this.reset();
          this.saved.emit('Task created successfully');
        },
        error: (e) => this.saved.emit(e?.error?.message ?? 'Create failed')
      });
    }
  }
}