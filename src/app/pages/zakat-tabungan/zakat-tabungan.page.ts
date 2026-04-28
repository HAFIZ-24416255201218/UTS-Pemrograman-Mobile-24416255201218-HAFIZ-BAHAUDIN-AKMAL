import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LogamMuliaService } from '../../services/logam-mulia.service';

@Component({
  selector: 'app-zakat-tabungan',
  templateUrl: './zakat-tabungan.page.html',
  styleUrls: ['./zakat-tabungan.page.scss'],
  standalone: false,
})
export class ZakatTabunganPage implements OnInit {
  tabungan: number = 0;
  hargaEmas: number = 0;

  nisab: number = 0;
  zakat: number = 0;
  status: string = '';
  hasCalculated: boolean = false;

  // New properties for API integration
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
   * Mengambil harga emas dari logammulia.com
   */
  loadLogamMuliaPrice() {
    this.isLoadingPrice = true;
    this.priceError = null;

    this.logamMuliaService.getLogamMuliaPrice().subscribe({
      next: (prices) => {
        this.hargaEmas = prices.amasPerGram;
        this.isLoadingPrice = false;
        console.log('Harga emas berhasil dimuat:', this.hargaEmas);
      },
      error: (error) => {
        console.error('Gagal load harga emas:', error);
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

  // Auto-calculate saat input berubah
  onInputChange() {
    if (this.tabungan > 0 && this.hargaEmas > 0) {
      this.hitungZakat();
    } else {
      this.hasCalculated = false;
    }
  }

  hitungZakat() {
    // Validasi input
    if (!this.tabungan || !this.hargaEmas || this.tabungan <= 0 || this.hargaEmas <= 0) {
      this.hasCalculated = false;
      return;
    }

    // Hitung nisab (85 gram emas)
    this.nisab = 85 * this.hargaEmas;

    // Cek wajib zakat
    if (this.tabungan >= this.nisab) {
      this.status = 'Wajib Zakat';
      this.zakat = 0.025 * this.tabungan;
    } else {
      this.status = 'Tidak Wajib Zakat';
      this.zakat = 0;
    }

    this.hasCalculated = true;
  }

  // Format angka ke rupiah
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
