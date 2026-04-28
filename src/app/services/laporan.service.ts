import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Laporan {
  id: number;
  date: string;
  type: string;
  category: string;
  amount: number;
  status: string;
  recipient: string;
  icon: string;
  notes?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class LaporanService {
  private readonly DB_KEY = 'zakat_laporan_db';
  private laporanSubject = new BehaviorSubject<Laporan[]>([]);
  public laporan$ = this.laporanSubject.asObservable();

  private categoryMap = {
    'Zakat Fitrah': 'Fitrah',
    'Zakat Maal': 'Mal',
    'Zakat Hewan Ternak': 'Hewan',
    'Zakat Profesi': 'Profesi',
    'Zakat Pertanian': 'Pertanian',
    'Zakat Emas': 'Harta',
    'Zakat Perak': 'Harta',
    'Zakat Tabungan': 'Mal',
    'Zakat Perdagangan': 'Mal',
    'Zakat Investasi': 'Mal',
    'Zakat Rikaz': 'Harta',
    'Zakat Lainnya': 'Lainnya'
  };

  private iconMap = {
    'Zakat Fitrah': 'gift-outline',
    'Zakat Maal': 'wallet-outline',
    'Zakat Hewan Ternak': 'leaf-outline',
    'Zakat Profesi': 'briefcase-outline',
    'Zakat Pertanian': 'leaf-outline',
    'Zakat Emas': 'diamond-outline',
    'Zakat Perak': 'diamond-outline',
    'Zakat Tabungan': 'piggy-bank-outline',
    'Zakat Perdagangan': 'bag-handle-outline',
    'Zakat Investasi': 'trending-up-outline',
    'Zakat Rikaz': 'treasure-outline',
    'Zakat Lainnya': 'checkmark-circle-outline'
  };

  constructor() {
    this.loadData();
  }

  /**
   * Load data dari localStorage
   */
  private loadData(): void {
    const data = localStorage.getItem(this.DB_KEY);
    if (data) {
      try {
        const laporan = JSON.parse(data);
        this.laporanSubject.next(laporan);
      } catch (error) {
        console.error('Error loading laporan data:', error);
        this.initializeDefaultData();
      }
    } else {
      this.initializeDefaultData();
    }
  }

  /**
   * Initialize dengan data default
   */
  private initializeDefaultData(): void {
    const defaultData: Laporan[] = [
      {
        id: 1,
        date: '15 Januari 2024',
        type: 'Zakat Fitrah',
        category: 'Fitrah',
        amount: 2500000,
        status: 'Selesai',
        recipient: '5 Keluarga',
        icon: 'gift-outline',
        description: 'Zakat Fitrah untuk bulan Ramadhan',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 2,
        date: '20 Desember 2023',
        type: 'Zakat Maal',
        category: 'Mal',
        amount: 5000000,
        status: 'Selesai',
        recipient: 'Panti Asuhan',
        icon: 'wallet-outline',
        description: 'Zakat dari penghasilan bulanan',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 3,
        date: '10 Desember 2023',
        type: 'Zakat Hewan Ternak',
        category: 'Hewan',
        amount: 1500000,
        status: 'Selesai',
        recipient: 'Pesantren',
        icon: 'leaf-outline',
        description: 'Zakat dari hewan ternak kambing',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 4,
        date: '05 November 2023',
        type: 'Zakat Profesi',
        category: 'Profesi',
        amount: 3000000,
        status: 'Selesai',
        recipient: 'Yatim Piatu',
        icon: 'briefcase-outline',
        description: 'Zakat dari hasil kerja profesional',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 5,
        date: '01 Oktober 2023',
        type: 'Zakat Pertanian',
        category: 'Pertanian',
        amount: 8000000,
        status: 'Selesai',
        recipient: 'Fakir Miskin',
        icon: 'leaf-outline',
        description: 'Zakat dari hasil panen padi',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 6,
        date: '15 September 2023',
        type: 'Zakat Emas',
        category: 'Harta',
        amount: 4000000,
        status: 'Selesai',
        recipient: 'Muhammadiyah',
        icon: 'diamond-outline',
        description: 'Zakat dari emas perhiasan',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 7,
        date: '16 April 2026',
        type: 'Zakat Perak',
        category: 'Harta',
        amount: 90000000,
        status: 'Pending',
        recipient: 'susilii yatimm',
        icon: 'diamond-outline',
        description: 'Menunggu konfirmasi penerima zakat',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 8,
        date: '21 April 2026',
        type: 'Zakat Fitrah',
        category: 'Fitrah',
        amount: 200000000,
        status: 'Diproses',
        recipient: 'agus',
        icon: 'gift-outline',
        description: 'Zakat sedang diverifikasi dan diproses',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 9,
        date: '21 April 2026',
        type: 'Zakat Emas',
        category: 'Harta',
        amount: 49999998,
        status: 'Selesai',
        recipient: 'ayuy',
        icon: 'diamond-outline',
        description: 'Zakat emas telah diserahkan kepada penerima',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    this.saveData(defaultData);
  }

  /**
   * Save data ke localStorage
   */
  private saveData(data: Laporan[]): void {
    try {
      localStorage.setItem(this.DB_KEY, JSON.stringify(data));
      this.laporanSubject.next(data);
    } catch (error) {
      console.error('Error saving laporan data:', error);
    }
  }

  /**
   * Get semua laporan
   */
  getAllLaporan(): Observable<Laporan[]> {
    return this.laporan$;
  }

  /**
   * Get laporan (synchronous)
   */
  getLaporanSync(): Laporan[] {
    return this.laporanSubject.getValue();
  }

  /**
   * Get laporan by ID
   */
  getLaporanById(id: number): Laporan | undefined {
    return this.laporanSubject.getValue().find(item => item.id === id);
  }

  /**
   * Get laporan by filter category
   */
  getLaporanByCategory(category: string): Laporan[] {
    if (category === 'Semua') {
      return this.laporanSubject.getValue();
    }
    return this.laporanSubject.getValue().filter(item => item.category === category);
  }

  /**
   * Add new laporan
   */
  addLaporan(data: Omit<Laporan, 'id' | 'createdAt' | 'updatedAt'>): Laporan {
    const currentData = this.laporanSubject.getValue();
    const newId = currentData.length > 0 ? Math.max(...currentData.map(item => item.id)) + 1 : 1;
    
    const now = new Date().toISOString();
    const newLaporan: Laporan = {
      ...data,
      id: newId,
      createdAt: now,
      updatedAt: now
    };

    this.saveData([...currentData, newLaporan]);
    return newLaporan;
  }

  /**
   * Update laporan
   */
  updateLaporan(id: number, updates: Partial<Laporan>): Laporan | null {
    const currentData = this.laporanSubject.getValue();
    const index = currentData.findIndex(item => item.id === id);

    if (index === -1) {
      console.error(`Laporan dengan ID ${id} tidak ditemukan`);
      return null;
    }

    const updated: Laporan = {
      ...currentData[index],
      ...updates,
      id: currentData[index].id,
      createdAt: currentData[index].createdAt,
      updatedAt: new Date().toISOString()
    };

    currentData[index] = updated;
    this.saveData([...currentData]);
    return updated;
  }

  /**
   * Delete laporan
   */
  deleteLaporan(id: number): boolean {
    const currentData = this.laporanSubject.getValue();
    const filtered = currentData.filter(item => item.id !== id);

    if (filtered.length === currentData.length) {
      console.error(`Laporan dengan ID ${id} tidak ditemukan`);
      return false;
    }

    this.saveData(filtered);
    return true;
  }

  /**
   * Get total zakat
   */
  getTotalZakat(): number {
    return this.laporanSubject.getValue().reduce((sum, item) => sum + item.amount, 0);
  }

  /**
   * Get total zakat by category
   */
  getTotalZakatByCategory(category: string): number {
    return this.getLaporanByCategory(category).reduce((sum, item) => sum + item.amount, 0);
  }

  /**
   * Get laporan count
   */
  getLaporanCount(): number {
    return this.laporanSubject.getValue().length;
  }

  /**
   * Get laporan count by category
   */
  getLaporanCountByCategory(category: string): number {
    return this.getLaporanByCategory(category).length;
  }

  /**
   * Get laporan by status
   */
  getLaporanByStatus(status: string): Laporan[] {
    return this.laporanSubject.getValue().filter(item => item.status === status);
  }

  /**
   * Bulk delete laporan
   */
  bulkDeleteLaporan(ids: number[]): boolean {
    const currentData = this.laporanSubject.getValue();
    const filtered = currentData.filter(item => !ids.includes(item.id));
    
    if (filtered.length === currentData.length) {
      console.error('Tidak ada laporan yang dihapus');
      return false;
    }

    this.saveData(filtered);
    return true;
  }

  /**
   * Get category dari tipe zakat
   */
  getCategoryFromType(type: string): string {
    return this.categoryMap[type as keyof typeof this.categoryMap] || 'Lainnya';
  }

  /**
   * Get icon dari tipe zakat
   */
  getIconFromType(type: string): string {
    return this.iconMap[type as keyof typeof this.iconMap] || 'checkmark-circle-outline';
  }

  /**
   * Clear all data (reset ke default)
   */
  clearAll(): void {
    this.initializeDefaultData();
  }

  /**
   * Export data as JSON
   */
  exportData(): string {
    return JSON.stringify(this.laporanSubject.getValue(), null, 2);
  }

  /**
   * Import data from JSON
   */
  importData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData);
      if (Array.isArray(data)) {
        this.saveData(data);
        return true;
      }
      console.error('Data import harus berupa array');
      return false;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }
}
