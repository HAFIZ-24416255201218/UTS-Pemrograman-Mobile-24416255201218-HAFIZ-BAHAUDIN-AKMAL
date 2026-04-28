import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface LogamMuliaResponse {
  amasPerGram: number;
  perakPerGram: number;
  lastUpdated: string;
}

@Injectable({
  providedIn: 'root'
})
export class LogamMuliaService {
  private readonly LOGAM_MULIA_URL = 'https://www.logammulia.com/id/harga-emas-hari-ini';
  private readonly CORS_PROXY = 'https://cors-anywhere.herokuapp.com/';
  
  // Cache untuk mengurangi jumlah request
  private priceCache: LogamMuliaResponse | null = null;
  private lastFetchTime: number = 0;
  private readonly CACHE_DURATION = 3600000; // 1 jam dalam milliseconds

  constructor(private http: HttpClient) {}

  /**
   * Mengambil harga emas dan perak dari logammulia.com
   * @returns Observable berisi harga emas dan perak per gram
   */
  getLogamMuliaPrice(): Observable<LogamMuliaResponse> {
    // Gunakan cache jika masih valid
    const now = Date.now();
    if (this.priceCache && (now - this.lastFetchTime) < this.CACHE_DURATION) {
      return of(this.priceCache);
    }

    // Fetch data dari website
    return this.http.get(this.LOGAM_MULIA_URL, { responseType: 'text' }).pipe(
      map(html => this.parseLogamMuliaHTML(html)),
      catchError(error => {
        console.error('Error fetching logammulia prices:', error);
        // Return harga default jika gagal
        return of(this.getDefaultPrices());
      })
    );
  }

  /**
   * Parse HTML dari logammulia.com untuk mengambil harga
   * @param html HTML content dari website
   * @returns Object berisi harga emas dan perak per gram
   */
  private parseLogamMuliaHTML(html: string): LogamMuliaResponse {
    try {
      // Parse harga emas batangan 1 gram (Harga Dasar)
      // Cari pattern: "1 gr" dan ambil harga di baris itu
      const amasMatch = html.match(/1\s+gr\s*\|\s*([0-9.]+(?:\.[0-9]+)*)\s*\|/);
      const amasPerGram = amasMatch ? this.parsePrice(amasMatch[1]) : 0;

      // Parse harga perak murni 250 gr dan hitung per gram
      const perakMatch = html.match(/250\s+gr\s*\|\s*([0-9.]+(?:\.[0-9]+)*)\s*\|/);
      const perakPerGram = perakMatch ? this.parsePrice(perakMatch[1]) / 250 : 0;

      const result: LogamMuliaResponse = {
        amasPerGram: Math.round(amasPerGram),
        perakPerGram: Math.round(perakPerGram),
        lastUpdated: new Date().toISOString()
      };

      // Cache hasil
      this.priceCache = result;
      this.lastFetchTime = Date.now();

      return result;
    } catch (error) {
      console.error('Error parsing logammulia HTML:', error);
      return this.getDefaultPrices();
    }
  }

  /**
   * Parse harga dari string (menghapus titik pemisah ribuan)
   * @param priceString String harga dari HTML
   * @returns Harga dalam format number
   */
  private parsePrice(priceString: string): number {
    // Hapus semua titik (pemisah ribuan Indonesia)
    const cleanedPrice = priceString.replace(/\./g, '');
    return parseInt(cleanedPrice, 10);
  }

  /**
   * Harga default jika gagal fetch dari website
   * @returns Default prices
   */
  private getDefaultPrices(): LogamMuliaResponse {
    return {
      amasPerGram: 2818000, // Harga rata-rata emas per gram (1 gram dari logammulia)
      perakPerGram: 48660, // Harga perak per gram (250gr = 12,162,500)
      lastUpdated: new Date().toISOString()
    };
  }

  /**
   * Fetch dengan metode alternatif menggunakan CORS proxy
   * (Jika metode utama tidak bekerja)
   */
  getLogamMuliaPriceWithProxy(): Observable<LogamMuliaResponse> {
    return this.http.get(this.CORS_PROXY + this.LOGAM_MULIA_URL, { 
      responseType: 'text' 
    }).pipe(
      map(html => this.parseLogamMuliaHTML(html)),
      catchError(error => {
        console.error('Error fetching with proxy:', error);
        return of(this.getDefaultPrices());
      })
    );
  }

  /**
   * Clear cache untuk force refresh
   */
  clearCache(): void {
    this.priceCache = null;
    this.lastFetchTime = 0;
  }
}
