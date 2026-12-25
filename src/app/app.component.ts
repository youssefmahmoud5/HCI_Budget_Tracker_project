import { Component } from '@angular/core';
import { AuthService } from './auth.service';
@Component({ standalone: false, selector: 'app-root', templateUrl: './app.component.html', styleUrl: './app.component.css' })
export class AppComponent { constructor(public auth: AuthService) {} }
