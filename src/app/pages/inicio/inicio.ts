import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DataService } from '../../services/data';

@Component({
    selector: 'app-inicio',
    imports: [CommonModule],
    templateUrl: './inicio.html',
    styleUrl: './inicio.css'
})
export class InicioComponent implements OnInit {
  mockData: any = null;
  loading = false;
  error: string | null = null;

  constructor(
    private router: Router,
    private dataService: DataService
  ) {}

  ngOnInit() {
    // Cargar datos automáticamente al iniciar
    this.cargarDatos();
  }

  cargarDatos() {
    this.loading = true;
    this.error = null;

    this.dataService.getMockData().subscribe({
      next: (data) => {
        this.mockData = data;
        console.log('mis datos=>',data);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los datos. Verifica que el archivo exista en assets/mock/data.json';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  volverInicial() {
    this.router.navigate(['/']);
  }
}