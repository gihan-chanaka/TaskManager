import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, RegisterResponse } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,      
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  msg = '';

  constructor(private authService: AuthService, private router: Router) {}

  submit(action: 'login' | 'register') {
    console.log('Form submitted', this.username, this.password, action);

    if (!this.username || !this.password) {
      this.msg = 'Please fill in both username and password.';
      return;
    }

    if (action === 'register') {
      this.authService.register(this.username, this.password).subscribe({
        next: (res: RegisterResponse) => {
          this.msg = res.message || 'Registration successful! You can now log in.';
          this.username = '';
          this.password = '';
        },
        error: (err) => {
          this.msg = err.error?.message || 'Registration failed';
        }
      });
    } else {
      this.authService.login(this.username, this.password).subscribe({
        next: () => {
          this.router.navigate(['/tasks']);
        },
        error: (err) => {
          this.msg = err.error?.message || 'Invalid credentials';
        }
      });
    }
  }

  loginClick() {
    this.submit('login');
  }

  registerClick() {
    this.submit('register');
  }
}
