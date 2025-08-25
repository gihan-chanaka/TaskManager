import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../../models/task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private baseUrl = 'https://localhost:7105/api/tasks';

  constructor(private http: HttpClient) {}

  list(search = '', sort = 'createdAt', dir: 'asc'|'desc' = 'desc', status = 'all'): Observable<Task[]> {
    let params = new HttpParams()
      .set('sort', sort)
      .set('dir', dir)
      .set('status', status);
    if (search) params = params.set('search', search);
    return this.http.get<Task[]>(this.baseUrl, { params });
  }

  get(id: number) { return this.http.get<Task>(`${this.baseUrl}/${id}`); }
  create(payload: Partial<Task>) { return this.http.post<Task>(this.baseUrl, payload); }
  update(id: number, payload: Partial<Task>) { return this.http.put(`${this.baseUrl}/${id}`, payload); }
  toggle(id: number) { return this.http.patch(`${this.baseUrl}/${id}/toggle`, {}); }
  delete(id: number) { return this.http.delete(`${this.baseUrl}/${id}`); }
}