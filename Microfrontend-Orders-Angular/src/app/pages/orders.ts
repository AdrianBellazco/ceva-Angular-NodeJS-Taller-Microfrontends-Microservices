import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-orders',
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})
export class Orders {

  orders = [
    { id: 1, product: 'Producto A', quantity: 2, total: 59.98 },
    { id: 2, product: 'Producto B', quantity: 1, total: 19.99 },
    { id: 3, product: 'Producto C', quantity: 3, total: 119.97 },
  ];

}
