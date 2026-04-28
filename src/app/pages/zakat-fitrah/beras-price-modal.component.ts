import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { BerasPriceData } from '../../services/beras-price.service';

@Component({
  selector: 'app-beras-price-modal',
  templateUrl: './beras-price-modal.component.html',
  styleUrls: ['./beras-price-modal.component.scss'],
  standalone: false
})
export class BerasPriceModalComponent implements OnInit {
  @Input() priceData: BerasPriceData[] = [];
  @Input() averagePrice: number = 0;
  
  selectedPrice: number | null = null;
  showCustomInput: boolean = false;
  customPrice: string = '';

  constructor(private modalController: ModalController) {}

  ngOnInit() {
    if (this.averagePrice > 0) {
      this.selectedPrice = this.averagePrice;
    }
  }

  /**
   * Pilih harga dari list
   */
  selectPrice(price: number) {
    this.selectedPrice = price;
    this.showCustomInput = false;
  }

  /**
   * Toggle custom price input
   */
  toggleCustomPrice() {
    this.showCustomInput = !this.showCustomInput;
    if (this.showCustomInput) {
      this.customPrice = this.selectedPrice?.toString() || '';
    }
  }

  /**
   * Simpan custom price
   */
  saveCustomPrice() {
    const price = parseInt(this.customPrice.replace(/[^0-9]/g, ''));
    if (!isNaN(price) && price > 0) {
      this.selectedPrice = price;
      this.showCustomInput = false;
    }
  }

  /**
   * Format angka ke Rupiah
   */
  formatRupiah(value: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  }

  /**
   * Konfirmasi dan tutup modal
   */
  confirm() {
    if (this.selectedPrice !== null) {
      this.modalController.dismiss({
        selectedPrice: this.selectedPrice
      });
    }
  }

  /**
   * Batal
   */
  cancel() {
    this.modalController.dismiss();
  }
}
