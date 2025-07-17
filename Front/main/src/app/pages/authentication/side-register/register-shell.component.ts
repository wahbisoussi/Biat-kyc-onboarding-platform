import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Router, ActivatedRoute, NavigationEnd, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-register-shell',
  standalone: true,
  imports: [CommonModule, MatIconModule, RouterOutlet],
  templateUrl: './register-shell.component.html',
  styleUrls: ['./register-shell.component.scss']
})
export class RegisterShellComponent {
  steps = [
    { shortTitle: 'Informations générales' },
    { shortTitle: 'Coordonnées' },
    { shortTitle: 'Etat civil' },
    { shortTitle: 'Situation familiale' },
    { shortTitle: 'Situation professionnelle' },
    { shortTitle: 'Alimentation du compte' },
    { shortTitle: 'Choix de carte' },
    { shortTitle: 'Versement initial' },
    { shortTitle: 'Récapitulatif' }
  ];
  currentStep = 0;

  constructor(private router: Router, private route: ActivatedRoute) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects || event.url;
        const match = url.match(/step-(\d+)/);
        if (match) {
          this.currentStep = parseInt(match[1], 10) - 1;
        } else {
          this.currentStep = 0;
        }
      }
    });
  }
}
