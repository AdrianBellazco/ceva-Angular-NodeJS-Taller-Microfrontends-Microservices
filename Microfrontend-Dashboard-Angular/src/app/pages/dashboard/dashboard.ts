import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

 stats = [
    { title: 'Usuarios Totales', value: 120 },
    { title: 'Productos Activos', value: 45 },
    { title: 'Pedidos del Mes', value: 38 },
  ];

}
