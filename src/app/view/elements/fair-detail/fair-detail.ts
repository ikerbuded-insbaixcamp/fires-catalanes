import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FAIRS, Fair } from '../../../model/fairs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fair-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="p-4 animate-fade-in" *ngIf="fair">
      <button (click)="volver()" class="btn btn-link text-primary p-0 mb-4 fw-600 text-decoration-none">
        <i class="fa-solid fa-arrow-left me-2"></i> Tornar al llistat
      </button>

      <div class="row g-4">
        <div class="col-lg-8">
          <div class="bg-white rounded-4 shadow-sm p-4 mb-4 border-0">
            <div class="d-flex justify-content-between align-items-start mb-3">
              <span class="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill fw-bold">
                {{ fair.sectorName }}
              </span>
              <span class="text-muted small">ID: {{ fair.activityId }}</span>
            </div>
            
            <h1 class="display-5 fw-800 text-primary mb-4">{{ fair.activityName }}</h1>
            
            <div class="row g-4 mb-4">
              <div class="col-md-6">
                <div class="d-flex align-items-center gap-3 p-3 rounded-4 bg-light">
                  <i class="fa-solid fa-calendar-day fs-3 text-primary opacity-50"></i>
                  <div>
                    <div class="small text-muted text-uppercase fw-bold" style="font-size: 0.65rem;">Data de celebració</div>
                    <div class="fw-bold text-primary">{{ fair.date }}</div>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="d-flex align-items-center gap-3 p-3 rounded-4 bg-light">
                  <i class="fa-solid fa-clock-rotate-left fs-3 text-primary opacity-50"></i>
                  <div>
                    <div class="small text-muted text-uppercase fw-bold" style="font-size: 0.65rem;">Periodicitat</div>
                    <div class="fw-bold text-primary">{{ fair.periodicityName }}</div>
                  </div>
                </div>
              </div>
            </div>

            <h5 class="fw-bold text-primary mb-3">Descripció i Productes</h5>
            <p class="text-secondary leading-relaxed border-start border-4 ps-3">
              {{ fair.products || 'No hi ha una descripció detallada disponible per a aquesta fira.' }}
            </p>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="bg-primary text-white rounded-4 shadow-sm p-4 mb-4">
            <h5 class="fw-bold mb-4">Dades de Contacte</h5>
            
            <div class="d-flex flex-column gap-3">
              <div class="d-flex align-items-start gap-3">
                <i class="fa-solid fa-building mt-1 opacity-50"></i>
                <div>
                  <div class="small fw-bold opacity-75">Organitzador</div>
                  <div>{{ fair.organizerName }}</div>
                  <div class="small opacity-50">{{ fair.organizerAddress }}</div>
                </div>
              </div>

              <div class="d-flex align-items-center gap-3" *ngIf="fair.organizerPhone">
                <i class="fa-solid fa-phone opacity-50"></i>
                <div>
                  <div class="small fw-bold opacity-75">Telèfon</div>
                  <a [href]="'tel:' + fair.organizerPhone" class="text-white text-decoration-none">{{ fair.organizerPhone }}</a>
                </div>
              </div>

              <div class="d-flex align-items-center gap-3" *ngIf="fair.email">
                <i class="fa-solid fa-envelope opacity-50"></i>
                <div>
                  <div class="small fw-bold opacity-75">Email</div>
                  <a [href]="'mailto:' + fair.email" class="text-white text-decoration-none">{{ fair.email }}</a>
                </div>
              </div>

              <div class="mt-3" *ngIf="fair.web">
                <a [href]="fair.web" target="_blank" class="btn btn-light w-100 rounded-3 fw-bold text-primary">
                  <i class="fa-solid fa-globe me-2"></i> Visitar Web Oficial
                </a>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-4 shadow-sm p-4 border-0">
            <h5 class="fw-bold text-primary mb-3">Localització</h5>
            <div class="d-flex align-items-center gap-2 mb-2">
              <i class="fa-solid fa-map-pin text-danger"></i>
              <span class="fw-bold">{{ fair.municipalityName }}</span>
            </div>
            <p class="small text-muted mb-0">{{ fair.location }}</p>
            <p class="small text-muted">{{ fair.regionName }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .animate-fade-in { animation: fadeIn 0.5s ease-in-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  `]
})
export class FairDetailComponent implements OnInit {
  fair: Fair | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.fair = FAIRS.find(f => f.activityId === id);
    
    if (!this.fair) {
      this.router.navigate(['/']);
    }
  }

  volver() {
    window.history.back();
  }
}