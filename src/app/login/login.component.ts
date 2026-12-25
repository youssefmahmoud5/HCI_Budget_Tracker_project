import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
@Component({ standalone: false, selector: 'app-login', templateUrl: './login.component.html', styleUrl: './login.component.css' })
export class LoginComponent {
  error = '';
  form;
  constructor(fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = fb.group({ email: ['', [Validators.required, Validators.email]], password: ['', [Validators.required, Validators.minLength(6)]] });
  }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v: any = this.form.value;
    this.auth.login(v.email, v.password).subscribe({ next: () => this.router.navigate(['/dashboard']), error: (e) => (this.error = e.message) });
  }
}
