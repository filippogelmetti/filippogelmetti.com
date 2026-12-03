import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import emailjs from '@emailjs/browser';
import {
  ReactiveFormsModule,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact-page.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./contact-page.component.scss'],
})
export class ContactPageComponent {
  
}
