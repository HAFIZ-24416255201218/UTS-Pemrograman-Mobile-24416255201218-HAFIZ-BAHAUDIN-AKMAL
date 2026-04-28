import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-belajar-jenis',
  templateUrl: './belajar-jenis.page.html',
  styleUrls: ['./belajar-jenis.page.scss'],
  standalone: false,
})
export class BelajarJenisPage {
  
  topik = {
    title: 'Jenis-jenis Zakat',
    icon: 'apps-outline',
    description: 'Belajar tentang macam-macam zakat yang wajib dikeluarkan'
  };

  jenisList = [
    {
      nama: 'Zakat Fitrah',
      deskripsi: 'Zakat yang wajib dikeluarkan pada akhir bulan Ramadan sebelum shalat Ied Fitri.',
      nisab: 'Minimal 2.5 kg beras atau gandum per jiwa',
      waktu: 'Sebelum shalat Ied Fitri'
    },
    {
      nama: 'Zakat Maal (Harta)',
      deskripsi: 'Zakat yang dikeluarkan dari harta kekayaan yang telah mencapai nisab dan haul.',
      nisab: '85 gram emas atau setaranya',
      waktu: 'Sesudah satu tahun kepemilikan (haul)'
    },
    {
      nama: 'Zakat Emas & Perak',
      deskripsi: 'Zakat khusus untuk emas dan perak yang merupakan bagian dari zakat maal.',
      nisab: 'Emas: 85g, Perak: 595g',
      waktu: 'Setelah haul (setahun)'
    },
    {
      nama: 'Zakat Pertanian',
      deskripsi: 'Zakat hasil panen dari pertanian atau perkebunan yang telah mencapai nisab.',
      nisab: '5 wasaq (±750 kg)',
      waktu: 'Saat panen'
    },
    {
      nama: 'Zakat Ternak',
      deskripsi: 'Zakat untuk ternak yang mencakup kambing, sapi, kuda, dan unta.',
      nisab: 'Berbeda untuk setiap jenis ternak',
      waktu: 'Setelah haul'
    },
    {
      nama: 'Zakat Profesi',
      deskripsi: 'Zakat dari penghasilan profesional yang telah mencapai nisab selama setahun.',
      nisab: 'Setara dengan nisab emas',
      waktu: 'Setelah satu tahun'
    }
  ];

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/belajar']);
  }
}
