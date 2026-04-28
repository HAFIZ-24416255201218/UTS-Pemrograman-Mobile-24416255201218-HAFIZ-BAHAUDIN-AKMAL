import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about-app',
  templateUrl: './about-app.page.html',
  styleUrls: ['./about-app.page.scss'],
  standalone: false,
})
export class AboutAppPage implements OnInit {

  appInfo = {
    name: 'ZakatPintar',
    version: '1.0.0',
    releaseDate: '2026',
    description: 'Aplikasi edukasi dan kalkulator zakat yang memudahkan umat Islam untuk memahami dan menghitung kewajiban zakat mereka.'
  };

  features = [
    {
      title: 'Kalkulator Zakat',
      description: 'Hitung zakat berbagai jenis dengan mudah dan akurat',
      icon: 'calculator-outline'
    },
    {
      title: 'Edukasi Zakat',
      description: 'Pelajari ilmu zakat dari berbagai sumber terpercaya',
      icon: 'book-outline'
    },
    {
      title: 'Panduan Zakat',
      description: 'Panduan lengkap tentang tata cara dan syarat zakat',
      icon: 'document-outline'
    },
    {
      title: 'Dalil & Referensi',
      description: 'Dalil dari Al-Quran dan Hadits tentang zakat',
      icon: 'layers-outline'
    },
    {
      title: 'Laporan Transaksi',
      description: 'Catat dan pantau semua transaksi zakat Anda',
      icon: 'clipboard-outline'
    },
    {
      title: 'User Friendly',
      description: 'Interface yang mudah digunakan untuk semua kalangan',
      icon: 'accessibility-outline'
    },
    {
      title: 'Kalkulasi Berbagai Jenis Zakat',
      description: 'Zakat emas, perak, tabungan, perdagangan, profesi, pertanian, investasi, dan lainnya',
      icon: 'layers-outline'
    },
  ];

  benefits = [
    {
      icon: 'checkmark-circle-outline',
      title: 'Akurat & Terpercaya',
      description: 'Perhitungan berdasarkan standar syariat Islam'
    },
    {
      icon: 'shield-checkmark-outline',
      title: 'Aman & Terjamin',
      description: 'Data pribadi Anda dilindungi dengan enkripsi'
    },
    {
      icon: 'phone-landscape-outline',
      title: 'Responsif',
      description: 'Bekerja sempurna di semua perangkat dan ukuran layar'
    },
    {
      icon: 'wifi-outline',
      title: 'Offline Ready',
      description: 'Akses data bahkan tanpa koneksi internet'
    }
  ];

  constructor(private router: Router) { }

  ngOnInit() {
  }

  goBack() {
    this.router.navigate(['/settings']);
  }

}
