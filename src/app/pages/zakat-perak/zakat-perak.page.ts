import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LogamMuliaService } from '../../services/logam-mulia.service';

@Component({
  selector: 'app-zakat-perak',
  templateUrl: './zakat-perak.page.html',
  styleUrls: ['./zakat-perak.page.scss'],
  standalone: false,
})
export class ZakatPerakPage implements OnInit {
  beratPerak: number = 0;
  hargaPerakPerGram: number = 0;
  hasilZakat: number = 0;
  NISAB_PERAK: number = 595; // gram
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
   * Mengambil harga perak dari logammulia.com
   */
  loadLogamMuliaPrice() {
    this.isLoadingPrice = true;
    this.priceError = null;

    this.logamMuliaService.getLogamMuliaPrice().subscribe({
      next: (prices) => {
        this.hargaPerakPerGram = prices.perakPerGram;
        this.isLoadingPrice = false;
        console.log('Harga perak berhasil dimuat:', this.hargaPerakPerGram);
      },
      error: (error) => {
        console.error('Gagal load harga perak:', error);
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

  hitungZakat() {
    const totalHarga = this.beratPerak * this.hargaPerakPerGram;
    const hargaNisab = this.NISAB_PERAK * this.hargaPerakPerGram;
    
    if (totalHarga >= hargaNisab) {
      this.hasilZakat = (totalHarga * 2.5) / 100;
    } else {
      this.hasilZakat = 0;
    }
  }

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
