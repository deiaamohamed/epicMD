import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { RegistrationFormComponent } from '../../components/registration-form/registration-form';
import { BackgroundFlairComponent } from '../../components/background-flair/background-flair';

@Component({
  selector: 'app-registration-page',
  standalone: true,
  imports: [
    NavbarComponent,
    FooterComponent,
    RegistrationFormComponent,
    BackgroundFlairComponent
  ],
  templateUrl: './registration-page.html',
  styleUrl: './registration-page.css'
})
export class RegistrationPageComponent {}
