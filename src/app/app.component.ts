import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from './services/theme.service';
import { LanguageService } from './services/language.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {
  constructor(
    private themeService: ThemeService,
    private languageService: LanguageService,
    private router: Router
  ) {}

  ngOnInit() {
    // Initialize theme and language from localStorage
    this.themeService.isDarkMode(); // This will also apply the theme
    this.languageService.setLanguage(this.languageService.getCurrentLanguage());
    
    // Always show intro when app starts
    this.router.navigate(['/intro']);
  }
}
