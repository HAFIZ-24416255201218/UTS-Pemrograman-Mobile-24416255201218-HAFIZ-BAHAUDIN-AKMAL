import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tata-cara',
  templateUrl: './tata-cara.page.html',
  styleUrls: ['./tata-cara.page.scss'],
  standalone: false,
})
export class TataCaraPage implements OnInit {

  tataCara = [
    {
      id: 1,
      title: 'Tata Cara Zakat Fitrah',
      steps: [
        { step: 1, description: 'Hitung jumlah anggota keluarga yang akan mengeluarkan zakat' },
        { step: 2, description: 'Tentukan jenis pembayaran (beras atau uang sesuai nisab)' },
        { step: 3, description: 'Kalikan dengan takaran: 2.5 kg untuk beras atau Rp sesuai harga' },
        { step: 4, description: 'Siapkan jumlah yang telah dihitung' },
        { step: 5, description: 'Berikan kepada mustahik sebelum sholat Ied' }
      ],
      icon: 'gift-outline'
    },
    {
      id: 2,
      title: 'Tata Cara Zakat Maal',
      steps: [
        { step: 1, description: 'Hitung total harta yang dimiliki (tabungan, emas, dll)' },
        { step: 2, description: 'Pastikan sudah melewati satu tahun (haul)' },
        { step: 3, description: 'Hitung nisab senilai 85 gram emas' },
        { step: 4, description: 'Kalikan 2.5% dari harta yang mencapai nisab' },
        { step: 5, description: 'Keluarkan dan berikan kepada yang berhak' }
      ],
      icon: 'wallet-outline'
    },
    {
      id: 3,
      title: 'Tata Cara Zakat Profesi',
      steps: [
        { step: 1, description: 'Hitung pendapatan kotor dari profesi/pekerjaan' },
        { step: 2, description: 'Kurangkan dengan kebutuhan pokok sebulan' },
        { step: 3, description: 'Sisanya dianggap harta yang wajib dizakati' },
        { step: 4, description: 'Hitung 2.5% dari harta yang sudah memenuhi nisab' },
        { step: 5, description: 'Keluarkan setiap bulan atau setiap tahun' }
      ],
      icon: 'briefcase-outline'
    },
    {
      id: 4,
      title: 'Tata Cara Zakat Pertanian',
      steps: [
        { step: 1, description: 'Hitung hasil panen yang diperoleh dalam satu tahun' },
        { step: 2, description: 'Tentukan jenis pengairan (hujan atau irigasi)' },
        { step: 3, description: 'Jika hujan: zakat 10%, jika irigasi: zakat 5%' },
        { step: 4, description: 'Kalikan hasil panen dengan persentase zakat' },
        { step: 5, description: 'Pisahkan dan berikan kepada mustahik' }
      ],
      icon: 'leaf-outline'
    }
  ];

  expandedId: number | null = null;

  constructor(private router: Router) {}

  ngOnInit() {}

  goBack() {
    this.router.navigate(['/home']);
  }

  toggleExpand(id: number) {
    this.expandedId = this.expandedId === id ? null : id;
  }

  isExpanded(id: number): boolean {
    return this.expandedId === id;
  }
}
