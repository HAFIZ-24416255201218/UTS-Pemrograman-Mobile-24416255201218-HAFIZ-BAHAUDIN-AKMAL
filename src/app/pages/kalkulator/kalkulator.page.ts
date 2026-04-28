import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

export interface ZakatType {
  id: string;
  title: string;
  label: string;
  icon: string;
  color: 'primary' | 'secondary' | 'default';
  category: 'fitrah' | 'mal' | 'all';
  route: string;
}

@Component({
  selector: 'app-kalkulator',
  templateUrl: './kalkulator.page.html',
  styleUrls: ['./kalkulator.page.scss'],
  standalone: false
})
export class KalkulatorPage implements OnInit {
  selectedCategory: 'fitrah' | 'mal' | 'all' = 'all';

  zakatTypes: ZakatType[] = [
    {
      id: '1',
      title: 'Zakat Fitrah',
      label: 'Zakat',
      icon: 'heart-outline',
      color: 'primary',
      category: 'fitrah',
      route: '/zakat-fitrah'
    },
    {
      id: '2',
      title: 'Zakat Tabungan',
      label: 'Zakat',
      icon: 'wallet-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-tabungan'
    },
    {
      id: '3',
      title: 'Zakat Emas & Perak',
      label: 'Zakat',
      icon: 'sparkles-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-emas-perak'
    },
    {
      id: '4',
      title: 'Zakat Ternak',
      label: 'Zakat',
      icon: 'paw-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-ternak'
    },
    {
      id: '5',
      title: 'Zakat Perdagangan',
      label: 'Zakat',
      icon: 'storefront-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-perdagangan'
    },
    {
      id: '6',
      title: 'Zakat Pertanian',
      label: 'Zakat',
      icon: 'leaf-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-pertanian'
    },
    {
      id: '7',
      title: 'Zakat Profesi',
      label: 'Zakat',
      icon: 'briefcase-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-profesi'
    },
    {
      id: '8',
      title: 'Zakat Investasi',
      label: 'Zakat',
      icon: 'trending-up-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-investasi'
    },
    {
      id: '9',
      title: 'Zakat Rikaz',
      label: 'Zakat',
      icon: 'dig-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-rikaz'
    }
  ];

  constructor(private router: Router) { }

  ngOnInit() { }

  filterByCategory(category: 'fitrah' | 'mal' | 'all') {
    this.selectedCategory = category;
  }

  getFilteredZakat(): ZakatType[] {
    if (this.selectedCategory === 'all') {
      return this.zakatTypes;
    }
    return this.zakatTypes.filter(z => z.category === this.selectedCategory);
  }

  goToZakatDetail(zakatType: ZakatType) {
    this.router.navigate([zakatType.route]);
  }
}
