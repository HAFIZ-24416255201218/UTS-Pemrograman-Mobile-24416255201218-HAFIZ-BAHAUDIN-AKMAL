import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Profile, RegisterProfileInput, UpdateProfileInput, ProfileResponse } from '../models/profile.model';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private readonly PROFILE_STORAGE_KEY = 'userProfile';
  private readonly PROFILES_STORAGE_KEY = 'allProfiles';
  private readonly PROFILE_ID_COUNTER_KEY = 'profileIdCounter';

  private currentProfileSubject: BehaviorSubject<Profile | null>;
  public currentProfile$: Observable<Profile | null>;

  private allProfilesSubject: BehaviorSubject<Profile[]>;
  public allProfiles$: Observable<Profile[]>;

  constructor() {
    // Inisialisasi BehaviorSubject dengan data dari localStorage
    this.currentProfileSubject = new BehaviorSubject<Profile | null>(
      this.getFromStorage(this.PROFILE_STORAGE_KEY)
    );
    this.currentProfile$ = this.currentProfileSubject.asObservable();

    this.allProfilesSubject = new BehaviorSubject<Profile[]>(
      this.getAllFromStorage(this.PROFILES_STORAGE_KEY)
    );
    this.allProfiles$ = this.allProfilesSubject.asObservable();
  }

  /**
   * Getter untuk profil saat ini
   */
  public get currentProfile(): Profile | null {
    return this.currentProfileSubject.value;
  }

  /**
   * Getter untuk semua profil
   */
  public get allProfiles(): Profile[] {
    return this.allProfilesSubject.value;
  }

  /**
   * Register pengguna baru dengan membuat profil
   * @param input Data input untuk registrasi
   */
  registerProfile(input: RegisterProfileInput): Observable<ProfileResponse> {
    return new Observable(observer => {
      try {
        // Cek apakah email sudah terdaftar
        const existingProfile = this.allProfiles.find(p => p.email === input.email);
        if (existingProfile) {
          observer.next({
            success: false,
            message: 'Email sudah terdaftar!'
          });
          observer.complete();
          return;
        }

        // Buat profil baru
        const newProfile: Profile = {
          id: this.generateProfileId(),
          userId: this.generateUserId(),
          fullName: input.fullName,
          email: input.email,
          phone: input.phone,
          createdAt: new Date(),
          updatedAt: new Date()
        };

        // Simpan profil
        this.saveProfile(newProfile);

        observer.next({
          success: true,
          data: newProfile,
          message: 'Registrasi berhasil!'
        });
        observer.complete();
      } catch (error: any) {
        observer.next({
          success: false,
          error: error.message || 'Terjadi kesalahan saat registrasi'
        });
        observer.complete();
      }
    });
  }

  /**
   * Ambil profil berdasarkan ID
   */
  getProfileById(id: string): Profile | null {
    const profiles = this.allProfiles;
    return profiles.find(p => p.id === id) || null;
  }

  /**
   * Ambil profil berdasarkan email
   */
  getProfileByEmail(email: string): Profile | null {
    const profiles = this.allProfiles;
    return profiles.find(p => p.email === email) || null;
  }

  /**
   * Ambil profil saat ini
   */
  getCurrentProfile(): Profile | null {
    return this.currentProfile;
  }

  /**
   * Update profil
   * @param id ID profil yang akan diupdate
   * @param input Data input update
   */
  updateProfile(id: string, input: UpdateProfileInput): Observable<ProfileResponse> {
    return new Observable(observer => {
      try {
        const profile = this.getProfileById(id);
        if (!profile) {
          observer.next({
            success: false,
            message: 'Profil tidak ditemukan!'
          });
          observer.complete();
          return;
        }

        // Update data profil
        const updatedProfile: Profile = {
          ...profile,
          ...input,
          updatedAt: new Date()
        };

        // Simpan perubahan
        this.saveProfile(updatedProfile);

        observer.next({
          success: true,
          data: updatedProfile,
          message: 'Profil berhasil diperbarui!'
        });
        observer.complete();
      } catch (error: any) {
        observer.next({
          success: false,
          error: error.message || 'Terjadi kesalahan saat mengupdate profil'
        });
        observer.complete();
      }
    });
  }

  /**
   * Update profil saat ini
   */
  updateCurrentProfile(input: UpdateProfileInput): Observable<ProfileResponse> {
    const currentProfile = this.currentProfile;
    if (!currentProfile || !currentProfile.id) {
      return new Observable(observer => {
        observer.next({
          success: false,
          message: 'Tidak ada profil yang aktif'
        });
        observer.complete();
      });
    }
    return this.updateProfile(currentProfile.id, input);
  }

  /**
   * Hapus profil
   * @param id ID profil yang akan dihapus
   */
  deleteProfile(id: string): Observable<ProfileResponse> {
    return new Observable(observer => {
      try {
        const profiles = this.allProfiles;
        const filteredProfiles = profiles.filter(p => p.id !== id);

        if (profiles.length === filteredProfiles.length) {
          observer.next({
            success: false,
            message: 'Profil tidak ditemukan!'
          });
          observer.complete();
          return;
        }

        // Simpan kembali profil tanpa yang dihapus
        localStorage.setItem(this.PROFILES_STORAGE_KEY, JSON.stringify(filteredProfiles));
        this.allProfilesSubject.next(filteredProfiles);

        // Jika profil yang dihapus adalah profil saat ini, bersihkan
        if (this.currentProfile?.id === id) {
          localStorage.removeItem(this.PROFILE_STORAGE_KEY);
          this.currentProfileSubject.next(null);
        }

        observer.next({
          success: true,
          message: 'Profil berhasil dihapus!'
        });
        observer.complete();
      } catch (error: any) {
        observer.next({
          success: false,
          error: error.message || 'Terjadi kesalahan saat menghapus profil'
        });
        observer.complete();
      }
    });
  }

  /**
   * Set profil sebagai profil saat ini
   */
  setCurrentProfile(profile: Profile): void {
    this.currentProfileSubject.next(profile);
    localStorage.setItem(this.PROFILE_STORAGE_KEY, JSON.stringify(profile));
  }

  /**
   * Ambil semua profil
   */
  getAllProfiles(): Profile[] {
    return this.allProfiles;
  }

  /**
   * Login dengan email (simulasi)
   * Dalam implementasi nyata, ini akan melakukan API call ke backend
   */
  loginWithEmail(email: string): Observable<ProfileResponse> {
    return new Observable(observer => {
      try {
        const profile = this.getProfileByEmail(email);
        if (!profile) {
          observer.next({
            success: false,
            message: 'Email tidak ditemukan!'
          });
          observer.complete();
          return;
        }

        this.setCurrentProfile(profile);
        observer.next({
          success: true,
          data: profile,
          message: 'Login berhasil!'
        });
        observer.complete();
      } catch (error: any) {
        observer.next({
          success: false,
          error: error.message || 'Terjadi kesalahan saat login'
        });
        observer.complete();
      }
    });
  }

  /**
   * Logout
   */
  logout(): void {
    localStorage.removeItem(this.PROFILE_STORAGE_KEY);
    this.currentProfileSubject.next(null);
  }

  /**
   * Private Helper Methods
   */

  /**
   * Simpan profil ke storage
   */
  private saveProfile(profile: Profile): void {
    const profiles = this.allProfiles;
    const existingIndex = profiles.findIndex(p => p.id === profile.id);

    if (existingIndex > -1) {
      profiles[existingIndex] = profile;
    } else {
      profiles.push(profile);
    }

    localStorage.setItem(this.PROFILES_STORAGE_KEY, JSON.stringify(profiles));
    this.allProfilesSubject.next(profiles);

    // Update current profile jika ini adalah profil yang aktif
    if (this.currentProfile?.id === profile.id) {
      this.currentProfileSubject.next(profile);
      localStorage.setItem(this.PROFILE_STORAGE_KEY, JSON.stringify(profile));
    }
  }

  /**
   * Ambil data dari localStorage
   */
  private getFromStorage(key: string): Profile | null {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error(`Error retrieving ${key} from storage:`, error);
      return null;
    }
  }

  /**
   * Ambil semua data dari localStorage
   */
  private getAllFromStorage(key: string): Profile[] {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error(`Error retrieving ${key} from storage:`, error);
      return [];
    }
  }

  /**
   * Generate ID untuk profil
   */
  private generateProfileId(): string {
    const counter = localStorage.getItem(this.PROFILE_ID_COUNTER_KEY);
    const nextId = (parseInt(counter || '0', 10) + 1).toString();
    localStorage.setItem(this.PROFILE_ID_COUNTER_KEY, nextId);
    return `profile_${nextId}`;
  }

  /**
   * Generate ID untuk user
   */
  private generateUserId(): string {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Clear semua data (untuk testing)
   */
  clearAllData(): void {
    localStorage.removeItem(this.PROFILE_STORAGE_KEY);
    localStorage.removeItem(this.PROFILES_STORAGE_KEY);
    localStorage.removeItem(this.PROFILE_ID_COUNTER_KEY);
    this.currentProfileSubject.next(null);
    this.allProfilesSubject.next([]);
  }
}
