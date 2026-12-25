import { Component } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { combineLatest, map, startWith } from 'rxjs';
import { DataService } from '../data.service';
import { CATEGORIES, sum } from '../config';
@Component({ standalone: false, selector: 'app-income', templateUrl: './income.component.html', styleUrl: './income.component.css' })
export class IncomeComponent {
  editId: string | null = null; incomes$; form;
  constructor(fb: FormBuilder, private data: DataService) {
    this.incomes$ = data.list$('incomes');
    this.form = fb.group({ source: ['', Validators.required], amount: [null as number | null, [Validators.required, Validators.min(0.01)]], date: ['', Validators.required] });
  }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.editId ? this.data.update('incomes', this.editId, this.form.value) : this.data.add('incomes', this.form.value);
    this.reset();
  }
  edit(i: any) { this.editId = i.id; this.form.patchValue(i); }
  remove(id: string) { this.data.remove('incomes', id); }
  reset() { this.editId = null; this.form.reset(); }
}
