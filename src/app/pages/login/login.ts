import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  loginForm: FormGroup;
  errorMsg = '';

  constructor(private fb: FormBuilder, private router: Router) {

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

  }

  login() {
    const { email, password } = this.loginForm.value;

    if (email === 'admin@miapp.com' && password === '123456') {
      localStorage.setItem('user', email);
      this.errorMsg = '';
      this.router.navigate(['/inicio']);
    } else {
      this.errorMsg = 'Credenciales incorrectas';
    }
  }
}