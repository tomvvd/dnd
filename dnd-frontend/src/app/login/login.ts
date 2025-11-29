import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  loginForm = new FormGroup({
    username: new FormControl<string>('', Validators.required), // Champ requis
    password: new FormControl<string>('', [Validators.required, Validators.minLength(6)]), // Champ requis, min 6 caractères
  });

  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Connexion réussie!', this.loginForm.value);
      // Ici, la logique d'appel à un service d'authentification
    } else {
      console.log('Formulaire invalide.');
    }
  }

  // Getter pour un accès facile aux contrôles
  get f() {
    return this.loginForm.controls;
  }
}
