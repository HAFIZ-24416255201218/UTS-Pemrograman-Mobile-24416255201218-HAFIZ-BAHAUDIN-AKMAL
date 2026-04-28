import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dalil',
  templateUrl: './dalil.page.html',
  styleUrls: ['./dalil.page.scss'],
  standalone: false,
})
export class DalilPage implements OnInit {

  dalilList = [
    {
      id: 1,
      title: 'Wajibnya Zakat',
      category: 'Kewajiban',
      source: 'QS. At-Taubah: 103',
      arabicText: 'خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا',
      text: '"Ambillah zakat dari sebagian harta mereka, dengan zakat itu kamu membersihkan dan mensucikan mereka..."',
      hadits: false
    },
    {
      id: 2,
      title: 'Pentingnya Zakat',
      category: 'Keutamaan',
      source: 'QS. Al-Baqarah: 277',
      arabicText: 'إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَأَقَامُوا الصَّلَاةَ وَآتَوُا الزَّكَاةَ لَهُمْ أَجْرُهُمْ عِندَ رَبِّهِمْ',
      text: '"Sesungguhnya orang-orang yang beriman, mengerjakan amal saleh, mendirikan shalat dan menunaikan zakat mendapat pahala dari Tuhan mereka..."',
      hadits: false
    },
    {
      id: 3,
      title: 'Mustahik Zakat',
      category: 'Penerima',
      source: 'QS. At-Taubah: 60',
      arabicText: 'إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ',
      text: '"Sesungguhnya zakat-zakat itu, hanyalah untuk orang-orang fakir, orang-orang miskin, pengurus-pengurus zakat, para muallaf, orang-orang yang berutang, untuk jalan Allah dan orang-orang yang dalam perjalanan, sebagai suatu ketetapan yang diwajibkan Allah..."',
      hadits: false
    },
    {
      id: 4,
      title: 'Kejujuran dalam Zakat',
      category: 'Etika',
      source: 'Hadis Riwayat Muslim',
      arabicText: 'من كان صادقاً دخل الجنة، ومن كان كاذباً دخل النار',
      text: '"Dari Abu Hurairah r.a. bahwa Nabi saw. bersabda: Barangsiapa yang jujur, ia akan masuk surga dan barangsiapa yang berkhianat, ia akan masuk neraka."',
      hadits: true
    },
    {
      id: 5,
      title: 'Zakat Fitrah',
      category: 'Jenis Zakat',
      source: 'QS. Al-Bayyinah: 5',
      arabicText: 'وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ',
      text: '"Padahal mereka hanya disuruh menyembah Allah dengan mengikhlaskan ketaatan kepada-Nya dalam agama yang lurus, dan melaksanakan shalat, dan menunaikan zakat; dan yang demikian itulah agama yang lurus."',
      hadits: false
    },
    {
      id: 6,
      title: 'Mahrom Zakat',
      category: 'Ketentuan',
      source: 'Hadis Riwayat Abu Daud',
      arabicText: 'نهى رسول الله صلى الله عليه وسلم أن تؤخذ الصدقة من غني وتعطى لغني',
      text: '"Dari Abdullah bin Umar r.a. bahwa Nabi saw. melarang mengambil sedekah dari orang kaya dan diberikan kepada orang kaya lainnya."',
      hadits: true
    },
    {
      id: 7,
      title: 'Zakat Mal',
      category: 'Jenis Zakat',
      source: 'QS. Al-Ankabut: 58',
      arabicText: 'وَلَا تُؤْتُوا السُّفَهَاءَ أَمْوَالَكُمُ الَّتِي جَعَلَ اللَّهُ لَكُمْ قِيَاماً',
      text: '"Dan janganlah sekali-kali mengambil hartanya sebagai ganti apa yang dapat kamu sumbangkan, kecuali dengan kerelaan dari mereka..."',
      hadits: false
    },
    {
      id: 8,
      title: 'Pahala Memberi Zakat',
      category: 'Keutamaan',
      source: 'Hadis Riwayat Tirmidzi',
      arabicText: 'الصدقة تطفيء غضب الرب وتدفع ميتة السوء',
      text: '"Dari Abu Hurairah r.a. dari Nabi saw. bersabda: Sedekah itu melindungi dari musibah dan perbuatan dosa dari api neraka."',
      hadits: true
    }
  ];

  selectedCategory: string | null = null;
  categories = ['Semua', 'Kewajiban', 'Keutamaan', 'Penerima', 'Etika', 'Jenis Zakat', 'Ketentuan'];

  constructor(private router: Router) {}

  ngOnInit() {}

  goBack() {
    this.router.navigate(['/home']);
  }

  filterByCategory(category: string) {
    this.selectedCategory = this.selectedCategory === category ? null : category;
  }

  getFilteredDalil() {
    if (!this.selectedCategory || this.selectedCategory === 'Semua') {
      return this.dalilList;
    }
    return this.dalilList.filter(item => item.category === this.selectedCategory);
  }

  isSelected(category: string): boolean {
    return this.selectedCategory === category;
  }
}
