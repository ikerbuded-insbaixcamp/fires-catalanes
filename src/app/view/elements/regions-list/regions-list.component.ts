import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-regions-list',
  standalone: true,
  template: `
    <div class="sidebar">
      <h3>Comarques</h3>
      <ul>
        @for (region of regions; track region) {
          <li (click)="selectRegion(region)">{{ region }}</li>
        }
      </ul>
    </div>
  `,
  styles: ['.sidebar { cursor: pointer; height: 100%; overflow-y: auto; } li:hover { color: blue; }']
})
export class RegionsListComponent {
  @Input() regions: string[] = [];
  @Output() regionSelected = new EventEmitter<string>();

  selectRegion(name: string) {
    this.regionSelected.emit(name);
  }
}