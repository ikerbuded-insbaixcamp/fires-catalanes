import { Component, Input } from '@angular/core';
import { Fair } from '../../../model/fairs';

@Component({
  selector: 'app-region-fairs-list',
  standalone: true,
  template: `
    <div class="fairs-box">
      <h3>RegionFairsList component @if(comarcaNombre){ - {{comarcaNombre}} }</h3>
      
      @if (fairs.length > 0) {
        <div class="grid">
          @for (fair of fairs; track fair.activityId) {
            <div class="fair-card">
              <h4>{{ fair.activityName }}</h4>
              <p><strong>📍 Població:</strong> {{ fair.municipalityName }}</p>
              <p><strong>📅 Data:</strong> {{ fair.date }}</p>
            </div>
          }
        </div>
      } @else {
        <p>Selecciona una comarca per veure les seves fires.</p>
      }
    </div>
  `,
  styles: [`
    .fairs-box { border: 2px solid #9c27b0; padding: 10px; height: 100%; overflow-y: auto; }
    .fair-card { border: 1px solid #ddd; margin: 10px 0; padding: 10px; border-radius: 4px; }
    h4 { color: #9c27b0; margin: 0; }
  `]
})
export class RegionFairsListComponent {
  @Input() fairs: Fair[] = [];
  @Input() comarcaNombre: string = '';
}