import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RegistrationPageComponent } from './pages/registration-page/registration-page';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RegistrationPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('epicMD');
}
