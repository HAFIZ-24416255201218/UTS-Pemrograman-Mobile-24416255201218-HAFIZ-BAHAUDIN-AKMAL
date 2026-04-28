import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-help-center',
  templateUrl: './help-center.page.html',
  styleUrls: ['./help-center.page.scss'],
  standalone: false,
})
export class HelpCenterPage implements OnInit {



  constructor(private router: Router) { }

  ngOnInit() {
  }

  goBack() {
    this.router.navigate(['/settings']);
  }

  openSupportChat() {
    const waLink = 'https://wa.me/message/WJKGNKQXJKCLL1';
    window.open(waLink, '_blank');
  }

}
