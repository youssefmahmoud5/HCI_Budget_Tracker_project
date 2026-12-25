import { Component } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { combineLatest, map, startWith } from 'rxjs';
import { DataService } from '../data.service';
import { CATEGORIES, sum } from '../config';
@Component({ standalone: false, selector: 'app-expenses', templateUrl: './expenses.component.html', styleUrl: './expenses.component.css' })
export class ExpensesComponent {
  categories = CATEGORIES; filter = ''; editId: string | null = null; expenses$; form;
  constructor(fb: FormBuilder, private data: DataService) {
    this.expenses$ = data.list$('expenses');
    this.form = fb.group({ title: ['', Validators.required], amount: [null as number | null, [Validators.required, Validators.min(0.01)]], category: ['Food', Validators.required], date: ['', Validators.required], isRecurring: [false] });
  }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.editId ? this.data.update('expenses', this.editId, this.form.value) : this.data.add('expenses', this.form.value);
    this.reset();
  }
  edit(e: any) { this.editId = e.id; this.form.patchValue(e); }
  remove(id: string) { this.data.remove('expenses', id); }
  reset() { this.editId = null; this.form.reset({ category: 'Food', isRecurring: false }); }
}
