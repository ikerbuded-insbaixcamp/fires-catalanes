import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header-box">
      <h1>Header component - Fires de Catalunya</h1>
    </header>
  `,
  styles: [`
    .header-box { border: 2px solid #00bcd4; padding: 10px; margin-bottom: 10px; }
  `]
})
export class HeaderComponent {}