import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-zakat-perdagangan',
  templateUrl: './zakat-perdagangan.page.html',
  styleUrls: ['./zakat-perdagangan.page.scss'],
  standalone: false,
})
export class ZakatPerdaganganPage implements OnInit {
  modalPerdagangan: number = 0;
  hasilZakat: number = 0;

  constructor(private router: Router) {}

  ngOnInit() {}

  hitungZakat() {
    this.hasilZakat = (this.modalPerdagangan * 2.5) / 100;
  }

  goBack() {
    this.router.navigate(['/kalkulator']);
  }
}
