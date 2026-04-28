import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.page.html',
  styleUrls: ['./privacy-policy.page.scss'],
  standalone: false,
})
export class PrivacyPolicyPage implements OnInit {

  policies = [
    {
      title: 'Pengumpulan Data',
      icon: 'information-circle-outline',
      description: 'Kami mengumpulkan data personal Anda yang diperlukan untuk memberikan layanan yang lebih baik. Data yang dikumpulkan meliputi nama, email, nomor telepon, dan alamat.',
      details: [
        'Data dikumpulkan hanya ketika Anda mendaftar atau melakukan transaksi',
        'Informasi profil disimpan secara aman di server kami',
        'Data tidak akan dibagikan kepada pihak ketiga tanpa persetujuan Anda'
      ]
    },
    {
      title: 'Penggunaan Data',
      icon: 'shield-checkmark-outline',
      description: 'Data Anda hanya digunakan untuk keperluan aplikasi dan tidak akan digunakan untuk keperluan lain tanpa persetujuan dari Anda.',
      details: [
        'Meningkatkan pengalaman pengguna',
        'Mengirimkan notifikasi dan pembaruan penting',
        'Menganalisis penggunaan aplikasi untuk perbaikan',
        'Mematuhi kewajiban hukum yang berlaku'
      ]
    },
    {
      title: 'Keamanan Data',
      icon: 'lock-closed-outline',
      description: 'Kami berkomitmen untuk melindungi data pribadi Anda dengan enkripsi tingkat tinggi dan protokol keamanan terkini.',
      details: [
        'Menggunakan enkripsi SSL/TLS untuk semua transmisi data',
        'Melakukan review keamanan secara berkala',
        'Membatasi akses data hanya untuk tim yang berwenang',
        'Melakukan backup data secara regular'
      ]
    },
    {
      title: 'Hak Pengguna',
      icon: 'hand-right-outline',
      description: 'Anda memiliki hak penuh terhadap data pribadi Anda dan dapat mengaksesnya kapan saja.',
      details: [
        'Hak untuk mengakses data pribadi Anda',
        'Hak untuk mengubah atau memperbarui data',
        'Hak untuk menghapus akun dan data pribadi',
        'Hak untuk menolak penggunaan data tertentu'
      ]
    }
  ];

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
