import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-belajar-mustahik',
  templateUrl: './belajar-mustahik.page.html',
  styleUrls: ['./belajar-mustahik.page.scss'],
  standalone: false,
})
export class BelajarMustahikPage {
  
  topik = {
    title: 'Mustahik Zakat',
    icon: 'people-outline',
    description: 'Siapa saja yang berhak menerima zakat'
  };

  mustahikList = [
    { 
      no: 1, 
      golongan: 'Al-Fuqara (Orang Fakir)', 
      deskripsi: 'Orang yang tidak memiliki harta dan penghasilan untuk memenuhi kebutuhan hidupnya' 
    },
    { 
      no: 2, 
      golongan: 'Al-Masakin (Orang Miskin)', 
      deskripsi: 'Orang yang memiliki harta tapi tidak cukup untuk memenuhi kebutuhan hidup' 
    },
    { 
      no: 3, 
      golongan: 'Amil Zakat', 
      deskripsi: 'Petugas yang mengurus pengumpulan dan pendistribusian zakat' 
    },
    { 
      no: 4, 
      golongan: 'Muallaf (Orang yang baru masuk Islam)', 
      deskripsi: 'Untuk membantu proses pengislaman mereka dan penguatan keimanan' 
    },
    { 
      no: 5, 
      golongan: 'Ar-Riqab (Budak/Tawanan)', 
      deskripsi: 'Untuk membantu membebaskan budak atau tawanan perang' 
    },
    { 
      no: 6, 
      golongan: 'Al-Gharimin (Orang yang berhutang)', 
      deskripsi: 'Orang yang punya hutang dan tidak mampu membayarnya' 
    },
    { 
      no: 7, 
      golongan: 'Fi Sabilillah (Perjuangan di Jalan Allah)', 
      deskripsi: 'Untuk kegiatan dakwah, pendidikan, dan kepentingan umum umat Islam' 
    },
    { 
      no: 8, 
      golongan: 'Ibnu Sabil (Musafir kehabisan bekal)', 
      deskripsi: 'Pelancong yang kehabisan bekal saat perjalanan dan membutuhkan bantuan' 
    }
  ];

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/belajar']);
  }
}
