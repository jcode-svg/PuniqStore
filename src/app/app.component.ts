import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { ContactFormComponent } from "./contact-form/contact-form.component";
import { FooterComponent } from "./footer/footer.component";
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, ContactFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'PuniqStore';

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {
        const tree = this.router.parseUrl(this.router.url);
        const fragment = tree.fragment;
        if (fragment) {
          this.scrollToFragmentWithRetries(fragment);
        }
      });
  } // <-- missing closing brace for constructor was here

  private scrollToFragmentWithRetries(fragment: string, maxAttempts = 15, delayMs = 100) {
    let attempts = 0;
    const tryScroll = () => {
      attempts++;
      const el = document.getElementById(fragment);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (attempts < maxAttempts) {
        setTimeout(tryScroll, delayMs);
      }
    };
    setTimeout(tryScroll, 50);
  }
}