import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map } from 'rxjs';
import { AuthService } from './auth.service';
import { DB_URL } from './config';

// One service for all collections: expenses, incomes, budgets, goals
@Injectable({ providedIn: 'root' })
export class DataService {
  private lists: { [c: string]: BehaviorSubject<any[]> } = {};
  constructor(private http: HttpClient, private auth: AuthService) {}

  private url(c: string, id?: string) {
    return `${DB_URL}/data/${this.auth.uid}/${c}${id ? '/' + id : ''}.json`;
  }
  list$(c: string) {
    if (!this.lists[c]) this.lists[c] = new BehaviorSubject<any[]>([]);
    this.load(c);
    return this.lists[c];
  }
  load(c: string) {
    this.http.get<any>(this.url(c)).pipe(
      map((r) => Object.entries(r || {}).map(([id, v]: any) => ({ ...v, id })))
    ).subscribe((l) => this.lists[c].next(l));
  }
  add(c: string, item: any) { this.http.post(this.url(c), item).subscribe(() => this.load(c)); }
  update(c: string, id: string, item: any) { this.http.put(this.url(c, id), item).subscribe(() => this.load(c)); }
  remove(c: string, id: string) { this.http.delete(this.url(c, id)).subscribe(() => this.load(c)); }
}
