import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FAIRS, Fair } from '../../../model/fairs';

@Component({
  selector: 'app-region-fairs-list',
  standalone: true,
  template: `
    <div class="p-4">
      <div class="mb-5">
        <h1 class="display-5 fw-800 text-primary">{{ titulo }}</h1>
        <p class="text-secondary">
          @if(isFavView){ Les teves fires guardades } @else { Explora les fires de Catalunya }
        </p>
      </div>

      <div class="row g-4">
        @for (fair of filteredFairs; track fair.activityId) {
          <div class="col-12 col-md-6 col-xl-4">
            <article class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative">
              <div class="p-4 d-flex align-items-center justify-content-center" 
                  [style.background]="'linear-gradient(135deg, #0f172a 0%, #334155 100%)'" 
                  style="height: 120px;">
                <i class="fa-solid fa-calendar-check text-white opacity-25 fa-4x"></i>
              </div>

              <div class="card-body p-4">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <span class="badge bg-primary-subtle text-primary rounded-pill px-3">{{ fair.sectorName }}</span>
                  <button (click)="toggleFavorite(fair.activityId)" class="btn p-0 border-0 shadow-none">
                    <i class="fa-heart fs-4" 
                       [class.fa-solid]="isFavorite(fair.activityId)" 
                       [class.text-danger]="isFavorite(fair.activityId)"
                       [class.fa-regular]="!isFavorite(fair.activityId)"
                       [class.text-muted]="!isFavorite(fair.activityId)">
                    </i>
                  </button>
                </div>
                
                <h3 class="h5 fw-bold text-primary mb-3">{{ fair.activityName }}</h3>
                
                <div class="small text-secondary mb-4">
                  <div class="mb-1"><i class="fa-solid fa-location-dot me-2 text-primary"></i>{{ fair.municipalityName }}</div>
                  <div><i class="fa-solid fa-calendar-days me-2 text-primary"></i>{{ fair.date }}</div>
                </div>

                <button class="btn btn-light w-100 rounded-3 fw-bold text-primary border-0 shadow-sm" (click)="verDetalle(fair.activityId)">
                  Veure Detalls <i class="fa-solid fa-arrow-right ms-1"></i>
                </button>
              </div>
            </article>
          </div>
        } @empty {
          <div class="col-12 text-center py-5">
            <i class="fa-solid fa-heart-crack fa-3x text-muted mb-3 opacity-25"></i>
            <p class="text-muted">No s'han trobat fires en aquesta secció.</p>
          </div>
        }
      </div>
    </div>
  `
})
export class RegionFairsListComponent implements OnInit {
  filteredFairs: Fair[] = [];
  titulo: string = 'Traditional Festivals';
  favorites: string[] = [];
  isFavView: boolean = false;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.loadFavorites();

    this.route.url.subscribe(() => {
      this.isFavView = this.router.url.includes('favorites');
      this.actualizarListado();
    });
  }

  loadFavorites() {
    const saved = localStorage.getItem('my_favorites');
    this.favorites = saved ? JSON.parse(saved) : [];
  }

  actualizarListado() {
    this.loadFavorites();
    
    if (this.isFavView) {
      this.titulo = 'Les meves preferides';
      this.filteredFairs = FAIRS.filter(f => this.favorites.includes(f.activityId));
    } else {
      const regionId = this.route.snapshot.params['id'];
      if (regionId) {
        this.titulo = regionId;
        this.filteredFairs = FAIRS.filter(f => f.regionName === regionId);
      } else {
        this.titulo = 'Totes les fires';
        this.filteredFairs = FAIRS;
      }
    }
  }

  toggleFavorite(id: string) {
    if (this.favorites.includes(id)) {
      this.favorites = this.favorites.filter(favId => favId !== id);
    } else {
      this.favorites.push(id);
    }
    localStorage.setItem('my_favorites', JSON.stringify(this.favorites));
    
    if (this.isFavView) {
      this.actualizarListado();
    }
  }

  isFavorite(id: string): boolean { 
    return this.favorites.includes(id); 
  }

  verDetalle(id: string) {
    this.router.navigate(['/fair', id]);
  }
}