import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-zakat-pertanian',
  templateUrl: './zakat-pertanian.page.html',
  styleUrls: ['./zakat-pertanian.page.scss'],
  standalone: false,
})
export class ZakatPertanianPage {
  hasilPanen: number = 0;
  jenisIrigasi: 'hujan' | 'irigasi' = 'hujan';
  hasilZakat: number = 0;
  hasCalculated: boolean = false;
  
  // Konstanta ketentuan zakat pertanian
  readonly NISAB_PERTANIAN = 653; // kg
  readonly KADAR_HUJAN = 10; // %
  readonly KADAR_IRIGASI = 5; // %

  constructor(private router: Router) {}

  /**
   * Hitung zakat pertanian
   */
  hitungZakat() {
    // Validasi input
    if (!this.hasilPanen || this.hasilPanen <= 0) {
      this.hasCalculated = false;
      return;
    }

    // Tentukan persentase berdasarkan jenis irigasi
    const persentase = this.jenisIrigasi === 'hujan' ? this.KADAR_HUJAN : this.KADAR_IRIGASI;
    
    // Hitung zakat
    this.hasilZakat = (this.hasilPanen * persentase) / 100;
    this.hasCalculated = true;
  }

  /**
   * Format angka ke format yang lebih readable
   */
  formatNumber(angka: number): string {
    return angka.toLocaleString('id-ID', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    });
  }

  /**
   * Cek apakah hasil panen mencapai nisab
   */
  isNisabMet(): boolean {
    return this.hasilPanen >= this.NISAB_PERTANIAN;
  }

  /**
   * Get keterangan nisab
   */
  getNisabKeterangan(): string {
    const kurang = this.NISAB_PERTANIAN - this.hasilPanen;
    if (this.isNisabMet()) {
      return `✓ Sudah mencapai nisab (${this.formatNumber(this.hasilPanen)} kg ≥ ${this.NISAB_PERTANIAN} kg)`;
    } else {
      return `✗ Belum mencapai nisab (kurang ${this.formatNumber(kurang)} kg)`;
    }
  }

  /**
   * Get kadar zakat untuk jenis irigasi saat ini
   */
  getKadarZakat(): number {
    return this.jenisIrigasi === 'hujan' ? this.KADAR_HUJAN : this.KADAR_IRIGASI;
  }

  goBack() {
    this.router.navigate(['/kalkulator']);
  }
}
