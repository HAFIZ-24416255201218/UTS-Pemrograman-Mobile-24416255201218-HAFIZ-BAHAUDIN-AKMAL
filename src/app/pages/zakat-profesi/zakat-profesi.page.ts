import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-zakat-profesi',
  templateUrl: './zakat-profesi.page.html',
  styleUrls: ['./zakat-profesi.page.scss'],
  standalone: false,
})
export class ZakatProfesiPage implements OnInit {
  pendapatanPerbulan: number = 0;
  kebutuhanPokok: number = 0;
  hasilZakat: number = 0;

  constructor(private router: Router) {}

  ngOnInit() {}

  hitungZakat() {
    const sisahPenghasilan = this.pendapatanPerbulan - this.kebutuhanPokok;
    if (sisahPenghasilan > 0) {
      this.hasilZakat = (sisahPenghasilan * 2.5) / 100;
    } else {
      this.hasilZakat = 0;
    }
  }

  goBack() {
    this.router.navigate(['/kalkulator']);
  }
}
