import { Component } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { combineLatest, map, startWith } from 'rxjs';
import { DataService } from '../data.service';
import { CATEGORIES, sum } from '../config';
@Component({ standalone: false, selector: 'app-dashboard', templateUrl: './dashboard.component.html', styleUrl: './dashboard.component.css' })
export class DashboardComponent {
  vm$;
  constructor(data: DataService) {
    this.vm$ = combineLatest([data.list$('incomes'), data.list$('expenses'), data.list$('goals')]).pipe(map(([i, e, g]) => {
      const income = sum(i), spent = sum(e), cats: { [k: string]: number } = {};
      e.forEach((x) => (cats[x.category] = (cats[x.category] || 0) + Number(x.amount)));
      return { income, spent, balance: income - spent, cats: Object.entries(cats), goals: g };
    }));
  }
  pct(v: number, total: number) { return total ? Math.round((v / total) * 100) : 0; }
}
