import { Component } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { combineLatest, map, startWith } from 'rxjs';
import { DataService } from '../data.service';
import { CATEGORIES, sum } from '../config';
@Component({ standalone: false, selector: 'app-reports', templateUrl: './reports.component.html', styleUrl: './reports.component.css' })
export class ReportsComponent {
  month = new FormControl(new Date().toISOString().slice(0, 7)); vm$;
  constructor(data: DataService) {
    this.vm$ = combineLatest([this.month.valueChanges.pipe(startWith(this.month.value)), data.list$('incomes'), data.list$('expenses'), data.list$('budgets')]).pipe(map(([m, i, e, b]) => {
      const mo = m || '', inc = sum(i.filter((x) => String(x.date).startsWith(mo))), exp = e.filter((x) => String(x.date).startsWith(mo));
      return { inc, spent: sum(exp), budgets: b.filter((x) => x.month === mo).map((x) => ({ ...x, spent: sum(exp.filter((y) => y.category === x.category)) })) };
    }));
  }
}
