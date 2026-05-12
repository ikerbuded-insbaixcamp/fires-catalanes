import { Component, Input } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-regions-list',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="p-3">
      <h6 class="text-uppercase fw-800 text-muted small mb-4 px-3">Comarques</h6>
      <nav class="nav flex-column gap-1">
        @for (region of regions; track region) {
          <a [routerLink]="['/region', region]" 
            routerLinkActive="active-region shadow-sm text-primary fw-bold"
            class="nav-link nav-link-custom px-3 py-2 d-flex align-items-center gap-3">
            <i class="fa-solid fa-circle-dot fs-xs"></i>
            <span>{{ region }}</span>
          </a>
        }
      </nav>
    </div>
  `
})
export class RegionsListComponent {
  @Input() regions: string[] = [];
}