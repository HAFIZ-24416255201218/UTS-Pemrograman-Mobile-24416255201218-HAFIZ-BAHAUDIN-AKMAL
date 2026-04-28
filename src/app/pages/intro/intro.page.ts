import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-intro',
  templateUrl: './intro.page.html',
  styleUrls: ['./intro.page.scss'],
  standalone: false,
})
export class IntroPage implements OnInit {
  constructor(private router: Router) {}

  ngOnInit() {
    // Auto proceed to home after 2.5 seconds
    setTimeout(() => {
      this.proceedToHome();
    }, 2500);
  }

  proceedToHome() {
    // Don't set any localStorage flag - show intro every time app opens
    this.router.navigate(['/home']);
  }

  skipIntro() {
    // Allow user to skip intro immediately
    this.proceedToHome();
  }
}
