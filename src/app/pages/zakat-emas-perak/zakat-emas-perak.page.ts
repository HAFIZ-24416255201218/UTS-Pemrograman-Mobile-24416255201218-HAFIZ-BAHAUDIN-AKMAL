import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LogamMuliaService } from '../../services/logam-mulia.service';

@Component({
  selector: 'app-zakat-emas-perak',
  templateUrl: './zakat-emas-perak.page.html',
  styleUrls: ['./zakat-emas-perak.page.scss'],
  standalone: false,
})
export class ZakatEmasPeakPage implements OnInit {
  // Menu Utama
  tipeLogam: 'emas' | 'perak' = 'emas';

  // Data Emas
  beratEmas: number = 0;
  hargaEmasPerGram: number = 0;
  hasilZakatEmas: number = 0;
  NISAB_EMAS: number = 85; // gram

  // Data Perak
  beratPerak: number = 0;
  hargaPerakPerGram: number = 0;
  hasilZakatPerak: number = 0;
  NISAB_PERAK: number = 595; // gram

  // Status
  hasCalculated: boolean = false;
  isLoadingPrice: boolean = false;
  priceError: string | null = null;

  constructor(
    private router: Router,
    private logamMuliaService: LogamMuliaService
  ) {}

  ngOnInit() {
    this.loadLogamMuliaPrice();
  }

  /**
   * Mengambil harga emas dan perak dari logammulia.com
   */
  loadLogamMuliaPrice() {
    this.isLoadingPrice = true;
    this.priceError = null;

    this.logamMuliaService.getLogamMuliaPrice().subscribe({
      next: (prices) => {
        this.hargaEmasPerGram = prices.amasPerGram;
        this.hargaPerakPerGram = prices.perakPerGram;
        this.isLoadingPrice = false;
        console.log('Harga berhasil dimuat:', { emas: this.hargaEmasPerGram, perak: this.hargaPerakPerGram });
      },
      error: (error) => {
        console.error('Gagal load harga:', error);
        this.priceError = 'Gagal mengambil harga dari logammulia.com. Silakan masukkan harga secara manual.';
        this.isLoadingPrice = false;
      }
    });
  }

  /**
   * Refresh harga dari API
   */
  refreshPrice() {
    this.logamMuliaService.clearCache();
    this.loadLogamMuliaPrice();
  }

  // Auto-hitung saat input berubah
  onInputChange() {
    if (this.tipeLogam === 'emas') {
      if (this.beratEmas > 0 && this.hargaEmasPerGram > 0) {
        this.hitungZakatEmas();
      }
    } else {
      if (this.beratPerak > 0 && this.hargaPerakPerGram > 0) {
        this.hitungZakatPerak();
      }
    }
  }

  // Hitung Zakat Emas
  hitungZakatEmas() {
    if (!this.beratEmas || !this.hargaEmasPerGram || this.beratEmas <= 0 || this.hargaEmasPerGram <= 0) {
      this.hasCalculated = false;
      return;
    }

    const totalHarga = this.beratEmas * this.hargaEmasPerGram;
    const hargaNisab = this.NISAB_EMAS * this.hargaEmasPerGram;
    
    if (totalHarga >= hargaNisab) {
      this.hasilZakatEmas = (totalHarga * 2.5) / 100;
    } else {
      this.hasilZakatEmas = 0;
    }

    this.hasCalculated = true;
  }

  // Hitung Zakat Perak
  hitungZakatPerak() {
    if (!this.beratPerak || !this.hargaPerakPerGram || this.beratPerak <= 0 || this.hargaPerakPerGram <= 0) {
      this.hasCalculated = false;
      return;
    }

    const totalHarga = this.beratPerak * this.hargaPerakPerGram;
    const hargaNisab = this.NISAB_PERAK * this.hargaPerakPerGram;
    
    if (totalHarga >= hargaNisab) {
      this.hasilZakatPerak = (totalHarga * 2.5) / 100;
    } else {
      this.hasilZakatPerak = 0;
    }

    this.hasCalculated = true;
  }

  // Format ke rupiah
  formatRupiah(angka: number): string {
    return angka.toLocaleString('id-ID', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  }

  goBack() {
    this.router.navigate(['/kalkulator']);
  }
}
