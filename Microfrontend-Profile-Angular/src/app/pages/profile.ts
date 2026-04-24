import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {

 user = {
    name: 'Adrian Saavedra',
    email: 'adrian@email.com',
    role: 'Administrador',
    phone: '300 123 4567',
  };

}
