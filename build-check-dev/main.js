(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["main"],{

/***/ 4114
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppRoutingModule: () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;



const routes = [{
  path: 'home',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_home_home_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./home/home.module */ 5055)).then(m => m.HomePageModule)
}, {
  path: 'kalkulator',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_kalkulator_kalkulator_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/kalkulator/kalkulator.module */ 2224)).then(m => m.KalkulatorPageModule)
}, {
  path: 'zakat-fitrah',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_zakat-fitrah_zakat-fitrah_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-fitrah/zakat-fitrah.module */ 3412)).then(m => m.ZakatFitrahPageModule)
}, {
  path: 'zakat-tabungan',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_zakat-tabungan_zakat-tabungan_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-tabungan/zakat-tabungan.module */ 8032)).then(m => m.ZakatTabunganPageModule)
}, {
  path: 'zakat-emas-perak',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_zakat-emas-perak_zakat-emas-perak_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-emas-perak/zakat-emas-perak.module */ 8708)).then(m => m.ZakatEmasPeakPageModule)
}, {
  path: 'zakat-emas',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_zakat-emas_zakat-emas_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-emas/zakat-emas.module */ 5952)).then(m => m.ZakatEmasPageModule)
}, {
  path: 'zakat-perak',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_zakat-perak_zakat-perak_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-perak/zakat-perak.module */ 446)).then(m => m.ZakatPerakPageModule)
}, {
  path: 'zakat-ternak',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_zakat-ternak_zakat-ternak_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-ternak/zakat-ternak.module */ 7734)).then(m => m.ZakatTernakPageModule)
}, {
  path: 'zakat-perdagangan',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_zakat-perdagangan_zakat-perdagangan_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-perdagangan/zakat-perdagangan.module */ 34)).then(m => m.ZakatPerdaganganPageModule)
}, {
  path: 'zakat-pertanian',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_zakat-pertanian_zakat-pertanian_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-pertanian/zakat-pertanian.module */ 7998)).then(m => m.ZakatPertanianPageModule)
}, {
  path: 'zakat-profesi',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_zakat-profesi_zakat-profesi_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-profesi/zakat-profesi.module */ 8066)).then(m => m.ZakatProfesiPageModule)
}, {
  path: 'zakat-investasi',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_zakat-investasi_zakat-investasi_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-investasi/zakat-investasi.module */ 9706)).then(m => m.ZakatInvestasiPageModule)
}, {
  path: 'zakat-rikaz',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_zakat-rikaz_zakat-rikaz_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/zakat-rikaz/zakat-rikaz.module */ 3302)).then(m => m.ZakatRikazPageModule)
}, {
  path: 'belajar',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_belajar_belajar_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/belajar/belajar.module */ 8694)).then(m => m.BelajarPageModule)
}, {
  path: 'belajar-pengertian',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_belajar-pengertian_belajar-pengertian_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/belajar-pengertian/belajar-pengertian.module */ 4806)).then(m => m.BelajarPengertianPageModule)
}, {
  path: 'belajar-jenis',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_belajar-jenis_belajar-jenis_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/belajar-jenis/belajar-jenis.module */ 7462)).then(m => m.BelajarJenisPageModule)
}, {
  path: 'belajar-syarat',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_belajar-syarat_belajar-syarat_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/belajar-syarat/belajar-syarat.module */ 4704)).then(m => m.BelajarSyaratPageModule)
}, {
  path: 'belajar-nisab',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_belajar-nisab_belajar-nisab_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/belajar-nisab/belajar-nisab.module */ 1574)).then(m => m.BelajarNisabPageModule)
}, {
  path: 'belajar-mustahik',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_belajar-mustahik_belajar-mustahik_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/belajar-mustahik/belajar-mustahik.module */ 3884)).then(m => m.BelajarMustahikPageModule)
}, {
  path: 'belajar-hikmah',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_belajar-hikmah_belajar-hikmah_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/belajar-hikmah/belajar-hikmah.module */ 5752)).then(m => m.BelajarHikmahPageModule)
}, {
  path: 'tata-cara',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_tata-cara_tata-cara_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/tata-cara/tata-cara.module */ 6994)).then(m => m.TataCaraPageModule)
}, {
  path: 'dalil',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_dalil_dalil_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/dalil/dalil.module */ 326)).then(m => m.DalilPageModule)
}, {
  path: 'laporan',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_laporan_laporan_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/laporan/laporan.module */ 5774)).then(m => m.LaporanPageModule)
}, {
  path: 'settings',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_settings_settings_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/settings/settings.module */ 9242)).then(m => m.SettingsPageModule)
}, {
  path: 'about-app',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_about-app_about-app_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/about-app/about-app.module */ 6662)).then(m => m.AboutAppPageModule)
}, {
  path: 'privacy-policy',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_privacy-policy_privacy-policy_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/privacy-policy/privacy-policy.module */ 2278)).then(m => m.PrivacyPolicyPageModule)
}, {
  path: 'help-center',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_help-center_help-center_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/help-center/help-center.module */ 5846)).then(m => m.HelpCenterPageModule)
}, {
  path: 'profile-detail',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_profile-detail_profile-detail_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/profile-detail/profile-detail.module */ 2878)).then(m => m.ProfileDetailPageModule)
}, {
  path: 'profile-edit',
  loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_pages_profile-edit_profile-edit_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/profile-edit/profile-edit.module */ 4460)).then(m => m.ProfileEditPageModule)
}, {
  path: 'intro',
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_pages_intro_intro_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./pages/intro/intro.module */ 6042)).then(m => m.IntroPageModule)
}, {
  path: '',
  redirectTo: 'home',
  pathMatch: 'full'
}, {
  path: '**',
  redirectTo: 'home'
}];
class AppRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function AppRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AppRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
    type: AppRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forRoot(routes, {
      preloadingStrategy: _angular_router__WEBPACK_IMPORTED_MODULE_0__.PreloadAllModules
    }), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](AppRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 92
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _services_theme_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./services/theme.service */ 487);
/* harmony import */ var _services_language_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./services/language.service */ 8756);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;





