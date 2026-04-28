import { Component } from '@angular/core';
import { Router } from '@angular/router'; // WAJIB

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor(private router: Router) {} // inject router

  // 🔥 DATA MENU
  menu = [
    {
      title: 'ZAKAT',
      subtitle: 'Hitung zakat.',
      icon: 'assets/zakat.png',
      route: '/kalkulator'
    },
    {
      title: 'BELAJAR',
      subtitle: 'Ilmu zakat.',
      icon: 'assets/Belajar.png',
      route: '/belajar'
    },
    {
      title: 'TATA CARA',
      subtitle: 'Melakukan zakat.',
      icon: 'assets/TATACARA.png',
      route: '/tata-cara'
    },
    {
      title: 'DALIL',
      subtitle: 'Zakat',
      icon: 'assets/dalil.png',
      route: '/dalil'
    },
    {
      title: 'CATATAN',
      subtitle: 'Daftar transaksi.',
      icon: 'assets/Laporan.png',
      route: '/laporan'
    },
    {
      title: 'Pengaturan',
      subtitle: 'Aplikasi.',
      icon: 'assets/Pengaturan.png',
      route: '/settings'
    }
  ];

  // 🔥 FUNCTION NAVIGASI
  goTo(path: string) {
    this.router.navigate([path]);
  }
}