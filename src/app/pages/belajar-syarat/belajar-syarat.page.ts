import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-belajar-syarat',
  templateUrl: './belajar-syarat.page.html',
  styleUrls: ['./belajar-syarat.page.scss'],
  standalone: false,
})
export class BelajarSyaratPage {
  
  topik = {
    title: 'Syarat-syarat Zakat',
    icon: 'checkmark-circle-outline',
    description: 'Kondisi yang harus dipenuhi agar zakat menjadi sah'
  };

  syaratList = [
    { no: 1, judul: 'Muslim', deskripsi: 'Pembayar zakat harus beragama Islam' },
    { no: 2, judul: 'Baligh & Berakal', deskripsi: 'Sudah mencapai usia baligh (pubertas) dan memiliki akal sehat' },
    { no: 3, judul: 'Memiliki Harta', deskripsi: 'Memiliki harta yang mencapai jumlah minimum (nisab)' },
    { no: 4, judul: 'Penuh Milik', deskripsi: 'Harta tersebut menjadi milik penuh, tidak dalam tanggungan utang' },
    { no: 5, judul: 'Lolos Tahun', deskripsi: 'Telah berlalu satu tahun (haul) sejak memiliki harta' },
    { no: 6, judul: 'Melebihi Kebutuhan', deskripsi: 'Harta tersebut melebihi kebutuhan pokok sehari-hari' }
  ];

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/belajar']);
  }
}