class AppComponent {
  constructor(themeService, languageService, router) {
    this.themeService = themeService;
    this.languageService = languageService;
    this.router = router;
  }
  ngOnInit() {
    // Initialize theme and language from localStorage
    this.themeService.isDarkMode(); // This will also apply the theme
    this.languageService.setLanguage(this.languageService.getCurrentLanguage());
    // Always show intro when app starts
    this.router.navigate(['/intro']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AppComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_services_theme_service__WEBPACK_IMPORTED_MODULE_1__.ThemeService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_services_language_service__WEBPACK_IMPORTED_MODULE_2__.LanguageService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: AppComponent,
    selectors: [["app-root"]],
    standalone: false,
    decls: 2,
    vars: 0,
    template: function AppComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-app");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "ion-router-outlet");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
      }
    },
    dependencies: [_ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonApp, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonRouterOutlet],
    styles: ["/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
  }));
}
_staticBlock();

/***/ },

/***/ 635
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppModule: () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser */ 2190);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 3855);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 4059);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./app.component */ 92);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./app-routing.module */ 4114);
/* harmony import */ var _services_theme_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./services/theme.service */ 487);
/* harmony import */ var _services_language_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./services/language.service */ 8756);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;










class AppModule {
  static #_ = _staticBlock = () => (this.ɵfac = function AppModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AppModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineNgModule"]({
    type: AppModule,
    bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_5__.AppComponent]
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineInjector"]({
    providers: [{
      provide: _angular_router__WEBPACK_IMPORTED_MODULE_1__.RouteReuseStrategy,
      useClass: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonicRouteStrategy
    }, _services_theme_service__WEBPACK_IMPORTED_MODULE_7__.ThemeService, _services_language_service__WEBPACK_IMPORTED_MODULE_8__.LanguageService],
    imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__.BrowserModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClientModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule.forRoot(), _app_routing_module__WEBPACK_IMPORTED_MODULE_6__.AppRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵsetNgModuleScope"](AppModule, {
    declarations: [_app_component__WEBPACK_IMPORTED_MODULE_5__.AppComponent],
    imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__.BrowserModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClientModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule, _app_routing_module__WEBPACK_IMPORTED_MODULE_6__.AppRoutingModule]
  });
})();

