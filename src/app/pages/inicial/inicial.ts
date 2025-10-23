import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-inicial',
    imports: [CommonModule],
    templateUrl: './inicial.html',
    styleUrl: './inicial.css'
})

export class InicialComponent {
  constructor(private router: Router) {}

  irAInicio() {
    this.router.navigate(['/inicio']);
  }
}