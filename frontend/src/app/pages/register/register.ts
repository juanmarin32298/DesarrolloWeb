import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  name = '';
  email = '';
  password = '';

  submit() {
    console.log('Registro de', this.email); // TEMPORAL: en la iteración 09 se conecta con la API
  }
}
