import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'sales-tool';
  @HostListener('window:beforeunload', ['$event'])
  beforeunloadHandler(event:any) {
    // localStorage.clear();
  }
}
