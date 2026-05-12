import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg bg-white border-bottom fixed-top shadow-sm py-2 py-md-3">
      <div class="container-fluid px-2 px-md-4">
        <a class="navbar-brand d-flex align-items-center gap-1 gap-md-2" routerLink="/">
          <div class="bg-primary rounded-circle p-1 p-md-2 d-flex align-items-center justify-content-center" 
               style="width: 36px; height: 36px; min-width: 36px;">
            <i class="fa-solid fa-map-location-dot text-white" style="font-size: 0.9rem;"></i>
          </div>
          <span class="fw-800 text-primary fs-5 fs-md-4 mb-0" style="letter-spacing: -0.5px;">
            Fires<span class="d-none d-sm-inline">Catalunya</span><span class="d-inline d-sm-none">Cat</span>
          </span>
        </a>

        <div class="ms-auto d-flex gap-1 gap-md-2">
          <a routerLink="/all" 
             routerLinkActive="btn-primary text-white" 
             class="btn btn-outline-primary border-0 fw-600 px-2 px-md-3 rounded-pill d-flex align-items-center">
            <i class="fa-solid fa-layer-group me-md-2"></i>
            <span class="d-none d-sm-inline">Selector</span>
          </a>
          
          <a routerLink="/favorites" 
             routerLinkActive="btn-primary text-white" 
             class="btn btn-outline-primary border-0 fw-600 px-2 px-md-3 rounded-pill d-flex align-items-center">
            <i class="fa-solid fa-heart me-md-2"></i>
            <span class="d-none d-sm-inline">Favorits</span>
          </a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .btn:focus { box-shadow: none; }
    .btn { transition: all 0.2s ease-in-out; }
    .btn-primary i { color: white !important; }
  `]
})
export class HeaderComponent {}