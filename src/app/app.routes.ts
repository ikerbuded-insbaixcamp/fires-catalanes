import { Routes } from '@angular/router';
import { RegionFairsListComponent } from './view/elements/region-fairs-list/region-fairs-list';
import { FairDetailComponent } from './view/elements/fair-detail/fair-detail'; 

export const routes: Routes = [
  { path: '', component: RegionFairsListComponent },
  { path: 'all', component: RegionFairsListComponent },
  { path: 'region/:id', component: RegionFairsListComponent },
  { path: 'favorites', component: RegionFairsListComponent },
  { path: 'fair/:id', component: FairDetailComponent },
  { path: '**', redirectTo: '' }
];