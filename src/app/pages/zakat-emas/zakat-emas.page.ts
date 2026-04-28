import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LogamMuliaService } from '../../services/logam-mulia.service';

@Component({
  selector: 'app-zakat-emas',
  templateUrl: './zakat-emas.page.html',
  styleUrls: ['./zakat-emas.page.scss'],
  standalone: false,
})
export class ZakatEmasPage implements OnInit {
  beratEmas: number = 0;
  hargaEmasPerGram: number = 0;
  hasilZakat: number = 0;
  NISAB_EMAS: number = 85; // gram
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
        this.hargaEmasPerGram = prices.amasPerGram;
        this.isLoadingPrice = false;
        console.log('Harga emas berhasil dimuat:', this.hargaEmasPerGram);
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

  hitungZakat() {
    const totalHarga = this.beratEmas * this.hargaEmasPerGram;
    const harganisab = this.NISAB_EMAS * this.hargaEmasPerGram;
    
    if (totalHarga >= harganisab) {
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
