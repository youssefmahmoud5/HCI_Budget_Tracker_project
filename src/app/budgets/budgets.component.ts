import { Component } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { combineLatest, map, startWith } from 'rxjs';
import { DataService } from '../data.service';
import { CATEGORIES, sum } from '../config';
@Component({ standalone: false, selector: 'app-budgets', templateUrl: './budgets.component.html', styleUrl: './budgets.component.css' })
export class BudgetsComponent {
  categories = CATEGORIES; rows$; form;
  constructor(fb: FormBuilder, private data: DataService) {
    this.form = fb.group({ month: ['', Validators.required], category: ['Food', Validators.required], limit: [null as number | null, [Validators.required, Validators.min(1)]] });
    this.rows$ = combineLatest([data.list$('budgets'), data.list$('expenses')]).pipe(map(([b, e]) =>
      b.map((x) => {
        const spent = sum(e.filter((y) => y.category === x.category && String(y.date).startsWith(x.month)));
        return { ...x, spent, percent: Math.round((spent / x.limit) * 100) };
      })));
  }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.data.add('budgets', this.form.value); this.form.reset({ category: 'Food' });
  }
  remove(id: string) { this.data.remove('budgets', id); }
}
