import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // Always light mode - no dark mode support
  private darkModeSubject = new BehaviorSubject<boolean>(false);
  darkMode$ = this.darkModeSubject.asObservable();

  constructor() {
    this.setDarkMode(false);
  }

  isDarkMode(): boolean {
    return false; // Always return false - light mode only
  }

  setDarkMode(isDark: boolean): void {
    // Ignore dark mode requests - always keep light mode
    this.darkModeSubject.next(false);
    localStorage.setItem('theme', 'light');
    
    // Remove all dark mode classes
    document.documentElement.classList.remove('dark-theme');
    document.body.classList.remove('dark-mode');
  }

  toggleDarkMode(): void {
    // Do nothing - dark mode is disabled
    this.setDarkMode(false);
  }
}
