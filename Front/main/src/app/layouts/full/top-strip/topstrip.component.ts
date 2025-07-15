import { Component, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { TablerIconsModule } from 'angular-tabler-icons';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-topstrip',
    imports: [CommonModule, TablerIconsModule, MatButtonModule, MatMenuModule],
    templateUrl: './topstrip.component.html',
    styleUrls: ['./topstrip.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class AppTopstripComponent {
    public currentSection: 'client' | 'dashboard' | null = null;

    constructor(private router: Router) {
        this.router.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe(() => {
                this.updateSection();
            });
        this.updateSection();
    }

    private updateSection() {
        const url = this.router.url;
        if (url.startsWith('/client')) {
            this.currentSection = 'client';
        } else if (url.startsWith('/dashboard')) {
            this.currentSection = 'dashboard';
        } else {
            this.currentSection = null;
        }
    }
}
