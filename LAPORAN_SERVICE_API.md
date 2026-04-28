# Quick Reference - LaporanService API

## Import
```typescript
import { LaporanService, Laporan } from 'src/app/services/laporan.service';
```

## Inject ke Component
```typescript
constructor(private laporanService: LaporanService) {}
```

---

## 📖 API Reference

### 1. GET Operations (Read Only)

#### Get All Laporan (Observable)
```typescript
this.laporanService.getAllLaporan().subscribe(laporan => {
  console.log(laporan);
});
```

#### Get All Laporan (Synchronous)
```typescript
const laporan = this.laporanService.getLaporanSync();
```

#### Get Laporan by ID
```typescript
const laporan = this.laporanService.getLaporanById(5);
if (laporan) {
  console.log(laporan.amount);
}
```

#### Get Laporan by Category
```typescript
const fitrah = this.laporanService.getLaporanByCategory('Fitrah');
const mal = this.laporanService.getLaporanByCategory('Mal');
const semua = this.laporanService.getLaporanByCategory('Semua');
```

#### Get Laporan by Status
```typescript
const selesai = this.laporanService.getLaporanByStatus('Selesai');
const pending = this.laporanService.getLaporanByStatus('Pending');
const diproses = this.laporanService.getLaporanByStatus('Diproses');
```

---

### 2. POST Operation (Create)

#### Add Laporan Baru
```typescript
const newLaporan = this.laporanService.addLaporan({
  type: 'Zakat Fitrah',
  category: 'Fitrah',
  amount: 2500000,
  date: '23 April 2026',
  status: 'Selesai',
  recipient: 'Keluarga Yatim',
  icon: 'gift-outline',
  description: 'Zakat Fitrah 1 KK',
  notes: 'Sudah diserahkan'
});

console.log(newLaporan.id); // Auto-generated ID
```

**Required Fields:**
- `type`: string (Zakat Fitrah, Zakat Maal, dll)
- `category`: string (Fitrah, Mal, Hewan, Profesi, dll)
- `amount`: number (Rupiah)
- `date`: string (format: "DD Bulan YYYY")
- `status`: string (Selesai, Pending, Diproses)
- `recipient`: string (Nama penerima)
- `icon`: string (Ionicons name)

**Optional Fields:**
- `description`: string
- `notes`: string

---

### 3. PUT Operation (Update)

#### Update Laporan Existing
```typescript
const updated = this.laporanService.updateLaporan(5, {
  amount: 3000000,
  status: 'Pending',
  notes: 'Menunggu verifikasi'
});

if (updated) {
  console.log('Update berhasil');
} else {
  console.log('Laporan tidak ditemukan');
}
```

**Catatan:**
- Hanya perlu pass field yang ingin diubah
- `id`, `createdAt` tidak bisa diubah
- `updatedAt` otomatis di-update

---

### 4. DELETE Operation (Delete)

#### Delete Single Laporan
```typescript
const success = this.laporanService.deleteLaporan(5);

if (success) {
  console.log('Delete berhasil');
} else {
  console.log('Laporan tidak ditemukan');
}
```

#### Bulk Delete Multiple Laporan
```typescript
const success = this.laporanService.bulkDeleteLaporan([1, 3, 5]);

if (success) {
  console.log('Semua laporan dihapus');
} else {
  console.log('Tidak ada yang dihapus');
}
```

---

## 🔢 Utility Methods

### Get Total Zakat
```typescript
const total = this.laporanService.getTotalZakat();
console.log(`Total Zakat: Rp ${total.toLocaleString('id-ID')}`);
```

### Get Total Zakat by Category
```typescript
const totalFitrah = this.laporanService.getTotalZakatByCategory('Fitrah');
const totalMaal = this.laporanService.getTotalZakatByCategory('Mal');
```

### Get Count Laporan
```typescript
const count = this.laporanService.getLaporanCount();
```

### Get Count by Category
```typescript
const countFitrah = this.laporanService.getLaporanCountByCategory('Fitrah');
```

### Get Category dari Type
```typescript
const category = this.laporanService.getCategoryFromType('Zakat Fitrah'); // 'Fitrah'
const category2 = this.laporanService.getCategoryFromType('Zakat Maal'); // 'Mal'
```

### Get Icon dari Type
```typescript
const icon = this.laporanService.getIconFromType('Zakat Fitrah'); // 'gift-outline'
const icon2 = this.laporanService.getIconFromType('Zakat Maal'); // 'wallet-outline'
```

### Clear All Data (Reset ke Default)
```typescript
this.laporanService.clearAll(); // Reset ke data default
```

---

## 📦 Type Definition

```typescript
interface Laporan {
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
```

---

## 🔄 Observable Pattern

