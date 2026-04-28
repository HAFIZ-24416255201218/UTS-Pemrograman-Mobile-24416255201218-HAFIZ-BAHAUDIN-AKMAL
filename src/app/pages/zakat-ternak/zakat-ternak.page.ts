import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface NisabRange {
  min: number;
  max: number | null;
  zakat: string;
}

interface LivestockType {
  id: string;
  name: string;
  nisab: number;
  icon: string;
  ranges: NisabRange[];
  description: string;
}

@Component({
  selector: 'app-zakat-ternak',
  templateUrl: './zakat-ternak.page.html',
  styleUrls: ['./zakat-ternak.page.scss'],
  standalone: false,
})
export class ZakatTernakPage implements OnInit {
  selectedType: string = 'kambing';
  jumlahTernak: number = 0;
  hasilZakat: string = '';
  hasilDetail: string = '';

  types: LivestockType[] = [
    {
      id: 'kambing',
      name: 'Kambing/Domba',
      nisab: 40,
      icon: 'leaf',
      description: 'Hewan ternak kambing atau domba',
      ranges: [
        { min: 40, max: 120, zakat: '1 ekor kambing' },
        { min: 121, max: 200, zakat: '2 ekor kambing' },
        { min: 201, max: 300, zakat: '3 ekor kambing' },
        { min: 301, max: null, zakat: 'Setiap tambahan 100 ekor, zakatnya bertambah 1 ekor kambing' }
      ]
    },
    {
      id: 'sapi',
      name: 'Sapi/Kerbau',
      nisab: 30,
      icon: 'nutrition',
      description: 'Hewan ternak sapi atau kerbau',
      ranges: [
        { min: 30, max: 39, zakat: '1 ekor anak sapi (Tabi\') usia 1 tahun' },
        { min: 40, max: 59, zakat: '1 ekor sapi betina (Musinnah) usia 2 tahun' },
        { min: 60, max: 89, zakat: '2 ekor anak sapi (Tabi\') usia 1 tahun' },
        { min: 90, max: null, zakat: 'Setiap 30 ekor zakatnya 1 Tabi\', setiap 40 ekor zakatnya 1 Musinnah' }
      ]
    },
    {
      id: 'unta',
      name: 'Unta',
      nisab: 5,
      icon: 'pricetags',
      description: 'Hewan ternak unta',
      ranges: [
        { min: 5, max: 9, zakat: '1 ekor kambing' },
        { min: 10, max: 14, zakat: '2 ekor kambing' },
        { min: 15, max: 19, zakat: '3 ekor kambing' },
        { min: 20, max: 24, zakat: '4 ekor kambing' },
        { min: 25, max: 35, zakat: '1 ekor unta betina (Bintu Makhadh) usia 1 tahun' },
        { min: 36, max: 45, zakat: '1 ekor unta betina (Bintu Labun) usia 2 tahun' },
        { min: 46, max: null, zakat: 'Setiap 5 ekor 1 kambing, setiap 25 ekor 1 unta betina' }
      ]
    }
  ];

  selectedTypeData: LivestockType | null = null;

  constructor(private router: Router) {}

  ngOnInit() {
    this.updateSelectedType();
  }

  updateSelectedType() {
    this.selectedTypeData = this.types.find(t => t.id === this.selectedType) || null;
    this.hasilZakat = '';
    this.hasilDetail = '';
  }

  hitungZakat() {
    if (!this.selectedTypeData || this.jumlahTernak < this.selectedTypeData.nisab) {
      this.hasilZakat = '';
      this.hasilDetail = `Jumlah ternak harus minimal ${this.selectedTypeData?.nisab} ekor`;
      return;
    }

    const jumlah = this.jumlahTernak;
    let hasil = '';
    let detail = '';

    if (this.selectedType === 'kambing') {
      if (jumlah <= 120) {
        hasil = '1 ekor kambing';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 1 ekor kambing`;
      } else if (jumlah <= 200) {
        hasil = '2 ekor kambing';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 2 ekor kambing`;
      } else if (jumlah <= 300) {
        hasil = '3 ekor kambing';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 3 ekor kambing`;
      } else {
        const dasar = Math.floor((jumlah - 300) / 100);
        hasil = `${3 + dasar} ekor kambing`;
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah ${3 + dasar} ekor kambing`;
      }
    } else if (this.selectedType === 'sapi') {
      if (jumlah >= 30 && jumlah <= 39) {
        hasil = '1 ekor anak sapi (Tabi\') usia 1 tahun';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 1 ekor anak sapi (Tabi\') usia 1 tahun`;
      } else if (jumlah >= 40 && jumlah <= 59) {
        hasil = '1 ekor sapi betina (Musinnah) usia 2 tahun';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 1 ekor sapi betina (Musinnah) usia 2 tahun`;
      } else if (jumlah >= 60 && jumlah <= 89) {
        hasil = '2 ekor anak sapi (Tabi\') usia 1 tahun';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 2 ekor anak sapi (Tabi\') usia 1 tahun`;
      } else {
        // Formula kompleks untuk 90+
        const tab = Math.floor(jumlah / 30);
        const mus = Math.floor((jumlah % 30) / 40);
        hasil = `${tab} Tabi' dan ${mus} Musinnah`;
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah ${tab} anak sapi (Tabi') dan ${mus} sapi betina (Musinnah)`;
      }
    } else if (this.selectedType === 'unta') {
      if (jumlah <= 9) {
        hasil = `${jumlah - 4} ekor kambing`;
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah ${jumlah - 4} ekor kambing`;
      } else if (jumlah <= 14) {
        hasil = `${Math.floor((jumlah - 9) / 5) + 1} ekor kambing`;
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah ${Math.floor((jumlah - 9) / 5) + 1} ekor kambing`;
      } else if (jumlah <= 19) {
        hasil = '3 ekor kambing';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 3 ekor kambing`;
      } else if (jumlah <= 24) {
        hasil = '4 ekor kambing';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 4 ekor kambing`;
      } else if (jumlah <= 35) {
        hasil = '1 ekor unta betina (Bintu Makhadh) usia 1 tahun';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 1 ekor unta betina (Bintu Makhadh) usia 1 tahun`;
      } else if (jumlah <= 45) {
        hasil = '1 ekor unta betina (Bintu Labun) usia 2 tahun';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 1 ekor unta betina (Bintu Labun) usia 2 tahun`;
      } else {
        hasil = 'Lihat tabel perhitungan untuk formula untuk jumlah lebih dari 45 ekor';
        detail = `Dari ${jumlah} ekor, silahkan lihat tabel nisab di bawah untuk perhitungan yang akurat`;
      }
    }

    this.hasilZakat = hasil;
    this.hasilDetail = detail;
  }

  goBack() {
    this.router.navigate(['/kalkulator']);
  }
}
