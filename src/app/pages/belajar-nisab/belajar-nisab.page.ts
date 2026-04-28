import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-belajar-nisab',
  templateUrl: './belajar-nisab.page.html',
  styleUrls: ['./belajar-nisab.page.scss'],
  standalone: false,
})
export class BelajarNisabPage {
  
  topik = {
    title: 'Nisab dan Haul',
    icon: 'calculator-outline',
    description: 'Memahami jumlah minimum dan waktu dalam zakat'
  };

  nisabList = [
    { jenis: 'Emas', nisab: '85 gram', nilai: '≈ Rp 62 - 85 juta (tergantung harga pasar)' },
    { jenis: 'Perak', nisab: '595 gram', nilai: '≈ Rp 8 - 10 juta' },
    { jenis: 'Uang/Aset Lain', nisab: 'Setara 85g emas', nilai: 'Disesuaikan dengan harga emas' },
    { jenis: 'Padi & Gandum', nisab: '5 wasaq', nilai: '≈ 750 kg' },
    { jenis: 'Kurma & Kismis', nisab: '5 wasaq', nilai: '≈ 750 kg' }
  ];

  haulInfo = {
    pengertian: 'Haul adalah waktu berlalunya satu tahun (365 hari) sejak seseorang memiliki harta yang mencapai nisab.',
    penghitungan: 'Haul dihitung dari tanggal pemilikan harta, bukan dari tahun kalender Islamic atau Masehi.',
    khusus: 'Untuk zakat hasil pertanian, tidak perlu mencapai haul, tetapi langsung pada saat panen.'
  };

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/belajar']);
  }
}
