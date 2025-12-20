import { Component } from '@angular/core';
import { PopupComponent } from './popup/popup.component';

@Component({
    selector: 'app-root',
    imports: [PopupComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
    standalone: true,
})
export class AppComponent {
  title = 'airtm-bot';
}
