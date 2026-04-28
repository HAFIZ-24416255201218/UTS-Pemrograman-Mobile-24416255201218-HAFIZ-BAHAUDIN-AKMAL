import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, LoadingController, ToastController } from '@ionic/angular';
import { BerasPriceService, BerasPriceData } from '../../services/beras-price.service';
import { BerasPriceModalComponent } from './beras-price-modal.component';

@Component({
  selector: 'app-zakat-fitrah',
  templateUrl: './zakat-fitrah.page.html',
  styleUrls: ['./zakat-fitrah.page.scss'],
  standalone: false,
})
export class ZakatFitrahPage implements OnInit {
  // Constants
  TAKARAN_PER_ORANG = 2.5; // kg

  // Properties
  paymentMethod: 'beras' | 'uang' | null = null;
  jumlahOrang: number = 0;
  hargaBeras: number = 0;
  totalBerasKg: number = 0;
  jumlahZakatUang: number = 0;
  isLoadingPrice: boolean = false;

  constructor(
    private router: Router,
    private berasPriceService: BerasPriceService,
    private modalController: ModalController,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {}

  ngOnInit() {
  }

  // Select payment method and show form
  selectPaymentMethod(method: 'beras' | 'uang') {
    this.paymentMethod = method;
    this.resetForm();
  }

  // Reset form values
  resetForm() {
    this.jumlahOrang = 0;
    this.hargaBeras = 0;
    this.totalBerasKg = 0;
    this.jumlahZakatUang = 0;
  }

  // Calculate zakat beras: jumlah_anggota * TAKARAN_PER_ORANG
  hitungZakatBeras(jumlahAnggota: number): number {
    return jumlahAnggota * this.TAKARAN_PER_ORANG;
  }

  // Calculate zakat uang: total_beras * harga_beras
  hitungZakatUang(jumlahAnggota: number, hargaBeras: number): number {
    const totalBeras = this.hitungZakatBeras(jumlahAnggota);
    return totalBeras * hargaBeras;
  }

  // On jumlah orang change
  onJumlahOrangChange() {
    if (this.paymentMethod === 'beras') {
      this.totalBerasKg = this.hitungZakatBeras(this.jumlahOrang);
    } else if (this.paymentMethod === 'uang') {
      this.jumlahZakatUang = this.hitungZakatUang(this.jumlahOrang, this.hargaBeras);
    }
  }

  // On harga beras change
  onHargaBerasChange() {
    if (this.paymentMethod === 'uang') {
      this.jumlahZakatUang = this.hitungZakatUang(this.jumlahOrang, this.hargaBeras);
    }
  }

  // Cari harga beras
  async cariHargaBeras() {
    if (this.isLoadingPrice) {
      return;
    }

    this.isLoadingPrice = true;

    try {
      const loading = await this.loadingController.create({
        message: 'Mengambil data harga beras terbaru dari BPS...',
        spinner: 'crescent'
      });
      await loading.present();

      this.berasPriceService.getBerasPrice().subscribe({
        next: async (response) => {
          await loading.dismiss();
          this.isLoadingPrice = false;

          if (response.success && response.data.length > 0) {
            await this.showPriceModal(response.data, response.average);
          } else {
            await this.showToast('Menggunakan data harga default BPS', 'warning');
            await this.showPriceModal([{ tahun: new Date().getFullYear(), bulan: '-', harga: response.average }], response.average);
          }
        },
        error: async (error) => {
          await loading.dismiss();
          this.isLoadingPrice = false;
          console.error('Error fetching beras price:', error);
          
          await this.showToast('Gagal mengambil data. Menggunakan harga default.', 'danger');
          // Set harga default dan user bisa manual edit
          this.hargaBeras = 14282;
        }
      });
    } catch (error) {
      this.isLoadingPrice = false;
      console.error('Error:', error);
      await this.showToast('Terjadi kesalahan saat mengambil data harga.', 'danger');
    }
  }

  /**
   * Tampilkan modal untuk pilih harga
   */
  private async showPriceModal(priceData: BerasPriceData[], averagePrice: number) {
    const modal = await this.modalController.create({
      component: BerasPriceModalComponent,
      componentProps: {
        priceData: priceData,
        averagePrice: averagePrice
      },
      cssClass: 'beras-price-modal',
      backdropDismiss: false
    });

    modal.onDidDismiss().then(async (result) => {
      if (result.data && result.data.selectedPrice) {
        this.hargaBeras = result.data.selectedPrice;
        this.onHargaBerasChange();
        await this.showToast(`Harga beras Rp ${this.hargaBeras.toLocaleString('id-ID')}/kg dipilih`, 'success');
      }
    });

    await modal.present();
  }

  /**
   * Show toast message
   */
  private async showToast(message: string, color: 'success' | 'danger' | 'warning' = 'success') {
    const toast = await this.toastController.create({
      message: message,
      duration: 3000,
      position: 'bottom',
      color: color
    });
    await toast.present();
  }

  // Submit calculation
  hitung() {
    if (this.paymentMethod === 'beras') {
      if (this.jumlahOrang === 0) {
        alert('Silakan isi jumlah orang terlebih dahulu');
        return;
      }
      alert(`Total Zakat Fitrah: ${this.totalBerasKg} kg beras`);
    } else if (this.paymentMethod === 'uang') {
      if (this.jumlahOrang === 0 || this.hargaBeras === 0) {
        alert('Silakan isi jumlah orang dan harga beras terlebih dahulu');
        return;
      }
      alert(`Total Zakat Fitrah: Rp. ${this.jumlahZakatUang.toLocaleString('id-ID')}`);
    }
  }
}
