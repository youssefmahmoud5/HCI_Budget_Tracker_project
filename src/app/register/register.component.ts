import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
const match = (g: AbstractControl) => (g.get('password')?.value === g.get('confirm')?.value ? null : { mismatch: true });
@Component({ standalone: false, selector: 'app-register', templateUrl: './register.component.html', styleUrl: './register.component.css' })
export class RegisterComponent {
  error = '';
  form;
  constructor(fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = fb.group({ email: ['', [Validators.required, Validators.email]], password: ['', [Validators.required, Validators.minLength(6)]], confirm: [''] }, { validators: match });
  }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v: any = this.form.value;
    this.auth.register(v.email, v.password).subscribe({ next: () => this.router.navigate(['/login']), error: (e) => (this.error = e.message) });
  }
}
