import { Component } from '@angular/core';
import { BUILD_INFO } from '../../../../environments/build-info';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  linkedIn = `https://linkedin.com/in/mehul4ca`;
  buildTime = BUILD_INFO.timestamp;
}
