"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_about-app_about-app_module_ts"],{

/***/ 7959
/*!*************************************************************!*\
  !*** ./src/app/pages/about-app/about-app-routing.module.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AboutAppPageRoutingModule: () => (/* binding */ AboutAppPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _about_app_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./about-app.page */ 2310);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _about_app_page__WEBPACK_IMPORTED_MODULE_1__.AboutAppPage
}];
class AboutAppPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function AboutAppPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AboutAppPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: AboutAppPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](AboutAppPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 6662
/*!*****************************************************!*\
  !*** ./src/app/pages/about-app/about-app.module.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AboutAppPageModule: () => (/* binding */ AboutAppPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _about_app_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about-app-routing.module */ 7959);
/* harmony import */ var _about_app_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./about-app.page */ 2310);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;





class AboutAppPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function AboutAppPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AboutAppPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
    type: AboutAppPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_1__.IonicModule, _about_app_routing_module__WEBPACK_IMPORTED_MODULE_2__.AboutAppPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsetNgModuleScope"](AboutAppPageModule, {
    declarations: [_about_app_page__WEBPACK_IMPORTED_MODULE_3__.AboutAppPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_1__.IonicModule, _about_app_routing_module__WEBPACK_IMPORTED_MODULE_2__.AboutAppPageRoutingModule]
  });
})();

/***/ },

/***/ 2310
/*!***************************************************!*\
  !*** ./src/app/pages/about-app/about-app.page.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AboutAppPage: () => (/* binding */ AboutAppPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;




