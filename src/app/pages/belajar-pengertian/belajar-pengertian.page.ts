import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-belajar-pengertian',
  templateUrl: './belajar-pengertian.page.html',
  styleUrls: ['./belajar-pengertian.page.scss'],
  standalone: false,
})
export class BelajarPengertianPage {
  
  topik = {
    title: 'Pengertian Zakat',
    icon: 'book-outline',
    description: 'Memahami definisi dan makna zakat dalam Islam'
  };

  content = {
    definisi: `Zakat adalah salah satu rukun Islam yang berarti memberikan sebagian harta kepada mereka yang berhak. 
    Dalam bahasa Arab, "zakat" memiliki arti mensucikan dan bertambah. Zakat dikenal juga sebagai salah satu 
    dari lima pilar Islam yang wajib dijalankan oleh setiap Muslim yang telah memenuhi syarat.`,
    
    makna: `Makna zakat mencakup dua aspek:
    1. Aspek Spiritual: Mensucikan jiwa dan harta dari keserakahan dan sifat buruk
    2. Aspek Sosial: Membantu sesama Muslim yang membutuhkan dan menjaga stabilitas sosial`,
    
    dasar_hukum: `Zakat memiliki dasar hukum yang kuat dalam Islam:
    - Al-Quran: Surah At-Taubah ayat 60 - menyebutkan 8 golongan penerima zakat
    - Hadist: "Islam dibangun atas lima tiang: Syahadat, shalat, zakat, puasa, dan haji"
    - Ijma' (konsensus ulama): Semua ulama sepakat tentang kewajiban zakat`,

    kewajiban: `Zakat menjadi wajib ketika seseorang telah memenuhi kriteria:
    - Beragama Islam
    - Memiliki harta yang mencapai nisab (jumlah minimum)
    - Telah lewat satu tahun kepemilikan (haul)
    - Harta tersebut bukan untuk kebutuhan primer`,

    hikmah_zakat: `Hikmah zakat dalam Islam sangat besar:
    - Mengajarkan kasih sayang terhadap sesama
    - Membersihkan harta dari hak orang lain
    - Mengurangi kesenjangan sosial
    - Melatih kedisiplinan dan ketaatan kepada Allah`
  };

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/belajar']);
  }
}
