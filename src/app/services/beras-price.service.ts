import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface BerasPriceData {
  tahun: number;
  bulan: string;
  harga: number;
  wilayah?: string;
}

export interface BerasPriceResponse {
  data: BerasPriceData[];
  average: number;
  lastUpdated: string;
  success: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class BerasPriceService {
  // BPS WebAPI endpoint untuk harga beras
  // var/295 = Rata-rata Harga Beras di Tingkat Perdagangan Besar
  // th/126 = Tahun 126 (API parameter)
  private readonly BPS_API_URL = 'https://webapi.bps.go.id/v1/api/list/model/data/lang/ind/domain/0000/var/295/th/126/key/WebAPI_KEY';

  // Cache untuk mengurangi jumlah request
  private priceCache: BerasPriceResponse | null = null;
  private lastFetchTime: number = 0;
  private readonly CACHE_DURATION = 3600000; // 1 jam dalam milliseconds

  // Fallback/default price
  private readonly DEFAULT_PRICE = 14282;

  constructor(private http: HttpClient) {}

  /**
   * Mengambil harga beras terbaru dari API BPS
   * @returns Observable berisi data harga beras
   */
  getBerasPrice(): Observable<BerasPriceResponse> {
    // Gunakan cache jika masih valid
    const now = Date.now();
    if (this.priceCache && (now - this.lastFetchTime) < this.CACHE_DURATION) {
      return of(this.priceCache);
    }

    // Fetch data dari BPS WebAPI
    return this.http.get<any>(this.BPS_API_URL).pipe(
      map(response => this.parseBerasPriceResponse(response)),
      catchError(error => {
        console.error('Error fetching BPS beras prices:', error);
        return of(this.getDefaultPrices());
      })
    );
  }

  /**
   * Parse response dari BPS WebAPI
   * @param response Response dari BPS API
   * @returns Object berisi data harga beras
   */
  private parseBerasPriceResponse(response: any): BerasPriceResponse {
    try {
      let berasPrices: BerasPriceData[] = [];
      let average = this.DEFAULT_PRICE;

      // BPS WebAPI response format
      if (response.data && Array.isArray(response.data)) {
        // Extract dan parse data dari response
        berasPrices = response.data
          .map((item: any) => {
            // Handle berbagai format data dari BPS
            const hargaStr = item.val || item.nilai || item.harga || '0';
            const harga = this.parsePrice(hargaStr);
            
            return {
              tahun: item.tahun || new Date().getFullYear(),
              bulan: item.bulan || item.nama_bulan || '-',
              harga: harga,
              wilayah: item.wilayah || item.nama_wilayah || 'Indonesia'
            };
          })
          .filter((item: BerasPriceData) => item.harga > 0);

        // Hitung rata-rata harga
        if (berasPrices.length > 0) {
          const total = berasPrices.reduce((sum, item) => sum + item.harga, 0);
          average = Math.round(total / berasPrices.length);
        }
      } else if (response.datakos && Array.isArray(response.datakos)) {
        // Format alternatif dari BPS
        berasPrices = this.parseAlternateFormat(response.datakos);
        if (berasPrices.length > 0) {
          const total = berasPrices.reduce((sum, item) => sum + item.harga, 0);
          average = Math.round(total / berasPrices.length);
        }
      }

      const result: BerasPriceResponse = {
        data: berasPrices.length > 0 ? berasPrices : [this.getDefaultData()],
        average: average,
        lastUpdated: new Date().toISOString(),
        success: berasPrices.length > 0
      };

      // Cache hasil
      this.priceCache = result;
      this.lastFetchTime = Date.now();

      return result;
    } catch (error) {
      console.error('Error parsing BPS beras response:', error);
      return this.getDefaultPrices();
    }
  }

  /**
   * Parse format alternatif dari BPS API
   * @param data Array data dari BPS
   * @returns Array of BerasPriceData
   */
  private parseAlternateFormat(data: any[]): BerasPriceData[] {
    const prices: BerasPriceData[] = [];

    try {
      data.forEach((item: any) => {
        if (item) {
          const harga = this.parsePrice(item.val || item.nilai || item.value || '0');
          if (harga > 0) {
            prices.push({
              tahun: item.tahun || new Date().getFullYear(),
              bulan: item.bulan || item.nama_bulan || '-',
              harga: harga,
              wilayah: item.wilayah || 'Indonesia'
            });
          }
        }
      });
    } catch (error) {
      console.error('Error parsing alternate format:', error);
    }

    return prices;
  }

  /**
   * Parse harga dari string
   * @param priceString String harga
   * @returns Harga dalam format number
   */
  private parsePrice(priceString: string): number {
    try {
      if (!priceString) return 0;
      
      // Convert to string jika belum
      let cleaned = String(priceString);
      
      // Hapus semua titik dan koma yang mungkin ada (pemisah ribuan)
      cleaned = cleaned.replace(/\./g, '').replace(/,/g, '');
      
      // Ambil hanya angka
      cleaned = cleaned.replace(/[^0-9]/g, '');
      
      return parseInt(cleaned, 10) || 0;
    } catch (error) {
      console.error('Error parsing price:', error);
      return 0;
    }
  }

  /**
   * Get default data item
   */
  private getDefaultData(): BerasPriceData {
    return {
      tahun: new Date().getFullYear(),
      bulan: new Date().toLocaleString('id-ID', { month: 'long' }),
      harga: this.DEFAULT_PRICE,
      wilayah: 'Rata-rata Indonesia'
    };
  }

  /**
   * Harga default jika gagal fetch dari API
   * @returns Default prices response
   */
  private getDefaultPrices(): BerasPriceResponse {
    return {
      data: [this.getDefaultData()],
      average: this.DEFAULT_PRICE,
      lastUpdated: new Date().toISOString(),
      success: false
    };
  }

  /**
   * Ambil harga rata-rata beras nasional
   * @returns Average price of rice in Rp per kg
   */
  getAverageBerasPrice(): Observable<number> {
    return this.getBerasPrice().pipe(
      map(response => response.average)
    );
  }

  /**
   * Clear cache (untuk force refresh)
   */
  clearCache(): void {
    this.priceCache = null;
    this.lastFetchTime = 0;
  }
}