function AboutAppPage_div_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 26)(1, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "ion-icon", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const feature_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("name", feature_r1.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](feature_r1.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](feature_r1.description);
  }
}
function AboutAppPage_div_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 29)(1, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "ion-icon", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 32)(4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const benefit_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("name", benefit_r2.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](benefit_r2.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](benefit_r2.description);
  }
}
class AboutAppPage {
  constructor(router) {
    this.router = router;
    this.appInfo = {
      name: 'ZakatPintar',
      version: '1.0.0',
      releaseDate: '2026',
      description: 'Aplikasi edukasi dan kalkulator zakat yang memudahkan umat Islam untuk memahami dan menghitung kewajiban zakat mereka.'
    };
    this.features = [{
      title: 'Kalkulator Zakat',
      description: 'Hitung zakat berbagai jenis dengan mudah dan akurat',
      icon: 'calculator-outline'
    }, {
      title: 'Edukasi Zakat',
      description: 'Pelajari ilmu zakat dari berbagai sumber terpercaya',
      icon: 'book-outline'
    }, {
      title: 'Panduan Zakat',
      description: 'Panduan lengkap tentang tata cara dan syarat zakat',
      icon: 'document-outline'
    }, {
      title: 'Dalil & Referensi',
      description: 'Dalil dari Al-Quran dan Hadits tentang zakat',
      icon: 'layers-outline'
    }, {
      title: 'Laporan Transaksi',
      description: 'Catat dan pantau semua transaksi zakat Anda',
      icon: 'clipboard-outline'
    }, {
      title: 'User Friendly',
      description: 'Interface yang mudah digunakan untuk semua kalangan',
      icon: 'accessibility-outline'
    }, {
      title: 'Kalkulasi Berbagai Jenis Zakat',
      description: 'Zakat emas, perak, tabungan, perdagangan, profesi, pertanian, investasi, dan lainnya',
      icon: 'layers-outline'
    }];
    this.benefits = [{
      icon: 'checkmark-circle-outline',
      title: 'Akurat & Terpercaya',
      description: 'Perhitungan berdasarkan standar syariat Islam'
    }, {
      icon: 'shield-checkmark-outline',
      title: 'Aman & Terjamin',
      description: 'Data pribadi Anda dilindungi dengan enkripsi'
    }, {
      icon: 'phone-landscape-outline',
      title: 'Responsif',
      description: 'Bekerja sempurna di semua perangkat dan ukuran layar'
    }, {
      icon: 'wifi-outline',
      title: 'Offline Ready',
      description: 'Akses data bahkan tanpa koneksi internet'
    }];
  }
  ngOnInit() {}
  goBack() {
    this.router.navigate(['/settings']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function AboutAppPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AboutAppPage)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: AboutAppPage,
    selectors: [["app-about-app"]],
    standalone: false,
    decls: 39,
    vars: 8,
    consts: [[3, "translucent"], ["color", "success"], ["slot", "start"], ["defaultHref", "/settings", "text", ""], [1, "ion-text-center"], [1, "about-content", 3, "fullscreen"], [1, "content-wrapper"], [1, "app-header-card"], [1, "app-icon-container"], ["name", "leaf-outline", 1, "app-icon"], [1, "app-name"], [1, "app-version"], [1, "release-date"], [1, "description-card"], [1, "card-header"], ["name", "information-circle-outline"], [1, "description-text"], [1, "features-section"], [1, "section-title"], [1, "features-grid"], ["class", "feature-card", 4, "ngFor", "ngForOf"], [1, "benefits-section"], [1, "benefits-list"], ["class", "benefit-item", 4, "ngFor", "ngForOf"], [1, "footer-info"], [1, "copyright"], [1, "feature-card"], [1, "feature-icon-wrapper"], [1, "feature-icon", 3, "name"], [1, "benefit-item"], [1, "benefit-icon"], [3, "name"], [1, "benefit-content"]],
    template: function AboutAppPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Tentang Aplikasi");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "ion-content", 5)(7, "div", 6)(8, "div", 7)(9, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](10, "ion-icon", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "h1", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "p", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "p", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "div", 13)(18, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](19, "ion-icon", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, "Tentang Aplikasi");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "p", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "div", 17)(25, "h2", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, "Fitur Utama");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](28, AboutAppPage_div_28_Template, 7, 3, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "div", 21)(30, "h2", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, "Keunggulan Aplikasi");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "div", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](33, AboutAppPage_div_33_Template, 8, 3, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "div", 24)(35, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, "Dikembangkan dengan sepenuh hati untuk memudahkan ibadah Anda");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "p", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38, "\u00A9 2026 ZakatPintar. All Rights Reserved.");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.appInfo.name);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Versi ", ctx.appInfo.version);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rilis: ", ctx.appInfo.releaseDate);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.appInfo.description);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.features);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.benefits);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonBackButton],
    styles: ["ion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #070707 0%, #00ddff 50%, #111312 100%) !important;\n  --padding-top: 0;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\n\n.about-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #f5f7fa 0%, #e8f0f7 100%);\n  --padding-top: 16px;\n  --padding-bottom: 0;\n}\n.about-content[_ngcontent-%COMP%]   .content-wrapper[_ngcontent-%COMP%] {\n  padding: 12px 16px calc(24px + env(safe-area-inset-bottom));\n  max-width: 600px;\n  margin: 0 auto;\n  box-sizing: border-box;\n}\n.about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);\n  border-radius: 20px;\n  padding: 40px 20px;\n  text-align: center;\n  color: white;\n  margin-bottom: 24px;\n  box-shadow: 0 8px 24px rgba(34, 197, 94, 0.25);\n  margin-top: 20px;\n  overflow: hidden;\n}\n.about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .app-icon-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-bottom: 16px;\n}\n.about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .app-icon-container[_ngcontent-%COMP%]   .app-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  color: rgba(255, 255, 255, 0.9);\n  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));\n}\n.about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .app-name[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 700;\n  margin: 16px 0 8px 0;\n  letter-spacing: 0.5px;\n  line-height: 1.2;\n  overflow-wrap: anywhere;\n}\n.about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .app-version[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 500;\n  margin: 4px 0;\n  opacity: 0.9;\n  overflow-wrap: anywhere;\n}\n.about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .release-date[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin: 4px 0 0 0;\n  opacity: 0.85;\n  overflow-wrap: anywhere;\n}\n.about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  padding: 20px;\n  margin-bottom: 24px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n  border-left: 4px solid #22c55e;\n}\n.about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #22c55e;\n}\n.about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  margin: 0;\n  color: #1f2937;\n}\n.about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%]   .description-text[_ngcontent-%COMP%] {\n  font-size: 15px;\n  line-height: 1.6;\n  color: #4b5563;\n  margin: 0;\n  overflow-wrap: anywhere;\n}\n.about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 600;\n  color: #1f2937;\n  margin-bottom: 16px;\n}\n.about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .features-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  margin-bottom: 32px;\n}\n@media (max-width: 500px) {\n  .about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .features-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .features-grid[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  padding: 24px 16px;\n  text-align: center;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);\n  transition: all 0.3s ease;\n  border: 2px solid #f0fdf4;\n  overflow: visible;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .features-grid[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 32px rgba(34, 197, 94, 0.2);\n  border-color: #22c55e;\n}\n.about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .features-grid[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%]   .feature-icon-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin-bottom: 16px;\n  width: 80px;\n  height: 80px;\n  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);\n  border-radius: 20px;\n  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.15);\n  flex-shrink: 0;\n}\n.about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .features-grid[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%]   .feature-icon-wrapper[_ngcontent-%COMP%]   .feature-icon[_ngcontent-%COMP%] {\n  font-size: 44px;\n  color: #22c55e;\n  opacity: 1;\n  filter: drop-shadow(0 2px 4px rgba(34, 197, 94, 0.2));\n}\n.about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .features-grid[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: #1f2937;\n  margin: 8px 0 8px 0;\n  min-height: 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  line-height: 1.4;\n  overflow-wrap: anywhere;\n  letter-spacing: 0.3px;\n}\n.about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .features-grid[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #6b7280;\n  line-height: 1.5;\n  margin: 0;\n  overflow-wrap: anywhere;\n}\n.about-content[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%] {\n  margin-bottom: 32px;\n}\n.about-content[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 600;\n  color: #1f2937;\n  margin-bottom: 16px;\n}\n.about-content[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.about-content[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-list[_ngcontent-%COMP%]   .benefit-item[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  padding: 16px;\n  display: flex;\n  gap: 16px;\n  align-items: flex-start;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);\n  transition: all 0.3s ease;\n  border-left: 4px solid #22c55e;\n}\n.about-content[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-list[_ngcontent-%COMP%]   .benefit-item[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 16px rgba(34, 197, 94, 0.15);\n  transform: translateX(4px);\n}\n.about-content[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-list[_ngcontent-%COMP%]   .benefit-item[_ngcontent-%COMP%]   .benefit-icon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  background: #f0fdf4;\n  border-radius: 10px;\n  flex-shrink: 0;\n  color: #22c55e;\n  font-size: 24px;\n}\n.about-content[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-list[_ngcontent-%COMP%]   .benefit-item[_ngcontent-%COMP%]   .benefit-content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.about-content[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-list[_ngcontent-%COMP%]   .benefit-item[_ngcontent-%COMP%]   .benefit-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: #1f2937;\n  margin: 0 0 4px 0;\n}\n.about-content[_ngcontent-%COMP%]   .benefits-section[_ngcontent-%COMP%]   .benefits-list[_ngcontent-%COMP%]   .benefit-item[_ngcontent-%COMP%]   .benefit-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #6b7280;\n  margin: 0;\n  line-height: 1.4;\n}\n.about-content[_ngcontent-%COMP%]   .footer-info[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);\n  border-radius: 16px;\n  padding: 24px;\n  text-align: center;\n  margin-top: 32px;\n  margin-bottom: 20px;\n}\n.about-content[_ngcontent-%COMP%]   .footer-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 8px 0;\n  font-size: 14px;\n  color: #ecf4ff;\n  line-height: 1.6;\n}\n.about-content[_ngcontent-%COMP%]   .footer-info[_ngcontent-%COMP%]   p.copyright[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #000000;\n  margin-top: 12px;\n}\n\n@media (max-width: 768px) {\n  .about-content[_ngcontent-%COMP%]   .content-wrapper[_ngcontent-%COMP%] {\n    padding: 16px 14px calc(24px + env(safe-area-inset-bottom));\n  }\n  .about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%] {\n    padding: 28px 18px;\n    border-radius: 18px;\n    margin-top: 12px;\n    margin-bottom: 20px;\n  }\n  .about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .app-icon-container[_ngcontent-%COMP%] {\n    margin-bottom: 12px;\n  }\n  .about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .app-icon-container[_ngcontent-%COMP%]   .app-icon[_ngcontent-%COMP%] {\n    font-size: 52px;\n  }\n  .about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .app-name[_ngcontent-%COMP%] {\n    font-size: clamp(24px, 7vw, 30px);\n    margin-top: 12px;\n  }\n  .about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .app-version[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n  .about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .release-date[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n  .about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%], \n   .about-content[_ngcontent-%COMP%]   .footer-info[_ngcontent-%COMP%] {\n    padding: 18px 16px;\n    border-radius: 14px;\n    margin-bottom: 20px;\n  }\n  .about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n  .about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    line-height: 1.3;\n  }\n  .about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n    font-size: 18px;\n    margin-bottom: 14px;\n  }\n  .about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .features-grid[_ngcontent-%COMP%] {\n    gap: 12px;\n    margin-bottom: 24px;\n  }\n  .about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%] {\n    padding: 16px 14px;\n  }\n  .about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    min-height: auto;\n  }\n}\n@media (max-width: 420px) {\n  .about-content[_ngcontent-%COMP%]   .content-wrapper[_ngcontent-%COMP%] {\n    padding: 14px 12px calc(20px + env(safe-area-inset-bottom));\n  }\n  .about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%] {\n    padding: 24px 16px;\n  }\n  .about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .app-icon-container[_ngcontent-%COMP%]   .app-icon[_ngcontent-%COMP%] {\n    font-size: 46px;\n  }\n  .about-content[_ngcontent-%COMP%]   .app-header-card[_ngcontent-%COMP%]   .app-name[_ngcontent-%COMP%] {\n    font-size: clamp(22px, 8vw, 26px);\n  }\n  .about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n    gap: 10px;\n  }\n  .about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n  .about-content[_ngcontent-%COMP%]   .description-card[_ngcontent-%COMP%]   .description-text[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%]   .feature-icon-wrapper[_ngcontent-%COMP%] {\n    margin-bottom: 10px;\n  }\n  .about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%]   .feature-icon-wrapper[_ngcontent-%COMP%]   .feature-icon[_ngcontent-%COMP%] {\n    font-size: 34px;\n  }\n  .about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .about-content[_ngcontent-%COMP%]   .features-section[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .about-content[_ngcontent-%COMP%]   .footer-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvYWJvdXQtYXBwL2Fib3V0LWFwcC5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUU7RUFDRix1RkFBQTtFQUNBLGdCQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0FBQ0E7O0FBRUE7RUFDRSwrREFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7QUFDRjtBQUNFO0VBQ0UsMkRBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSxzQkFBQTtBQUNKO0FBRUU7RUFDRSw2REFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxtQkFBQTtFQUNBLDhDQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQkFBQTtBQUFKO0FBRUk7RUFDRSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSxtQkFBQTtBQUFOO0FBRU07RUFDRSxlQUFBO0VBQ0EsK0JBQUE7RUFDQSxpREFBQTtBQUFSO0FBSUk7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxvQkFBQTtFQUNBLHFCQUFBO0VBQ0EsZ0JBQUE7RUFDQSx1QkFBQTtBQUZOO0FBS0k7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxhQUFBO0VBQ0EsWUFBQTtFQUNBLHVCQUFBO0FBSE47QUFNSTtFQUNFLGVBQUE7RUFDQSxpQkFBQTtFQUNBLGFBQUE7RUFDQSx1QkFBQTtBQUpOO0FBUUU7RUFDRSxpQkFBQTtFQUNBLG1CQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsMENBQUE7RUFDQSw4QkFBQTtBQU5KO0FBUUk7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxTQUFBO0VBQ0EsbUJBQUE7QUFOTjtBQVFNO0VBQ0UsZUFBQTtFQUNBLGNBQUE7QUFOUjtBQVNNO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsU0FBQTtFQUNBLGNBQUE7QUFQUjtBQVdJO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLFNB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MkRBQUE7RUF0REo7RUF5REU7SUFDRSxrQkFBQTtFQXZESjtFQXlESTtJQUNFLGVBQUE7RUF2RE47RUEwREk7SUFDRSxpQ0FBQTtFQXhETjtFQTZESTtJQUNFLFNBQUE7RUEzRE47RUE2RE07SUFDRSxlQUFBO0VBM0RSO0VBOERNO0lBQ0UsZUFBQTtFQTVEUjtFQWdFSTtJQUNFLGVBQUE7RUE5RE47RUFvRU07SUFDRSxtQkFBQTtFQWxFUjtFQW9FUTtJQUNFLGVBQUE7RUFsRVY7RUFzRU07SUFDRSxlQUFBO0VBcEVSO0VBdUVNO0lBQ0UsZUFBQTtFQXJFUjtFQTBFRTtJQUNFLGVBQUE7RUF4RUo7QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIiAgaW9uLWNvbnRlbnQge1xuLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMDcwNzA3IDAlLCAjMDBkZGZmIDUwJSwgIzExMTMxMiAxMDAlKSAhaW1wb3J0YW50O1xuLS1wYWRkaW5nLXRvcDogMDtcbi0tcGFkZGluZy1ib3R0b206IDA7XG5wb3NpdGlvbjogcmVsYXRpdmU7XG5vdmVyZmxvdzogaGlkZGVuO1xuICB9XG5cbi5hYm91dC1jb250ZW50IHtcbiAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZjVmN2ZhIDAlLCAjZThmMGY3IDEwMCUpO1xuICAtLXBhZGRpbmctdG9wOiAxNnB4O1xuICAtLXBhZGRpbmctYm90dG9tOiAwO1xuICBcbiAgLmNvbnRlbnQtd3JhcHBlciB7XG4gICAgcGFkZGluZzogMTJweCAxNnB4IGNhbGMoMjRweCArIGVudihzYWZlLWFyZWEtaW5zZXQtYm90dG9tKSk7XG4gICAgbWF4LXdpZHRoOiA2MDBweDtcbiAgICBtYXJnaW46IDAgYXV0bztcbiAgICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICB9XG5cbiAgLmFwcC1oZWFkZXItY2FyZCB7XG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzIyYzU1ZSAwJSwgIzE2YTM0YSAxMDAlKTtcbiAgICBib3JkZXItcmFkaXVzOiAyMHB4O1xuICAgIHBhZGRpbmc6IDQwcHggMjBweDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgY29sb3I6IHdoaXRlO1xuICAgIG1hcmdpbi1ib3R0b206IDI0cHg7XG4gICAgYm94LXNoYWRvdzogMCA4cHggMjRweCByZ2JhKDM0LCAxOTcsIDk0LCAwLjI1KTtcbiAgICBtYXJnaW4tdG9wOiAyMHB4O1xuICAgIG92ZXJmbG93OiBoaWRkZW47XG5cbiAgICAuYXBwLWljb24tY29udGFpbmVyIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICAgIG1hcmdpbi1ib3R0b206IDE2cHg7XG5cbiAgICAgIC5hcHAtaWNvbiB7XG4gICAgICAgIGZvbnQtc2l6ZTogNjRweDtcbiAgICAgICAgY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC45KTtcbiAgICAgICAgZmlsdGVyOiBkcm9wLXNoYWRvdygwIDJweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAuYXBwLW5hbWUge1xuICAgICAgZm9udC1zaXplOiAzMnB4O1xuICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICAgIG1hcmdpbjogMTZweCAwIDhweCAwO1xuICAgICAgbGV0dGVyLXNwYWNpbmc6IDAuNXB4O1xuICAgICAgbGluZS1oZWlnaHQ6IDEuMjtcbiAgICAgIG92ZXJmbG93LXdyYXA6IGFueXdoZXJlO1xuICAgIH1cblxuICAgIC5hcHAtdmVyc2lvbiB7XG4gICAgICBmb250LXNpemU6IDE2cHg7XG4gICAgICBmb250LXdlaWdodDogNTAwO1xuICAgICAgbWFyZ2luOiA0cHggMDtcbiAgICAgIG9wYWNpdHk6IDAuOTtcbiAgICAgIG92ZXJmbG93LXdyYXA6IGFueXdoZXJlO1xuICAgIH1cblxuICAgIC5yZWxlYXNlLWRhdGUge1xuICAgICAgZm9udC1zaXplOiAxNHB4O1xuICAgICAgbWFyZ2luOiA0cHggMCAwIDA7XG4gICAgICBvcGFjaXR5OiAwLjg1O1xuICAgICAgb3ZlcmZsb3ctd3JhcDogYW55d2hlcmU7XG4gICAgfVxuICB9XG5cbiAgLmRlc2NyaXB0aW9uLWNhcmQge1xuICAgIGJhY2tncm91bmQ6IHdoaXRlO1xuICAgIGJvcmRlci1yYWRpdXM6IDE2cHg7XG4gICAgcGFkZGluZzogMjBweDtcbiAgICBtYXJnaW4tYm90dG9tOiAyNHB4O1xuICAgIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgwLCAwLCAwLCAwLjA4KTtcbiAgICBib3JkZXItbGVmdDogNHB4IHNvbGlkICMyMmM1NWU7XG5cbiAgICAuY2FyZC1oZWFkZXIge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IDEycHg7XG4gICAgICBtYXJnaW4tYm90dG9tOiAxNnB4O1xuXG4gICAgICBpb24taWNvbiB7XG4gICAgICAgIGZvbnQtc2l6ZTogMjRweDtcbiAgICAgICAgY29sb3I6ICMyMmM1NWU7XG4gICAgICB9XG5cbiAgICAgIGgyIHtcbiAgICAgICAgZm9udC1zaXplOiAxOHB4O1xuICAgICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgIGNvbG9yOiAjMWYyOTM3O1xuICAgICAgfVxuICAgIH1cblxuICAgIC5kZXNjcmlwdGlvbi10ZXh0IHtcbiAgICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICAgIGxpbmUtaGVpZ2h0OiAxLjY7XG4gICAgICBjb2xvcjogIzRiNTU2MztcbiAgICAgIG1hcmdpbjogMDtcbiAgICAgIG92ZXJmbG93LXdyYXA6IGFueXdoZXJlO1xuICAgIH1cbiAgfVxuXG4gIC5mZWF0dXJlcy1zZWN0aW9uIHtcbiAgICAuc2VjdGlvbi10aXRsZSB7XG4gICAgICBmb250LXNpemU6IDIwcHg7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgY29sb3I6ICMxZjI5Mzc7XG4gICAgICBtYXJnaW4tYm90dG9tOiAxNnB4O1xuICAgIH1cblxuICAgIC5mZWF0dXJlcy1ncmlkIHtcbiAgICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciAxZnI7XG4gICAgICBnYXA6IDE2cHg7XG4gICAgICBtYXJnaW4tYm90dG9tOiAzMnB4O1xuXG4gICAgICBAbWVkaWEgKG1heC13aWR0aDogNTAwcHgpIHtcbiAgICAgICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XG4gICAgICB9XG5cbiAgICAgIC5mZWF0dXJlLWNhcmQge1xuICAgICAgICBiYWNrZ3JvdW5kOiB3aGl0ZTtcbiAgICAgICAgYm9yZGVyLXJhZGl1czogMTZweDtcbiAgICAgICAgcGFkZGluZzogMjRweCAxNnB4O1xuICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgICAgIGJveC1zaGFkb3c6IDAgNHB4IDE2cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xuICAgICAgICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xuICAgICAgICBib3JkZXI6IDJweCBzb2xpZCAjZjBmZGY0O1xuICAgICAgICBvdmVyZmxvdzogdmlzaWJsZTtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcblxuICAgICAgICAmOmhvdmVyIHtcbiAgICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTZweCk7XG4gICAgICAgICAgYm94LXNoYWRvdzogMCAxMnB4IDMycHggcmdiYSgzNCwgMTk3LCA5NCwgMC4yKTtcbiAgICAgICAgICBib3JkZXItY29sb3I6ICMyMmM1NWU7XG4gICAgICAgIH1cblxuICAgICAgICAuZmVhdHVyZS1pY29uLXdyYXBwZXIge1xuICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgICBtYXJnaW4tYm90dG9tOiAxNnB4O1xuICAgICAgICAgIHdpZHRoOiA4MHB4O1xuICAgICAgICAgIGhlaWdodDogODBweDtcbiAgICAgICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZjBmZGY0IDAlLCAjZGNmY2U3IDEwMCUpO1xuICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDIwcHg7XG4gICAgICAgICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDM0LCAxOTcsIDk0LCAwLjE1KTtcbiAgICAgICAgICBmbGV4LXNocmluazogMDtcblxuICAgICAgICAgIC5mZWF0dXJlLWljb24ge1xuICAgICAgICAgICAgZm9udC1zaXplOiA0NHB4O1xuICAgICAgICAgICAgY29sb3I6ICMyMmM1NWU7XG4gICAgICAgICAgICBvcGFjaXR5OiAxO1xuICAgICAgICAgICAgZmlsdGVyOiBkcm9wLXNoYWRvdygwIDJweCA0cHggcmdiYSgzNCwgMTk3LCA5NCwgMC4yKSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaDMge1xuICAgICAgICAgIGZvbnQtc2l6ZTogMTZweDtcbiAgICAgICAgICBmb250LXdlaWdodDogNzAwO1xuICAgICAgICAgIGNvbG9yOiAjMWYyOTM3O1xuICAgICAgICAgIG1hcmdpbjogOHB4IDAgOHB4IDA7XG4gICAgICAgICAgbWluLWhlaWdodDogNDBweDtcbiAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgICAgICAgbGluZS1oZWlnaHQ6IDEuNDtcbiAgICAgICAgICBvdmVyZmxvdy13cmFwOiBhbnl3aGVyZTtcbiAgICAgICAgICBsZXR0ZXItc3BhY2luZzogMC4zcHg7XG4gICAgICAgIH1cblxuICAgICAgICBwIHtcbiAgICAgICAgICBmb250LXNpemU6IDEzcHg7XG4gICAgICAgICAgY29sb3I6ICM2YjcyODA7XG4gICAgICAgICAgbGluZS1oZWlnaHQ6IDEuNTtcbiAgICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgICAgb3ZlcmZsb3ctd3JhcDogYW55d2hlcmU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAuYmVuZWZpdHMtc2VjdGlvbiB7XG4gICAgbWFyZ2luLWJvdHRvbTogMzJweDtcblxuICAgIC5zZWN0aW9uLXRpdGxlIHtcbiAgICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICBjb2xvcjogIzFmMjkzNztcbiAgICAgIG1hcmdpbi1ib3R0b206IDE2cHg7XG4gICAgfVxuXG4gICAgLmJlbmVmaXRzLWxpc3Qge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICBnYXA6IDEycHg7XG5cbiAgICAgIC5iZW5lZml0LWl0ZW0ge1xuICAgICAgICBiYWNrZ3JvdW5kOiB3aGl0ZTtcbiAgICAgICAgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgICAgICAgcGFkZGluZzogMTZweDtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgZ2FwOiAxNnB4O1xuICAgICAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgICAgICAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwgMCwgMCwgMC4wNSk7XG4gICAgICAgIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XG4gICAgICAgIGJvcmRlci1sZWZ0OiA0cHggc29saWQgIzIyYzU1ZTtcblxuICAgICAgICAmOmhvdmVyIHtcbiAgICAgICAgICBib3gtc2hhZG93OiAwIDRweCAxNnB4IHJnYmEoMzQsIDE5NywgOTQsIDAuMTUpO1xuICAgICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCg0cHgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLmJlbmVmaXQtaWNvbiB7XG4gICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgICAgICAgIHdpZHRoOiA0MHB4O1xuICAgICAgICAgIGhlaWdodDogNDBweDtcbiAgICAgICAgICBiYWNrZ3JvdW5kOiAjZjBmZGY0O1xuICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gICAgICAgICAgZmxleC1zaHJpbms6IDA7XG4gICAgICAgICAgY29sb3I6ICMyMmM1NWU7XG4gICAgICAgICAgZm9udC1zaXplOiAyNHB4O1xuICAgICAgICB9XG5cbiAgICAgICAgLmJlbmVmaXQtY29udGVudCB7XG4gICAgICAgICAgZmxleDogMTtcblxuICAgICAgICAgIGgzIHtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICAgICAgICBjb2xvcjogIzFmMjkzNztcbiAgICAgICAgICAgIG1hcmdpbjogMCAwIDRweCAwO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIHAge1xuICAgICAgICAgICAgZm9udC1zaXplOiAxM3B4O1xuICAgICAgICAgICAgY29sb3I6ICM2YjcyODA7XG4gICAgICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgICAgICBsaW5lLWhlaWdodDogMS40O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC5mb290ZXItaW5mbyB7XG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzIyYzU1ZSAwJSwgIzE2YTM0YSAxMDAlKTtcbiAgICBib3JkZXItcmFkaXVzOiAxNnB4O1xuICAgIHBhZGRpbmc6IDI0cHg7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIG1hcmdpbi10b3A6IDMycHg7XG4gICAgbWFyZ2luLWJvdHRvbTogMjBweDtcblxuICAgIHAge1xuICAgICAgbWFyZ2luOiA4cHggMDtcbiAgICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICAgIGNvbG9yOiAjZWNmNGZmO1xuICAgICAgbGluZS1oZWlnaHQ6IDEuNjtcblxuICAgICAgJi5jb3B5cmlnaHQge1xuICAgICAgICBmb250LXNpemU6IDEycHg7XG4gICAgICAgIFxuICAgICAgICBjb2xvcjogIzAwMDAwMDtcbiAgICAgICAgbWFyZ2luLXRvcDogMTJweDtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XG4gIC5hYm91dC1jb250ZW50IHtcbiAgICAuY29udGVudC13cmFwcGVyIHtcbiAgICAgIHBhZGRpbmc6IDE2cHggMTRweCBjYWxjKDI0cHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpO1xuICAgIH1cblxuICAgIC5hcHAtaGVhZGVyLWNhcmQge1xuICAgICAgcGFkZGluZzogMjhweCAxOHB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogMThweDtcbiAgICAgIG1hcmdpbi10b3A6IDEycHg7XG4gICAgICBtYXJnaW4tYm90dG9tOiAyMHB4O1xuXG4gICAgICAuYXBwLWljb24tY29udGFpbmVyIHtcbiAgICAgICAgbWFyZ2luLWJvdHRvbTogMTJweDtcblxuICAgICAgICAuYXBwLWljb24ge1xuICAgICAgICAgIGZvbnQtc2l6ZTogNTJweDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAuYXBwLW5hbWUge1xuICAgICAgICBmb250LXNpemU6IGNsYW1wKDI0cHgsIDd2dywgMzBweCk7XG4gICAgICAgIG1hcmdpbi10b3A6IDEycHg7XG4gICAgICB9XG5cbiAgICAgIC5hcHAtdmVyc2lvbiB7XG4gICAgICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICAgIH1cblxuICAgICAgLnJlbGVhc2UtZGF0ZSB7XG4gICAgICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAuZGVzY3JpcHRpb24tY2FyZCxcbiAgICAuZm9vdGVyLWluZm8ge1xuICAgICAgcGFkZGluZzogMThweCAxNnB4O1xuICAgICAgYm9yZGVyLXJhZGl1czogMTRweDtcbiAgICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XG4gICAgfVxuXG4gICAgLmRlc2NyaXB0aW9uLWNhcmQge1xuICAgICAgLmNhcmQtaGVhZGVyIHtcbiAgICAgICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XG5cbiAgICAgICAgaDIge1xuICAgICAgICAgIGxpbmUtaGVpZ2h0OiAxLjM7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAuZmVhdHVyZXMtc2VjdGlvbiB7XG4gICAgICAuc2VjdGlvbi10aXRsZSB7XG4gICAgICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICAgICAgbWFyZ2luLWJvdHRvbTogMTRweDtcbiAgICAgIH1cblxuICAgICAgLmZlYXR1cmVzLWdyaWQge1xuICAgICAgICBnYXA6IDEycHg7XG4gICAgICAgIG1hcmdpbi1ib3R0b206IDI0cHg7XG4gICAgICB9XG5cbiAgICAgIC5mZWF0dXJlLWNhcmQge1xuICAgICAgICBwYWRkaW5nOiAxNnB4IDE0cHg7XG5cbiAgICAgICAgaDMge1xuICAgICAgICAgIG1pbi1oZWlnaHQ6IGF1dG87XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6IDQyMHB4KSB7XG4gIC5hYm91dC1jb250ZW50IHtcbiAgICAuY29udGVudC13cmFwcGVyIHtcbiAgICAgIHBhZGRpbmc6IDE0cHggMTJweCBjYWxjKDIwcHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpO1xuICAgIH1cblxuICAgIC5hcHAtaGVhZGVyLWNhcmQge1xuICAgICAgcGFkZGluZzogMjRweCAxNnB4O1xuXG4gICAgICAuYXBwLWljb24tY29udGFpbmVyIC5hcHAtaWNvbiB7XG4gICAgICAgIGZvbnQtc2l6ZTogNDZweDtcbiAgICAgIH1cblxuICAgICAgLmFwcC1uYW1lIHtcbiAgICAgICAgZm9udC1zaXplOiBjbGFtcCgyMnB4LCA4dncsIDI2cHgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC5kZXNjcmlwdGlvbi1jYXJkIHtcbiAgICAgIC5jYXJkLWhlYWRlciB7XG4gICAgICAgIGdhcDogMTBweDtcblxuICAgICAgICBpb24taWNvbiB7XG4gICAgICAgICAgZm9udC1zaXplOiAyMnB4O1xuICAgICAgICB9XG5cbiAgICAgICAgaDIge1xuICAgICAgICAgIGZvbnQtc2l6ZTogMTdweDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAuZGVzY3JpcHRpb24tdGV4dCB7XG4gICAgICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAuZmVhdHVyZXMtc2VjdGlvbiB7XG4gICAgICAuZmVhdHVyZS1jYXJkIHtcbiAgICAgICAgLmZlYXR1cmUtaWNvbi13cmFwcGVyIHtcbiAgICAgICAgICBtYXJnaW4tYm90dG9tOiAxMHB4O1xuXG4gICAgICAgICAgLmZlYXR1cmUtaWNvbiB7XG4gICAgICAgICAgICBmb250LXNpemU6IDM0cHg7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgaDMge1xuICAgICAgICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICAgICAgfVxuXG4gICAgICAgIHAge1xuICAgICAgICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC5mb290ZXItaW5mbyBwIHtcbiAgICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICB9XG4gIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_about-app_about-app_module_ts.js.map