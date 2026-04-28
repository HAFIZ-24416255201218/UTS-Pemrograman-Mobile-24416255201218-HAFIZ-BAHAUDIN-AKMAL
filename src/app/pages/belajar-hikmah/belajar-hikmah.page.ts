import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-belajar-hikmah',
  templateUrl: './belajar-hikmah.page.html',
  styleUrls: ['./belajar-hikmah.page.scss'],
  standalone: false,
})
export class BelajarHikmahPage {
  
  topik = {
    title: 'Hikmah Zakat',
    icon: 'heart-outline',
    description: 'Manfaat dan tujuan zakat dalam kehidupan'
  };

  hikmahList = [
    {
      kategori: 'Hikmah Spiritual',
      items: [
        'Mensucikan jiwa dari sifat kikir dan tamak',
        'Mengajarkan rasa syukur kepada Allah',
        'Mendekatkan diri kepada Allah melalui ketaatan',
        'Menunjukkan kepedulian sebagai bagian dari akhlak mulia'
      ]
    },
    {
      kategori: 'Hikmah Sosial',
      items: [
        'Membantu orang yang membutuhkan dan mengurangi penderitaan',
        'Menjaga stabilitas sosial dan kerukunan masyarakat',
        'Mencegah terjadinya kejahatan akibat kelaparan dan kemiskinan',
        'Mempererat hubungan sesama umat Muslim'
      ]
    },
    {
      kategori: 'Hikmah Ekonomi',
      items: [
        'Mendorong sirkulasi harta dalam masyarakat',
        'Meningkatkan daya beli masyarakat bawah',
        'Membantu mengembangkan usaha mikro masyarakat kurang mampu',
        'Menciptakan lapangan pekerjaan baru'
      ]
    },
    {
      kategori: 'Hikmah Hukum & Keadilan',
      items: [
        'Mewujudkan keadilan ekonomi dalam masyarakat',
        'Menjagn hak-hak orang yang membutuhkan',
        'Mengaturkeseimbangan antara pemberi dan penerima zakat',
        'Memperkuat fondasi Negara Islam yang adil'
      ]
    }
  ];

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/belajar']);
  }
}
