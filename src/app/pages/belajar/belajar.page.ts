import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-belajar',
  templateUrl: './belajar.page.html',
  styleUrls: ['./belajar.page.scss'],
  standalone: false,
})
export class BelajarPage implements OnInit {
  
  topikBelajar = [
    {
      id: 1,
      title: 'Pengertian Zakat',
      description: 'Memahami definisi dan makna zakat dalam Islam',
      icon: 'book-outline',
      content: 'Zakat adalah salah satu rukun Islam yang berarti memberikan sebagian harta kepada mereka yang berhak...'
    },
    {
      id: 2,
      title: 'Jenis-jenis Zakat',
      description: 'Belajar tentang macam-macam zakat yang wajib dikeluarkan',
      icon: 'apps-outline',
      content: 'Zakat dibagi menjadi zakat fitrah dan zakat maal dengan ketentuan berbeda...'
    },
    {
      id: 3,
      title: 'Syarat-syarat Zakat',
      description: 'Kondisi yang harus dipenuhi agar zakat menjadi sah',
      icon: 'checkmark-circle-outline',
      content: 'Zakat memiliki beberapa syarat yang harus terpenuhi untuk berlaku sah menurut hukum Islam...'
    },
    {
      id: 4,
      title: 'Nisab dan Haul',
      description: 'Memahami jumlah minimum dan waktu dalam zakat',
      icon: 'calculator-outline',
      content: 'Nisab adalah jumlah minimum harta yang wajib dizakati, sedangkan haul adalah jangka waktu...'
    },
    {
      id: 5,
      title: 'Mustahik Zakat',
      description: 'Siapa saja yang berhak menerima zakat',
      icon: 'people-outline',
      content: 'Mustahik adalah pihak-pihak yang berhak menerima zakat sesuai dengan Al-Quran Surah At-Taubah ayat 60...'
    },
    {
      id: 6,
      title: 'Hikmah Zakat',
      description: 'Manfaat dan tujuan zakat dalam kehidupan',
      icon: 'heart-outline',
      content: 'Zakat memiliki hikmah dan manfaat yang besar baik dari sisi spiritual maupun sosial...'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit() {}

  goBack() {
    this.router.navigate(['/home']);
  }

  openTopik(topik: any) {
    const routes: { [key: number]: string } = {
      1: '/belajar-pengertian',
      2: '/belajar-jenis',
      3: '/belajar-syarat',
      4: '/belajar-nisab',
      5: '/belajar-mustahik',
      6: '/belajar-hikmah'
    };
    
    const route = routes[topik.id];
    if (route) {
      this.router.navigate([route]);
    }
  }
}
