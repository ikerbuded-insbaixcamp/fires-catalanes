import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { FAIRS, Fair } from './model/fairs';
import { HeaderComponent } from './view/layout/header/header';
import { RegionsListComponent } from './view/elements/regions-list/regions-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, HeaderComponent, RegionsListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  // DECLARACIÓN EXPLÍCITA DE PROPIEDADES (Esto evita los errores TS2339)
  allFairs: Fair[] = FAIRS;
  comarcas: string[] = [];
  misFavoritosHome: Fair[] = [];

  constructor(private router: Router) {
    // Inicializamos las comarcas en el constructor
    const nombres = this.allFairs.map((f: Fair) => f.regionName);
    this.comarcas = [...new Set(nombres)].sort();
  }

  ngOnInit() {
    this.cargarFavoritosHome();

    // Suscripción a cambios de ruta
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.cargarFavoritosHome();
    });
  }

  esRutaInicio(): boolean {
    return this.router.url === '/';
  }

  esRutaDetalle(): boolean {
    return this.router.url.includes('/fair/');
  }

  cargarFavoritosHome() {
    const saved = localStorage.getItem('my_favorites');
    const idsFavoritos: string[] = saved ? JSON.parse(saved) : [];
    
    // Filtramos asegurando el tipo Fair para evitar el error TS7006
    this.misFavoritosHome = this.allFairs
      .filter((f: Fair) => idsFavoritos.includes(f.activityId))
      .slice(0, 4);
  }
}