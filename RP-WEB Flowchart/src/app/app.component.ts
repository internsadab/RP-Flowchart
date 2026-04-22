import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'rp-mindmap';

  constructor(public router: Router) {}

  get isCmsRoute(): boolean {
    return this.router.url.startsWith('/cms-portal');
  }

  get navLabel(): string {
    return this.isCmsRoute ? '🌐 RP-WEB Flowchart' : '⚡ CMS Portal';
  }

  get navLink(): string {
    return this.isCmsRoute ? '/rp-web' : '/cms-portal';
  }
}