/***/ },

/***/ 8756
/*!**********************************************!*\
  !*** ./src/app/services/language.service.ts ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LanguageService: () => (/* binding */ LanguageService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 4205);
var _staticBlock;


class LanguageService {
  constructor() {
    this.currentLanguage = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(this.getDefaultLanguage());
    this.language$ = this.currentLanguage.asObservable();
    this.translations = {
      id: {},
      en: {},
      ar: {}
    };
    this.languageLabels = {
      id: 'Bahasa Indonesia',
      en: 'English',
      ar: 'العربية'
    };
    this.loadTranslations();
  }
  getDefaultLanguage() {
    const saved = localStorage.getItem('language');
    if (saved && ['id', 'en', 'ar'].includes(saved)) {
      return saved;
    }
    return 'id';
  }
  loadTranslations() {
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
        'message.about_app': 'ZakatPintar v1.0.0\nAplikasi Kalkulator Zakat'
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
        'message.about_app': 'ZakatPintar v1.0.0\nZakat Calculator App'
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
        'message.about_app': 'ZakatPintar v1.0.0\nتطبيق حاسبة الزكاة'
      }
    };
  }
  getCurrentLanguage() {
    return this.currentLanguage.value;
  }
  setLanguage(language) {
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
  getTranslation(key) {
    const currentLang = this.currentLanguage.value;
    const translation = this.translations[currentLang][key];
    if (!translation) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
    return typeof translation === 'string' ? translation : key;
  }
  translate(key) {
    return this.getTranslation(key);
  }
  getLanguageLabel(lang) {
    return this.languageLabels[lang];
  }
  getAllLanguages() {
    return [{
      value: 'id',
      label: this.languageLabels.id
    }, {
      value: 'en',
      label: this.languageLabels.en
    }, {
      value: 'ar',
      label: this.languageLabels.ar
    }];
  }
  static #_ = _staticBlock = () => (this.ɵfac = function LanguageService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || LanguageService)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
    token: LanguageService,
    factory: LanguageService.ɵfac,
    providedIn: 'root'
  }));
}
_staticBlock();

/***/ },

/***/ 487
/*!*******************************************!*\
  !*** ./src/app/services/theme.service.ts ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ThemeService: () => (/* binding */ ThemeService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 4205);
var _staticBlock;


class ThemeService {
  constructor() {
    // Always light mode - no dark mode support
    this.darkModeSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(false);
    this.darkMode$ = this.darkModeSubject.asObservable();
    this.setDarkMode(false);
  }
  isDarkMode() {
    return false; // Always return false - light mode only
  }
  setDarkMode(isDark) {
    // Ignore dark mode requests - always keep light mode
    this.darkModeSubject.next(false);
    localStorage.setItem('theme', 'light');
    // Remove all dark mode classes
    document.documentElement.classList.remove('dark-theme');
    document.body.classList.remove('dark-mode');
  }
  toggleDarkMode() {
    // Do nothing - dark mode is disabled
    this.setDarkMode(false);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function ThemeService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ThemeService)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
    token: ThemeService,
    factory: ThemeService.ɵfac,
    providedIn: 'root'
  }));
}
_staticBlock();

/***/ },

/***/ 4429
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser */ 2190);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app/app.module */ 635);


_angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__.platformBrowser().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_1__.AppModule).catch(err => console.log(err));

/***/ },

