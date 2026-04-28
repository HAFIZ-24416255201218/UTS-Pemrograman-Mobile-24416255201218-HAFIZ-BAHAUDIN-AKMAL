import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-zakat-investasi',
  templateUrl: './zakat-investasi.page.html',
  styleUrls: ['./zakat-investasi.page.scss'],
  standalone: false,
})
export class ZakatInvestasiPage implements OnInit {
  nilaiInvestasi: number = 0;
  hasilZakat: number = 0;

  constructor(private router: Router) {}

  ngOnInit() {}

  hitungZakat() {
    this.hasilZakat = (this.nilaiInvestasi * 2.5) / 100;
  }

  goBack() {
    this.router.navigate(['/kalkulator']);
  }
}
