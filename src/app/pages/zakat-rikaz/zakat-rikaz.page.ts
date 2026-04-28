import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-zakat-rikaz',
  templateUrl: './zakat-rikaz.page.html',
  styleUrls: ['./zakat-rikaz.page.scss'],
  standalone: false,
})
export class ZakatRikazPage implements OnInit {
  nilaiRikaz: number = 0;
  hasilZakat: number = 0;

  constructor(private router: Router) {}

  ngOnInit() {}

  hitungZakat() {
    this.hasilZakat = (this.nilaiRikaz * 20) / 100;
  }

  goBack() {
    this.router.navigate(['/kalkulator']);
  }
}
