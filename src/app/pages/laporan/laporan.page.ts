import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { LaporanService, Laporan } from 'src/app/services/laporan.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

interface LaporanItem extends Laporan {}

@Component({
  selector: 'app-laporan',
  templateUrl: './laporan.page.html',
  styleUrls: ['./laporan.page.scss'],
  standalone: false,
})
export class LaporanPage implements OnInit, OnDestroy {

  laporan: LaporanItem[] = [];
  selectedFilter: string = 'Semua';
  filters = ['Semua', 'Fitrah', 'Mal', 'Hewan', 'Profesi', 'Pertanian', 'Harta'];
  selectedItem: LaporanItem | null = null;
  isModalOpen = false;
  isAddModalOpen = false;
  isEditMode = false;

  // Form untuk edit/add
  formData = {
    type: '',
    amount: 0,
    date: '',
    status: 'Selesai',
    recipient: '',
    description: '',
    notes: ''
  };

  newZakatForm = {
    type: '',
    amount: 0,
    date: '',
    status: 'Selesai',
    recipient: '',
    description: '',
    notes: '',
    icon: 'wallet-outline'
  };

  statusOptions = ['Selesai', 'Pending', 'Diproses'];
  zakahTypes = ['Zakat Fitrah', 'Zakat Maal', 'Zakat Hewan Ternak', 'Zakat Profesi', 'Zakat Pertanian', 'Zakat Emas', 'Zakat Perak', 'Zakat Tabungan', 'Zakat Perdagangan', 'Zakat Investasi', 'Zakat Rikaz', 'Zakat Lainnya'];

  private destroy$ = new Subject<void>();

  get totalZakat() {
    return this.getFilteredLaporan().reduce((sum, item) => sum + item.amount, 0);
  }

  get laporanCount() {
    return this.getFilteredLaporan().length;
  }

  constructor(
    private router: Router,
    private toastController: ToastController,
    private laporanService: LaporanService
  ) {}

  ngOnInit() {
    this.loadLaporanData();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Load data dari service
   */
  private loadLaporanData(): void {
    this.laporanService.getAllLaporan()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.laporan = data as LaporanItem[];
      });
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  filterByCategory(filter: string) {
    this.selectedFilter = filter;
  }

  getFilteredLaporan() {
    if (this.selectedFilter === 'Semua') {
      return this.laporan;
    }
    return this.laporan.filter(item => item.category === this.selectedFilter);
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);
  }

  formatDate(dateString: string): string {
    return dateString;
  }

  isFilterSelected(filter: string): boolean {
    return this.selectedFilter === filter;
  }

  openDetail(item: LaporanItem) {
    this.selectedItem = { ...item };
    this.formData = {
      type: item.type,
      amount: item.amount,
      date: item.date,
      status: item.status,
      recipient: item.recipient,
      description: item.description || '',
      notes: item.notes || ''
    };
    this.isEditMode = false;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.isEditMode = false;
    this.selectedItem = null;
    this.formData = {
      type: '',
      amount: 0,
      date: '',
      status: 'Selesai',
      recipient: '',
      description: '',
      notes: ''
    };
  }

  toggleEditMode() {
    this.isEditMode = !this.isEditMode;
  }

  saveChanges() {
    if (!this.formData.type || !this.formData.date || !this.formData.recipient) {
      this.showToast('Mohon isi semua field yang diperlukan!');
      return;
    }

    if (this.selectedItem) {
      // Update di service (akan otomatis tersimpan ke localStorage)
      const updated = this.laporanService.updateLaporan(this.selectedItem.id, {
        type: this.formData.type,
        amount: this.formData.amount,
        date: this.formData.date,
        status: this.formData.status,
        recipient: this.formData.recipient,
        description: this.formData.description,
        notes: this.formData.notes,
        category: this.laporanService.getCategoryFromType(this.formData.type),
        icon: this.laporanService.getIconFromType(this.formData.type)
      });

      if (updated) {
        this.showToast('Data zakat berhasil diperbarui!');
        this.isEditMode = false;
        // Data akan otomatis reload dari service
      } else {
        this.showToast('Gagal memperbarui data zakat!');
      }
    }
  }

  deleteItem(item: LaporanItem) {
    const deleted = this.laporanService.deleteLaporan(item.id);
    if (deleted) {
      this.showToast('Laporan zakat berhasil dihapus!');
      this.closeModal();
      // Data akan otomatis reload dari service
    } else {
      this.showToast('Gagal menghapus laporan zakat!');
    }
  }

  openAddModal() {
    // Format date to DD Mon YYYY (e.g., 15 April 2026)
    const today = new Date();
    const dateStr = today.toLocaleDateString('id-ID', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    });

    this.newZakatForm = {
      type: '',
      amount: 0,
      date: dateStr,
      status: 'Selesai',
      recipient: '',
      description: '',
      notes: '',
      icon: 'wallet-outline'
    };
    this.isAddModalOpen = true;
  }

  closeAddModal() {
    this.isAddModalOpen = false;
    this.newZakatForm = {
      type: '',
      amount: 0,
      date: '',
      status: 'Selesai',
      recipient: '',
      description: '',
      notes: '',
      icon: 'wallet-outline'
    };
  }

  addNewZakat() {
    if (!this.newZakatForm.type || !this.newZakatForm.date || !this.newZakatForm.recipient) {
      this.showToast('Mohon isi semua field yang diperlukan!');
      return;
    }

    if (this.newZakatForm.amount <= 0) {
      this.showToast('Jumlah zakat harus lebih dari 0!');
      return;
    }

    // Gunakan service untuk tambah data
    const category = this.laporanService.getCategoryFromType(this.newZakatForm.type);
    const icon = this.laporanService.getIconFromType(this.newZakatForm.type);

    this.laporanService.addLaporan({
      type: this.newZakatForm.type,
      category: category,
      amount: this.newZakatForm.amount,
      date: this.newZakatForm.date,
      status: this.newZakatForm.status,
      recipient: this.newZakatForm.recipient,
      icon: icon,
      description: this.newZakatForm.description,
      notes: this.newZakatForm.notes
    });

    this.showToast('Zakat baru berhasil ditambahkan!');
    this.closeAddModal();
    // Data akan otomatis reload dari service
  }

  private async showToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      position: 'bottom'
    });
    await toast.present();
  }
}
