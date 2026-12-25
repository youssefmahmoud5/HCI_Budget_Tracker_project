import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, map, switchMap, throwError } from 'rxjs';
import { DB_URL } from './config';

@Injectable({ providedIn: 'root' })
export class AuthService {
  user = new BehaviorSubject<{ id: string; email: string } | null>(JSON.parse(localStorage.getItem('user') || 'null'));
  constructor(private http: HttpClient, private router: Router) {}
  get uid() { return this.user.value?.id; }

  private users() {
    return this.http.get<any>(`${DB_URL}/users.json`).pipe(
      map((r) => Object.entries(r || {}).map(([id, u]: any) => ({ ...u, id })))
    );
  }
  register(email: string, password: string) {
    return this.users().pipe(
      switchMap((us) => us.some((u) => u.email === email)
        ? throwError(() => new Error('This email already exists'))
        : this.http.post(`${DB_URL}/users.json`, { email, password }))
    );
  }
  login(email: string, password: string) {
    return this.users().pipe(map((us) => {
      const u = us.find((x) => x.email === email && x.password === password);
      if (!u) throw new Error('Wrong email or password');
      const user = { id: u.id, email };
      localStorage.setItem('user', JSON.stringify(user));
      this.user.next(user);
    }));
  }
  logout() {
    localStorage.removeItem('user');
    this.user.next(null);
    this.router.navigate(['/login']);
  }
}
