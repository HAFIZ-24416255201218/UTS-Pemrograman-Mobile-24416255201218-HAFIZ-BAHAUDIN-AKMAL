import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'id' | 'en' | 'ar';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguage = new BehaviorSubject<Language>(this.getDefaultLanguage());
  language$ = this.currentLanguage.asObservable();

  private translations: { [key in Language]: { [key: string]: string | { [key: string]: string } } } = {
    id: {},
    en: {},
    ar: {}
  };

  private languageLabels = {
    id: 'Bahasa Indonesia',
    en: 'English',
    ar: 'العربية'
  };

  constructor() {
    this.loadTranslations();
  }

  private getDefaultLanguage(): Language {
    const saved = localStorage.getItem('language') as Language;
    if (saved && ['id', 'en', 'ar'].includes(saved)) {
      return saved;
    }
    return 'id';
  }

  private loadTranslations(): void {
    // Import translations (akan diisi dengan data lengkap)
    this.translations = {
      id: {
        // Home
        'home.title': 'HITUNG ZAKAT',
        'home.subtitle': 'Budinz.com',
        'home.greeting': 'Assalamu\'alaikum',
        'home.welcome': 'Selamat datang di ZakatPintar',
        
        // Menu
        'menu.zakat': 'ZAKAT',
        'menu.zakat_desc': 'Hitung zakat dengan mudah',
        'menu.belajar': 'BELAJAR',
        'menu.belajar_desc': 'Ilmu zakat dan hukum',
        'menu.tata_cara': 'TATA CARA',
        'menu.tata_cara_desc': 'Cara melakukan zakat',
        'menu.dalil': 'DALIL',
        'menu.dalil_desc': 'Ayat dan hadits zakat',
        'menu.laporan': 'LAPORAN',
        'menu.laporan_desc': 'Daftar transaksi zakat',
        'menu.pengaturan': 'Pengaturan',
        'menu.pengaturan_desc': 'Pengaturan aplikasi',
        
        // Settings
        'settings.title': 'Pengaturan',
        'settings.profile': 'Profil',
        'settings.login': 'Masuk',
        'settings.register': 'Daftar',
        'settings.display': 'Tampilan',
        'settings.dark_mode': 'Mode Gelap',
        'settings.dark_mode_desc': 'Gunakan tema gelap',
        'settings.language': 'Bahasa',
        'settings.others': 'Lainnya',
        'settings.about': 'Tentang Aplikasi',
        'settings.privacy': 'Kebijakan Privasi',
        'settings.help': 'Pusat Bantuan',
        'settings.logout': 'Keluar',
        
        // Messages
        'message.dark_mode_on': 'Mode gelap diaktifkan',
        'message.dark_mode_off': 'Mode gelap dinonaktifkan',
        'message.language_changed': 'Bahasa diubah ke',
        'message.about_app': 'ZakatPintar v1.0.0\nAplikasi Kalkulator Zakat',
      },
      en: {
        // Home
        'home.title': 'CALCULATE ZAKAT',
        'home.subtitle': 'Budinz.com',
        'home.greeting': 'Greetings',
        'home.welcome': 'Welcome to ZakatPintar',
        
        // Menu
        'menu.zakat': 'ZAKAT',
        'menu.zakat_desc': 'Calculate zakat easily',
        'menu.belajar': 'LEARN',
        'menu.belajar_desc': 'Islamic knowledge on zakat',
        'menu.tata_cara': 'HOW TO',
        'menu.tata_cara_desc': 'How to pay zakat',
        'menu.dalil': 'VERSES',
        'menu.dalil_desc': 'Quranic verses and hadith',
        'menu.laporan': 'REPORT',
        'menu.laporan_desc': 'Zakat transaction history',
        'menu.pengaturan': 'Settings',
        'menu.pengaturan_desc': 'App settings',
        
        // Settings
        'settings.title': 'Settings',
        'settings.profile': 'Profile',
        'settings.login': 'Login',
        'settings.register': 'Sign Up',
        'settings.display': 'Display',
        'settings.dark_mode': 'Dark Mode',
        'settings.dark_mode_desc': 'Use dark theme',
        'settings.language': 'Language',
        'settings.others': 'Others',
        'settings.about': 'About App',
        'settings.privacy': 'Privacy Policy',
        'settings.help': 'Help Center',
        'settings.logout': 'Logout',
        
        // Messages
        'message.dark_mode_on': 'Dark mode enabled',
        'message.dark_mode_off': 'Dark mode disabled',
        'message.language_changed': 'Language changed to',
        'message.about_app': 'ZakatPintar v1.0.0\nZakat Calculator App',
      },
      ar: {
        // Home
        'home.title': 'حساب الزكاة',
        'home.subtitle': 'Budinz.com',
        'home.greeting': 'السلام عليكم ورحمة الله وبركاته',
        'home.welcome': 'أهلا وسهلا بك في تطبيق حاسبة الزكاة الذكية',
        
        // Menu
        'menu.zakat': 'زكاة',
        'menu.zakat_desc': 'احسب الزكاة بسهولة',
        'menu.belajar': 'تعلم',
        'menu.belajar_desc': 'تعليم أحكام الزكاة',
        'menu.tata_cara': 'كيفية',
        'menu.tata_cara_desc': 'كيفية إخراج الزكاة',
        'menu.dalil': 'الأدلة',
        'menu.dalil_desc': 'آيات وأحاديث الزكاة',
        'menu.laporan': 'التقرير',
        'menu.laporan_desc': 'سجل معاملات الزكاة',
        'menu.pengaturan': 'الإعدادات',
        'menu.pengaturan_desc': 'إعدادات التطبيق',
        
        // Settings
        'settings.title': 'الإعدادات',
        'settings.profile': 'الملف الشخصي',
        'settings.login': 'تسجيل الدخول',
        'settings.register': 'إنشاء حساب',
        'settings.display': 'العرض',
        'settings.dark_mode': 'الوضع الداكن',
        'settings.dark_mode_desc': 'استخدام المظهر الداكن',
        'settings.language': 'اللغة',
        'settings.others': 'آخرى',
        'settings.about': 'حول التطبيق',
        'settings.privacy': 'سياسة الخصوصية',
        'settings.help': 'مركز المساعدة',
        'settings.logout': 'تسجيل الخروج',
        
        // Messages
        'message.dark_mode_on': 'تم تفعيل الوضع الداكن',
        'message.dark_mode_off': 'تم إيقاف الوضع الداكن',
        'message.language_changed': 'تم تغيير اللغة إلى',
        'message.about_app': 'ZakatPintar v1.0.0\nتطبيق حاسبة الزكاة',
      }
    };
  }

  getCurrentLanguage(): Language {
    return this.currentLanguage.value;
  }

  setLanguage(language: Language): void {
    if (['id', 'en', 'ar'].includes(language)) {
      this.currentLanguage.next(language);
      localStorage.setItem('language', language);
      
      // Set text direction for Arabic
      if (language === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
      } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', language);
      }
    }
  }

  getTranslation(key: string): string {
    const currentLang = this.currentLanguage.value;
    const translation = this.translations[currentLang][key];
    
    if (!translation) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
    
    return typeof translation === 'string' ? translation : key;
  }

  translate(key: string): string {
    return this.getTranslation(key);
  }

  getLanguageLabel(lang: Language): string {
    return this.languageLabels[lang];
  }

  getAllLanguages() {
    return [
      { value: 'id' as Language, label: this.languageLabels.id },
      { value: 'en' as Language, label: this.languageLabels.en },
      { value: 'ar' as Language, label: this.languageLabels.ar }
    ];
  }
}
