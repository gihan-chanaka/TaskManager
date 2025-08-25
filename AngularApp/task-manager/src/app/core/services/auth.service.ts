import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';

export interface RegisterResponse {
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:7105/api';

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string): Observable<any> {
    const headers = new HttpHeaders({ Authorization: 'Basic ' + btoa(`${username}:${password}`) });
    return this.http.post(`${this.apiUrl}/users/login`, {}, { headers }).pipe(
      tap(() => this.setSession(username, password))
    );
  }

  register(username: string, password: string): Observable<RegisterResponse> {
    const body = { username, password };
    return this.http.post<RegisterResponse>(`${this.apiUrl}/users/register`, body);
  }

  setSession(username: string, password: string) {
    localStorage.setItem('username', username);
    localStorage.setItem('token', btoa(`${username}:${password}`));
  }

  logout() {
    localStorage.removeItem('username');
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  currentUser(): string | null {
    return localStorage.getItem('username');
  }

  getAuthHeader(): string | null {
    return localStorage.getItem('token');
  }
}