/***/ 6120
/*!****************************************************************************************************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/ lazy ^\.\/.*\.entry\.js$ include: \.entry\.js$ exclude: \.system\.entry\.js$ referencedExports: ,  namespace object ***!
  \****************************************************************************************************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

var map = {
	"./ion-accordion_2.entry.js": [
		7518,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-accordion_2_entry_js"
		]
	],
	"./ion-action-sheet.entry.js": [
		1981,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-action-sheet_entry_js"
		]
	],
	"./ion-alert.entry.js": [
		1603,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-alert_entry_js"
		]
	],
	"./ion-app_8.entry.js": [
		2273,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-app_8_entry_js"
		]
	],
	"./ion-avatar_3.entry.js": [
		9642,
		[
			"node_modules_ionic_core_dist_esm_ion-avatar_3_entry_js"
		]
	],
	"./ion-back-button.entry.js": [
		2095,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-back-button_entry_js"
		]
	],
	"./ion-backdrop.entry.js": [
		2335,
		[
			"node_modules_ionic_core_dist_esm_ion-backdrop_entry_js"
		]
	],
	"./ion-breadcrumb_2.entry.js": [
		8221,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-breadcrumb_2_entry_js"
		]
	],
	"./ion-button_2.entry.js": [
		7184,
		[
			"node_modules_ionic_core_dist_esm_ion-button_2_entry_js"
		]
	],
	"./ion-card_5.entry.js": [
		8759,
		[
			"node_modules_ionic_core_dist_esm_ion-card_5_entry_js"
		]
	],
	"./ion-checkbox.entry.js": [
		4248,
		[
			"node_modules_ionic_core_dist_esm_ion-checkbox_entry_js"
		]
	],
	"./ion-chip.entry.js": [
		9863,
		[
			"node_modules_ionic_core_dist_esm_ion-chip_entry_js"
		]
	],
	"./ion-col_3.entry.js": [
		1769,
		[
			"node_modules_ionic_core_dist_esm_ion-col_3_entry_js"
		]
	],
	"./ion-datetime-button.entry.js": [
		2569,
		[
			"default-node_modules_ionic_core_dist_esm_data-B9iGR5YO_js",
			"node_modules_ionic_core_dist_esm_ion-datetime-button_entry_js"
		]
	],
	"./ion-datetime_3.entry.js": [
		6534,
		[
			"default-node_modules_ionic_core_dist_esm_data-B9iGR5YO_js",
			"common",
			"node_modules_ionic_core_dist_esm_ion-datetime_3_entry_js"
		]
	],
	"./ion-fab_3.entry.js": [
		5458,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-fab_3_entry_js"
		]
	],
	"./ion-img.entry.js": [
		654,
		[
			"node_modules_ionic_core_dist_esm_ion-img_entry_js"
		]
	],
	"./ion-infinite-scroll_2.entry.js": [
		6034,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-infinite-scroll_2_entry_js"
		]
	],
	"./ion-input-otp.entry.js": [
		381,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-input-otp_entry_js"
		]
	],
	"./ion-input-password-toggle.entry.js": [
		5196,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-input-password-toggle_entry_js"
		]
	],
	"./ion-input.entry.js": [
		761,
		[
			"default-node_modules_ionic_core_dist_esm_input_utils-Bxa_DQ7-_js-node_modules_ionic_core_dist-66891c",
			"common",
			"node_modules_ionic_core_dist_esm_ion-input_entry_js"
		]
	],
	"./ion-item-option_3.entry.js": [
		6492,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-item-option_3_entry_js"
		]
	],
	"./ion-item_8.entry.js": [
		9557,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-item_8_entry_js"
		]
	],
	"./ion-loading.entry.js": [
		8353,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-loading_entry_js"
		]
	],
	"./ion-menu_3.entry.js": [
		1024,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-menu_3_entry_js"
		]
	],
	"./ion-modal.entry.js": [
		9160,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-modal_entry_js"
		]
	],
	"./ion-nav_2.entry.js": [
		393,
		[
			"node_modules_ionic_core_dist_esm_ion-nav_2_entry_js"
		]
	],
	"./ion-picker-column-option.entry.js": [
		8442,
		[
			"node_modules_ionic_core_dist_esm_ion-picker-column-option_entry_js"
		]
	],
	"./ion-picker-column.entry.js": [
		3110,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-picker-column_entry_js"
		]
	],
	"./ion-picker.entry.js": [
		5575,
		[
			"node_modules_ionic_core_dist_esm_ion-picker_entry_js"
		]
	],
	"./ion-popover.entry.js": [
		6772,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-popover_entry_js"
		]
	],
	"./ion-progress-bar.entry.js": [
		4810,
		[
			"node_modules_ionic_core_dist_esm_ion-progress-bar_entry_js"
		]
	],
	"./ion-radio_2.entry.js": [
		4639,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-radio_2_entry_js"
		]
	],
	"./ion-range.entry.js": [
		628,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-range_entry_js"
		]
	],
	"./ion-refresher_2.entry.js": [
		852,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-refresher_2_entry_js"
		]
	],
	"./ion-reorder_2.entry.js": [
		1479,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-reorder_2_entry_js"
		]
	],
	"./ion-ripple-effect.entry.js": [
		4065,
		[
			"node_modules_ionic_core_dist_esm_ion-ripple-effect_entry_js"
		]
	],
	"./ion-route_4.entry.js": [
		7971,
		[
			"node_modules_ionic_core_dist_esm_ion-route_4_entry_js"
		]
	],
	"./ion-searchbar.entry.js": [
		3184,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-searchbar_entry_js"
		]
	],
	"./ion-segment-content.entry.js": [
		4312,
		[
			"node_modules_ionic_core_dist_esm_ion-segment-content_entry_js"
		]
	],
	"./ion-segment-view.entry.js": [
		4540,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-segment-view_entry_js"
		]
	],
	"./ion-segment_2.entry.js": [
		469,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-segment_2_entry_js"
		]
	],
	"./ion-select-modal.entry.js": [
		7101,
		[
			"node_modules_ionic_core_dist_esm_ion-select-modal_entry_js"
		]
	],
	"./ion-select_3.entry.js": [
		8471,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-select_3_entry_js"
		]
	],
	"./ion-spinner.entry.js": [
		388,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-spinner_entry_js"
		]
	],
	"./ion-split-pane.entry.js": [
		2392,
		[
			"node_modules_ionic_core_dist_esm_ion-split-pane_entry_js"
		]
	],
	"./ion-tab-bar_2.entry.js": [
		6059,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-tab-bar_2_entry_js"
		]
	],
	"./ion-tab_2.entry.js": [
		5427,
		[
			"node_modules_ionic_core_dist_esm_ion-tab_2_entry_js"
		]
	],
	"./ion-text.entry.js": [
		198,
		[
			"node_modules_ionic_core_dist_esm_ion-text_entry_js"
		]
	],
	"./ion-textarea.entry.js": [
		1735,
		[
			"default-node_modules_ionic_core_dist_esm_input_utils-Bxa_DQ7-_js-node_modules_ionic_core_dist-66891c",
			"node_modules_ionic_core_dist_esm_ion-textarea_entry_js"
		]
	],
	"./ion-toast.entry.js": [
		7510,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-toast_entry_js"
		]
	],
	"./ion-toggle.entry.js": [
		5297,
		[
			"common",
			"node_modules_ionic_core_dist_esm_ion-toggle_entry_js"
		]
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
	var e = new Error("Cannot find module '" + req + "'");
	e.code = 'MODULE_NOT_FOUND';
	throw e;
});
	}

	var ids = map[req], id = ids[0];
	return Promise.all(ids[1].map(__webpack_require__.e)).then(() => (__webpack_require__(id)));
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = 6120;
module.exports = webpackAsyncContext;

/***/ }

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(4429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map