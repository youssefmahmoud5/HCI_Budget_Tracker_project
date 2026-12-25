import { Component } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { combineLatest, map, startWith } from 'rxjs';
import { DataService } from '../data.service';
import { CATEGORIES, sum } from '../config';
import { AbstractControl } from '@angular/forms';
const future = (c: AbstractControl) => (!c.value || new Date(c.value) > new Date() ? null : { past: true });
@Component({ standalone: false, selector: 'app-goals', templateUrl: './goals.component.html', styleUrl: './goals.component.css' })
export class GoalsComponent {
  goals$; form;
  constructor(fb: FormBuilder, private data: DataService) {
    this.goals$ = data.list$('goals');
    this.form = fb.group({ name: ['', Validators.required], targetAmount: [null as number | null, [Validators.required, Validators.min(1)]], deadline: ['', [Validators.required, future]] });
  }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.data.add('goals', { ...this.form.value, savedAmount: 0 }); this.form.reset();
  }
  addSavings(g: any, amount: number) {
    if (!amount || amount <= 0) return;
    const { id, ...rest } = g;
    this.data.update('goals', id, { ...rest, savedAmount: g.savedAmount + amount });
  }
  percent(g: any) { return Math.min(100, Math.round((g.savedAmount / g.targetAmount) * 100)); }
  remove(id: string) { this.data.remove('goals', id); }
}