### Subscribe to Changes
```typescript
this.laporanService.laporan$.subscribe(laporan => {
  console.log('Data berubah:', laporan);
  this.displayLaporan(laporan);
});
```

### With takeUntil Pattern (Best Practice)
```typescript
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

private destroy$ = new Subject<void>();

ngOnInit() {
  this.laporanService.getAllLaporan()
    .pipe(takeUntil(this.destroy$))
    .subscribe(laporan => {
      this.laporan = laporan;
    });
}

ngOnDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}
```

---

## 💾 localStorage Details

### Raw Data Format
```typescript
// Key: 'zakat_laporan_db'
// Value (JSON):
[
  {
    "id": 1,
    "date": "23 April 2026",
    "type": "Zakat Fitrah",
    "category": "Fitrah",
    "amount": 2500000,
    "status": "Selesai",
    "recipient": "Keluarga Yatim",
    "icon": "gift-outline",
    "description": "Zakat Fitrah 1 KK",
    "notes": "Sudah diserahkan",
    "createdAt": "2026-04-23T10:30:00.000Z",
    "updatedAt": "2026-04-23T10:30:00.000Z"
  },
  // ... more laporan
]
```

### Direct Access (Browser Console)
```javascript
// Get data
const laporan = JSON.parse(localStorage.getItem('zakat_laporan_db'));

// Modify manually (not recommended)
localStorage.setItem('zakat_laporan_db', JSON.stringify(newData));

// Clear
localStorage.removeItem('zakat_laporan_db');
```

---

## ⚠️ Error Handling

### Safe Update
```typescript
const result = this.laporanService.updateLaporan(999, { amount: 0 });
if (!result) {
  // Handle error: Laporan not found
  console.error('Laporan dengan ID 999 tidak ditemukan');
}
```

### Safe Delete
```typescript
const success = this.laporanService.deleteLaporan(999);
if (!success) {
  // Handle error: Laporan not found
  console.error('Laporan dengan ID 999 tidak ditemukan');
}
```

---

## 📋 Complete Example

```typescript
import { Component, OnInit, OnDestroy } from '@angular/core';
import { LaporanService, Laporan } from 'src/app/services/laporan.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-example',
  templateUrl: './example.component.html'
})
export class ExampleComponent implements OnInit, OnDestroy {
  laporan: Laporan[] = [];
  totalZakat = 0;
  private destroy$ = new Subject<void>();

  constructor(private laporanService: LaporanService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.laporanService.getAllLaporan()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.laporan = data;
        this.totalZakat = this.laporanService.getTotalZakat();
      });
  }

  addNew() {
    this.laporanService.addLaporan({
      type: 'Zakat Fitrah',
      category: 'Fitrah',
      amount: 2500000,
      date: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }),
      status: 'Selesai',
      recipient: 'Penerima',
      icon: 'gift-outline'
    });
  }

  updateItem(id: number) {
    this.laporanService.updateLaporan(id, {
      amount: 3000000,
      status: 'Pending'
    });
  }

  deleteItem(id: number) {
    this.laporanService.deleteLaporan(id);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
```

---

## 🎯 Common Use Cases

### 1. Filter & Display
```typescript
// Get laporan by category
const fitrah = this.laporanService.getLaporanByCategory('Fitrah');

// Display in template
// <ion-card *ngFor="let item of fitrah">
```

### 2. Statistics
```typescript
const stats = {
  total: this.laporanService.getTotalZakat(),
  countFitrah: this.laporanService.getLaporanCountByCategory('Fitrah'),
  countMaal: this.laporanService.getLaporanCountByCategory('Mal'),
  totalFitrah: this.laporanService.getTotalZakatByCategory('Fitrah'),
  totalMaal: this.laporanService.getTotalZakatByCategory('Mal')
};
```

### 3. Form Processing
```typescript
// Add from form
const formData = this.form.value;
this.laporanService.addLaporan({
  ...formData,
  category: this.laporanService.getCategoryFromType(formData.type),
  icon: this.laporanService.getIconFromType(formData.type)
});
```

### 4. Real-time Updates
```typescript
// Component A adds
this.laporanService.addLaporan({...});

// Component B auto-updates via subscription
this.laporanService.laporan$.subscribe(data => {
  // Component B data automatically updated
});
```

---

## 🔗 Related Files

- **Service:** `src/app/services/laporan.service.ts`
- **Component:** `src/app/pages/laporan/laporan.page.ts`
- **HTML:** `src/app/pages/laporan/laporan.page.html`
- **Styles:** `src/app/pages/laporan/laporan.page.scss`
- **Documentation:** `NO_AUTH_SETUP.md`

---

**Version:** 1.0
**Last Updated:** 23 April 2026
