"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_zakat-emas_zakat-emas_module_ts"],{

/***/ 5257
/*!***************************************************************!*\
  !*** ./src/app/pages/zakat-emas/zakat-emas-routing.module.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatEmasPageRoutingModule: () => (/* binding */ ZakatEmasPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _zakat_emas_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zakat-emas.page */ 9115);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _zakat_emas_page__WEBPACK_IMPORTED_MODULE_1__.ZakatEmasPage
}];
class ZakatEmasPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatEmasPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatEmasPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: ZakatEmasPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](ZakatEmasPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 5952
/*!*******************************************************!*\
  !*** ./src/app/pages/zakat-emas/zakat-emas.module.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatEmasPageModule: () => (/* binding */ ZakatEmasPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 3855);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _zakat_emas_routing_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./zakat-emas-routing.module */ 5257);
/* harmony import */ var _zakat_emas_page__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./zakat-emas.page */ 9115);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;







class ZakatEmasPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatEmasPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatEmasPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineNgModule"]({
    type: ZakatEmasPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClientModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule, _zakat_emas_routing_module__WEBPACK_IMPORTED_MODULE_4__.ZakatEmasPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsetNgModuleScope"](ZakatEmasPageModule, {
    declarations: [_zakat_emas_page__WEBPACK_IMPORTED_MODULE_5__.ZakatEmasPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClientModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule, _zakat_emas_routing_module__WEBPACK_IMPORTED_MODULE_4__.ZakatEmasPageRoutingModule]
  });
})();

/***/ },

/***/ 9115
/*!*****************************************************!*\
  !*** ./src/app/pages/zakat-emas/zakat-emas.page.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatEmasPage: () => (/* binding */ ZakatEmasPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _services_logam_mulia_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/logam-mulia.service */ 1319);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;






function ZakatEmasPage_ion_card_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-card", 22)(1, "ion-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "Mengambil harga dari logammulia.com...");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
}
function ZakatEmasPage_ion_card_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-card", 23)(1, "ion-card-content")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r0.priceError);
  }
}
function ZakatEmasPage_ion_card_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-card", 24)(1, "ion-card-header")(2, "ion-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Harga Emas Realtime");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ion-card-content")(5, "div", 25)(6, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7, "Harga per gram:");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.hargaEmasPerGram));
  }
}
function ZakatEmasPage_div_43_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 28)(1, "div", 29)(2, "p", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Zakat Emas Anda");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 32)(7, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Perhitungan:");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.hasilZakat));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate3"]("(", ctx_r0.beratEmas, " g \u00D7 Rp ", ctx_r0.formatRupiah(ctx_r0.hargaEmasPerGram), ") \u00D7 2.5% = Rp ", ctx_r0.formatRupiah(ctx_r0.hasilZakat));
  }
}
function ZakatEmasPage_div_44_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 33)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, "\u26A0\uFE0F Berat emas belum mencapai nisab (85 gram), sehingga zakat belum wajib dikeluarkan");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
}
class ZakatEmasPage {
  constructor(router, logamMuliaService) {
    this.router = router;
    this.logamMuliaService = logamMuliaService;
    this.beratEmas = 0;
    this.hargaEmasPerGram = 0;
    this.hasilZakat = 0;
    this.NISAB_EMAS = 85; // gram
    this.isLoadingPrice = false;
    this.priceError = null;
  }
  ngOnInit() {
    this.loadLogamMuliaPrice();
  }
  /**
   * Mengambil harga emas dari logammulia.com
   */
  loadLogamMuliaPrice() {
    this.isLoadingPrice = true;
    this.priceError = null;
    this.logamMuliaService.getLogamMuliaPrice().subscribe({
      next: prices => {
        this.hargaEmasPerGram = prices.amasPerGram;
        this.isLoadingPrice = false;
        console.log('Harga emas berhasil dimuat:', this.hargaEmasPerGram);
      },
      error: error => {
        console.error('Gagal load harga emas:', error);
        this.priceError = 'Gagal mengambil harga dari logammulia.com. Silakan masukkan harga secara manual.';
        this.isLoadingPrice = false;
      }
    });
  }
  /**
   * Refresh harga dari API
   */
  refreshPrice() {
    this.logamMuliaService.clearCache();
    this.loadLogamMuliaPrice();
  }
  hitungZakat() {
    const totalHarga = this.beratEmas * this.hargaEmasPerGram;
    const harganisab = this.NISAB_EMAS * this.hargaEmasPerGram;
    if (totalHarga >= harganisab) {
      this.hasilZakat = totalHarga * 2.5 / 100;
    } else {
      this.hasilZakat = 0;
    }
  }
  formatRupiah(angka) {
    return angka.toLocaleString('id-ID', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  }
  goBack() {
    this.router.navigate(['/kalkulator']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatEmasPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatEmasPage)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_services_logam_mulia_service__WEBPACK_IMPORTED_MODULE_2__.LogamMuliaService));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: ZakatEmasPage,
    selectors: [["app-zakat-emas"]],
    standalone: false,
    decls: 45,
    vars: 10,
    consts: [[3, "translucent"], ["color", "success"], ["slot", "start"], ["defaultHref", "/kalkulator", "text", ""], [1, "ion-text-center"], ["slot", "end"], [3, "click", "disabled"], ["name", "refresh"], [1, "zakat-content", 3, "fullscreen"], [1, "content-container"], ["class", "loading-card", 4, "ngIf"], ["color", "warning", "class", "error-card", 4, "ngIf"], ["class", "price-info-card", 4, "ngIf"], [1, "header-section"], [1, "form-section"], [1, "form-group"], ["type", "number", "placeholder", "Masukkan berat emas", 1, "input-field", 3, "ngModelChange", "ngModel"], ["type", "number", "placeholder", "Masukkan harga emas per gram", 1, "input-field", 3, "ngModelChange", "ngModel"], [1, "info-box"], [1, "hitung-btn", 3, "click"], ["class", "result-section", 4, "ngIf"], ["class", "warning-box", 4, "ngIf"], [1, "loading-card"], ["color", "warning", 1, "error-card"], [1, "price-info-card"], [1, "price-item"], [1, "price-label"], [1, "price-value"], [1, "result-section"], [1, "result-box"], [1, "result-label"], [1, "result-value"], [1, "detail-box"], [1, "warning-box"]],
    template: function ZakatEmasPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Zakat Emas");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "ion-buttons", 5)(7, "ion-button", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ZakatEmasPage_Template_ion_button_click_7_listener() {
          return ctx.refreshPrice();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "ion-icon", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "ion-content", 8)(10, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](11, ZakatEmasPage_ion_card_11_Template, 5, 0, "ion-card", 10)(12, ZakatEmasPage_ion_card_12_Template, 4, 1, "ion-card", 11)(13, ZakatEmasPage_ion_card_13_Template, 10, 1, "ion-card", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "div", 13)(15, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16, "Hitung Zakat Emas");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, "Emas yang mencapai nisab (85 gram)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "div", 14)(20, "div", 15)(21, "label");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "Berat Emas (gram)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "ion-input", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function ZakatEmasPage_Template_ion_input_ngModelChange_23_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.beratEmas, $event) || (ctx.beratEmas = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "div", 15)(25, "label");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, "Harga Emas per Gram (Rp)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "ion-input", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function ZakatEmasPage_Template_ion_input_ngModelChange_27_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.hargaEmasPerGram, $event) || (ctx.hargaEmasPerGram = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "div", 18)(29, "p")(30, "strong");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, "Nisab Emas:");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, " 85 gram");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "p")(34, "strong");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](35, "Persentase Zakat:");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, " 2.5%");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "p")(38, "strong");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](39, "Formula:");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](40, " (Berat Emas \u00D7 Harga/gram) \u00D7 2.5%");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](41, "button", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ZakatEmasPage_Template_button_click_41_listener() {
          return ctx.hitungZakat();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](42, " HITUNG ZAKAT ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](43, ZakatEmasPage_div_43_Template, 11, 4, "div", 20)(44, ZakatEmasPage_div_44_Template, 3, 0, "div", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx.isLoadingPrice);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.isLoadingPrice);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.priceError);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.isLoadingPrice && ctx.hargaEmasPerGram > 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.beratEmas);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.hargaEmasPerGram);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.hasilZakat > 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.beratEmas > 0 && ctx.beratEmas < ctx.NISAB_EMAS && ctx.hasilZakat === 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCardContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCardHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCardTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonSpinner, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.NumericValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonBackButton],
    styles: ["ion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #070707 0%, #00ddff 50%, #111312 100%) !important;\n  --padding-top: 0;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\n\n.zakat-content[_ngcontent-%COMP%] {\n  --background: #f5f7fa;\n  --padding: 0;\n}\n\n.content-container[_ngcontent-%COMP%] {\n  padding: 20px 15px 30px;\n}\n\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 30px;\n  padding: 20px 0;\n}\n.header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  color: #1f7a1f;\n  margin: 0 0 10px 0;\n}\n.header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #666;\n  margin: 0;\n}\n\n.form-section[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 20px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n  margin-bottom: 20px;\n}\n\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 600;\n  color: #333;\n  margin-bottom: 8px;\n}\n\n.input-field[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  border: 2px solid #e0e0e0;\n  border-radius: 8px;\n  font-size: 16px;\n  --color: #333 !important;\n  color: #333 !important;\n  transition: all 0.3s ease;\n}\n.input-field[_ngcontent-%COMP%]:focus {\n  border-color: #1f7a1f;\n  --color: #333 !important;\n}\n\n.info-box[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(31, 122, 31, 0.1), rgba(45, 156, 45, 0.1));\n  border-left: 4px solid #1f7a1f;\n  padding: 12px;\n  border-radius: 6px;\n  margin-bottom: 20px;\n}\n.info-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #333;\n  margin: 6px 0;\n}\n.info-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n}\n\n.hitung-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px;\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(31, 122, 31, 0.25);\n}\n.hitung-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 16px rgba(31, 122, 31, 0.35);\n}\n.hitung-btn[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n\n.result-section[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideUp 0.4s ease;\n}\n\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.result-box[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  border-radius: 12px;\n  padding: 25px;\n  text-align: center;\n  color: #fff;\n  margin-bottom: 20px;\n  box-shadow: 0 4px 12px rgba(31, 122, 31, 0.25);\n}\n\n.result-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.9;\n  margin: 0 0 8px 0;\n  font-weight: 600;\n}\n\n.result-value[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 700;\n  margin: 0;\n  line-height: 1.2;\n}\n\n.detail-box[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 16px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);\n  margin-bottom: 20px;\n}\n.detail-box[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: #333;\n  margin: 0 0 10px 0;\n}\n.detail-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #666;\n  margin: 0;\n  line-height: 1.6;\n}\n\n.warning-box[_ngcontent-%COMP%] {\n  background: rgba(255, 193, 7, 0.1);\n  border-left: 4px solid #ffc107;\n  padding: 12px;\n  border-radius: 6px;\n}\n.warning-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #856404;\n  margin: 0;\n}\n\n@media (max-width: 576px) {\n  .content-container[_ngcontent-%COMP%] {\n    padding: 15px 12px 25px;\n  }\n  .header-section[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n    padding: 15px 0;\n  }\n  .header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n  .form-section[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .result-value[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n}\n@media (min-width: 577px) and (max-width: 768px) {\n  .content-container[_ngcontent-%COMP%] {\n    max-width: 600px;\n    margin: 0 auto;\n  }\n}\n@media (min-width: 769px) {\n  .content-container[_ngcontent-%COMP%] {\n    max-width: 700px;\n    margin: 0 auto;\n  }\n}\n.loading-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #2196f3;\n  box-shadow: 0 2px 8px rgba(33, 150, 243, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n  background: linear-gradient(135deg, rgba(33, 150, 243, 0.02) 0%, rgba(33, 150, 243, 0.05) 100%);\n}\n.loading-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 20px;\n  gap: 12px;\n}\n.loading-card[_ngcontent-%COMP%]   ion-spinner[_ngcontent-%COMP%] {\n  color: #2196f3;\n}\n.loading-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #2196f3;\n  font-weight: 500;\n  font-size: 14px;\n}\n\n.error-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #ff9800;\n  box-shadow: 0 2px 8px rgba(255, 152, 0, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\n.error-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding: 16px;\n}\n.error-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #e65100;\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.price-info-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #ff6f00;\n  box-shadow: 0 2px 8px rgba(255, 111, 0, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n  background: linear-gradient(135deg, rgba(255, 111, 0, 0.02) 0%, rgba(255, 111, 0, 0.05) 100%);\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%] {\n  padding: 16px 16px 8px 16px;\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-title[_ngcontent-%COMP%] {\n  color: #ff6f00;\n  font-size: 14px;\n  font-weight: 600;\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding: 12px 16px 16px 16px;\n}\n\n.price-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 0;\n  border-bottom: 1px solid rgba(255, 111, 0, 0.1);\n}\n.price-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.price-item[_ngcontent-%COMP%]   .price-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #666;\n  font-weight: 500;\n}\n.price-item[_ngcontent-%COMP%]   .price-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #ff6f00;\n  font-weight: 700;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvemFrYXQtZW1hcy96YWthdC1lbWFzLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLHVGQUFBO0VBQ0EsZ0JBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFDRjs7QUFFQTtFQUNFLHFCQUFBO0VBQ0EsWUFBQTtBQUNGOztBQUVBO0VBQ0UsdUJBQUE7QUFDRjs7QUFFQTtFQUNFLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0FBQ0Y7QUFDRTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSxrQkFBQTtBQUNKO0FBRUU7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFNBQUE7QUFBSjs7QUFJQTtFQUNFLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0Esd0NBQUE7RUFDQSxtQkFBQTtBQURGOztBQUlBO0VBQ0UsbUJBQUE7QUFERjtBQUdFO0VBQ0UsY0FBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtFQUNBLFdBQUE7RUFDQSxrQkFBQTtBQURKOztBQUtBO0VBQ0UsV0FBQTtFQUNBLGFBQUE7RUFDQSx5QkFBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLHdCQUFBO0VBQ0Esc0JBQUE7RUFDQSx5QkFBQTtBQUZGO0FBSUU7RUFDRSxxQkFBQTtFQUNBLHdCQUFBO0FBRko7O0FBTUE7RUFDRSxtRkFBQTtFQUNBLDhCQUFBO0VBQ0EsYUFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUFIRjtBQUtFO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxhQUFBO0FBSEo7QUFLSTtFQUNFLGNBQUE7QUFITjs7QUFRQTtFQUNFLFdBQUE7RUFDQSxhQUFBO0VBQ0EsNkRBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLHlCQUFBO0VBQ0EsOENBQUE7QUFMRjtBQU9FO0VBQ0UsMkJBQUE7RUFDQSw4Q0FBQTtBQUxKO0FBUUU7RUFDRSx3QkFBQTtBQU5KOztBQVVBO0VBQ0UsNEJBQUE7QUFQRjs7QUFVQTtFQUNFO0lBQ0UsVUFBQTtJQUNBLDJCQUFBO0VBUEY7RUFTQTtJQUNFLFVBQUE7SUFDQSx3QkFBQTtFQVBGO0FBQ0Y7QUFVQTtFQUNFLDZEQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0VBQ0EsbUJBQUE7RUFDQSw4Q0FBQTtBQVJGOztBQVdBO0VBQ0UsZUFBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0FBUkY7O0FBV0E7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxTQUFBO0VBQ0EsZ0JBQUE7QUFSRjs7QUFXQTtFQUNFLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EseUNBQUE7RUFDQSxtQkFBQTtBQVJGO0FBVUU7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxXQUFBO0VBQ0Esa0JBQUE7QUFSSjtBQVdFO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxTQUFBO0VBQ0EsZ0JBQUE7QUFUSjs7QUFhQTtFQUNFLGtDQUFBO0VBQ0EsOEJBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7QUFWRjtBQVlFO0VBQ0UsZUFBQTtFQUNBLGNBQUE7RUFDQSxTQUFBO0FBVko7O0FBY0E7RUFDRTtJQUNFLHVCQUFBO0VBWEY7RUFjQTtJQUNFLG1CQUFBO0lBQ0EsZUFBQTtFQVpGO0VBY0U7SUFDRSxlQUFBO0VBWko7RUFlRTtJQUNFLGVBQUE7RUFiSjtFQWlCQTtJQUNFLGFBQUE7RUFmRjtFQWtCQTtJQUNFLGVBQUE7RUFoQkY7QUFDRjtBQW1CQTtFQUNFO0lBQ0UsZ0JBQUE7SUFDQSxjQUFBO0VBakJGO0FBQ0Y7QUFvQkE7RUFDRTtJQUNFLGdCQUFBO0lBQ0EsY0FBQTtFQWxCRjtBQUNGO0FBc0JBO0VBQ0UsOEJBQUE7RUFDQSw4Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSwrRkFBQTtBQXBCRjtBQXNCRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0VBQ0EsYUFBQTtFQUNBLFNBQUE7QUFwQko7QUF1QkU7RUFDRSxjQUFBO0FBckJKO0FBd0JFO0VBQ0UsU0FBQTtFQUNBLGNBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7QUF0Qko7O0FBMkJBO0VBQ0UsOEJBQUE7RUFDQSw2Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUF4QkY7QUEwQkU7RUFDRSxhQUFBO0FBeEJKO0FBMkJFO0VBQ0UsU0FBQTtFQUNBLGNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUF6Qko7O0FBOEJBO0VBQ0UsOEJBQUE7RUFDQSw2Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSw2RkFBQTtBQTNCRjtBQTZCRTtFQUNFLDJCQUFBO0FBM0JKO0FBOEJFO0VBQ0UsY0FBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtBQTVCSjtBQStCRTtFQUNFLDRCQUFBO0FBN0JKOztBQWtDQTtFQUNFLGFBQUE7RUFDQSw4QkFBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtFQUNBLCtDQUFBO0FBL0JGO0FBaUNFO0VBQ0UsbUJBQUE7QUEvQko7QUFrQ0U7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLGdCQUFBO0FBaENKO0FBbUNFO0VBQ0UsZUFBQTtFQUNBLGNBQUE7RUFDQSxnQkFBQTtBQWpDSiIsInNvdXJjZXNDb250ZW50IjpbImlvbi1jb250ZW50IHtcclxuICAtLWJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwNzA3MDcgMCUsICMwMGRkZmYgNTAlLCAjMTExMzEyIDEwMCUpICFpbXBvcnRhbnQ7XHJcbiAgLS1wYWRkaW5nLXRvcDogMDtcclxuICAtLXBhZGRpbmctYm90dG9tOiAwO1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG59IFxyXG5cclxuLnpha2F0LWNvbnRlbnQge1xyXG4gIC0tYmFja2dyb3VuZDogI2Y1ZjdmYTtcclxuICAtLXBhZGRpbmc6IDA7XHJcbn1cclxuXHJcbi5jb250ZW50LWNvbnRhaW5lciB7XHJcbiAgcGFkZGluZzogMjBweCAxNXB4IDMwcHg7XHJcbn1cclxuXHJcbi5oZWFkZXItc2VjdGlvbiB7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIG1hcmdpbi1ib3R0b206IDMwcHg7XHJcbiAgcGFkZGluZzogMjBweCAwO1xyXG5cclxuICBoMiB7XHJcbiAgICBmb250LXNpemU6IDI0cHg7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgY29sb3I6ICMxZjdhMWY7XHJcbiAgICBtYXJnaW46IDAgMCAxMHB4IDA7XHJcbiAgfVxyXG5cclxuICBwIHtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGNvbG9yOiAjNjY2O1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gIH1cclxufVxyXG5cclxuLmZvcm0tc2VjdGlvbiB7XHJcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcclxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gIHBhZGRpbmc6IDIwcHg7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcclxuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG59XHJcblxyXG4uZm9ybS1ncm91cCB7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuXHJcbiAgbGFiZWwge1xyXG4gICAgZGlzcGxheTogYmxvY2s7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgY29sb3I6ICMzMzM7XHJcbiAgICBtYXJnaW4tYm90dG9tOiA4cHg7XHJcbiAgfVxyXG59XHJcblxyXG4uaW5wdXQtZmllbGQge1xyXG4gIHdpZHRoOiAxMDAlO1xyXG4gIHBhZGRpbmc6IDEycHg7XHJcbiAgYm9yZGVyOiAycHggc29saWQgI2UwZTBlMDtcclxuICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgZm9udC1zaXplOiAxNnB4O1xyXG4gIC0tY29sb3I6ICMzMzMgIWltcG9ydGFudDtcclxuICBjb2xvcjogIzMzMyAhaW1wb3J0YW50O1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XHJcblxyXG4gICY6Zm9jdXMge1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjMWY3YTFmO1xyXG4gICAgLS1jb2xvcjogIzMzMyAhaW1wb3J0YW50O1xyXG4gIH1cclxufVxyXG5cclxuLmluZm8tYm94IHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDMxLCAxMjIsIDMxLCAwLjEpLCByZ2JhKDQ1LCAxNTYsIDQ1LCAwLjEpKTtcclxuICBib3JkZXItbGVmdDogNHB4IHNvbGlkICMxZjdhMWY7XHJcbiAgcGFkZGluZzogMTJweDtcclxuICBib3JkZXItcmFkaXVzOiA2cHg7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuXHJcbiAgcCB7XHJcbiAgICBmb250LXNpemU6IDEzcHg7XHJcbiAgICBjb2xvcjogIzMzMztcclxuICAgIG1hcmdpbjogNnB4IDA7XHJcblxyXG4gICAgc3Ryb25nIHtcclxuICAgICAgY29sb3I6ICMxZjdhMWY7XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG4uaGl0dW5nLWJ0biB7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbiAgcGFkZGluZzogMTRweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmIDAlLCAjMmQ5YzJkIDEwMCUpO1xyXG4gIGNvbG9yOiAjZmZmO1xyXG4gIGJvcmRlcjogbm9uZTtcclxuICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgZm9udC1zaXplOiAxNHB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XHJcbiAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjI1KTtcclxuXHJcbiAgJjpob3ZlciB7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7XHJcbiAgICBib3gtc2hhZG93OiAwIDZweCAxNnB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMzUpO1xyXG4gIH1cclxuXHJcbiAgJjphY3RpdmUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gIH1cclxufVxyXG5cclxuLnJlc3VsdC1zZWN0aW9uIHtcclxuICBhbmltYXRpb246IHNsaWRlVXAgMC40cyBlYXNlO1xyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIHNsaWRlVXAge1xyXG4gIGZyb20ge1xyXG4gICAgb3BhY2l0eTogMDtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgyMHB4KTtcclxuICB9XHJcbiAgdG8ge1xyXG4gICAgb3BhY2l0eTogMTtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICB9XHJcbn1cclxuXHJcbi5yZXN1bHQtYm94IHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmIDAlLCAjMmQ5YzJkIDEwMCUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgcGFkZGluZzogMjVweDtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgY29sb3I6ICNmZmY7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICBib3gtc2hhZG93OiAwIDRweCAxMnB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMjUpO1xyXG59XHJcblxyXG4ucmVzdWx0LWxhYmVsIHtcclxuICBmb250LXNpemU6IDE0cHg7XHJcbiAgb3BhY2l0eTogMC45O1xyXG4gIG1hcmdpbjogMCAwIDhweCAwO1xyXG4gIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbn1cclxuXHJcbi5yZXN1bHQtdmFsdWUge1xyXG4gIGZvbnQtc2l6ZTogMjhweDtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIG1hcmdpbjogMDtcclxuICBsaW5lLWhlaWdodDogMS4yO1xyXG59XHJcblxyXG4uZGV0YWlsLWJveCB7XHJcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcclxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gIHBhZGRpbmc6IDE2cHg7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwgMCwgMCwgMC4wOCk7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuXHJcbiAgaDQge1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGNvbG9yOiAjMzMzO1xyXG4gICAgbWFyZ2luOiAwIDAgMTBweCAwO1xyXG4gIH1cclxuXHJcbiAgcCB7XHJcbiAgICBmb250LXNpemU6IDEzcHg7XHJcbiAgICBjb2xvcjogIzY2NjtcclxuICAgIG1hcmdpbjogMDtcclxuICAgIGxpbmUtaGVpZ2h0OiAxLjY7XHJcbiAgfVxyXG59XHJcblxyXG4ud2FybmluZy1ib3gge1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAxOTMsIDcsIDAuMSk7XHJcbiAgYm9yZGVyLWxlZnQ6IDRweCBzb2xpZCAjZmZjMTA3O1xyXG4gIHBhZGRpbmc6IDEycHg7XHJcbiAgYm9yZGVyLXJhZGl1czogNnB4O1xyXG5cclxuICBwIHtcclxuICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgIGNvbG9yOiAjODU2NDA0O1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gIH1cclxufVxyXG5cclxuQG1lZGlhIChtYXgtd2lkdGg6IDU3NnB4KSB7XHJcbiAgLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICAgIHBhZGRpbmc6IDE1cHggMTJweCAyNXB4O1xyXG4gIH1cclxuXHJcbiAgLmhlYWRlci1zZWN0aW9uIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgICBwYWRkaW5nOiAxNXB4IDA7XHJcblxyXG4gICAgaDIge1xyXG4gICAgICBmb250LXNpemU6IDIwcHg7XHJcbiAgICB9XHJcblxyXG4gICAgcCB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5mb3JtLXNlY3Rpb24ge1xyXG4gICAgcGFkZGluZzogMTZweDtcclxuICB9XHJcblxyXG4gIC5yZXN1bHQtdmFsdWUge1xyXG4gICAgZm9udC1zaXplOiAyNHB4O1xyXG4gIH1cclxufVxyXG5cclxuQG1lZGlhIChtaW4td2lkdGg6IDU3N3B4KSBhbmQgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAuY29udGVudC1jb250YWluZXIge1xyXG4gICAgbWF4LXdpZHRoOiA2MDBweDtcclxuICAgIG1hcmdpbjogMCBhdXRvO1xyXG4gIH1cclxufVxyXG5cclxuQG1lZGlhIChtaW4td2lkdGg6IDc2OXB4KSB7XHJcbiAgLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICAgIG1heC13aWR0aDogNzAwcHg7XHJcbiAgICBtYXJnaW46IDAgYXV0bztcclxuICB9XHJcbn1cclxuXHJcbi8vIExvYWRpbmcgQ2FyZFxyXG4ubG9hZGluZy1jYXJkIHtcclxuICBib3JkZXItbGVmdDogNHB4IHNvbGlkICMyMTk2ZjM7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMzMsIDE1MCwgMjQzLCAwLjE1KTtcclxuICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDMzLCAxNTAsIDI0MywgMC4wMikgMCUsIHJnYmEoMzMsIDE1MCwgMjQzLCAwLjA1KSAxMDAlKTtcclxuXHJcbiAgaW9uLWNhcmQtY29udGVudCB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgZ2FwOiAxMnB4O1xyXG4gIH1cclxuXHJcbiAgaW9uLXNwaW5uZXIge1xyXG4gICAgY29sb3I6ICMyMTk2ZjM7XHJcbiAgfVxyXG5cclxuICBwIHtcclxuICAgIG1hcmdpbjogMDtcclxuICAgIGNvbG9yOiAjMjE5NmYzO1xyXG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICB9XHJcbn1cclxuXHJcbi8vIEVycm9yIENhcmRcclxuLmVycm9yLWNhcmQge1xyXG4gIGJvcmRlci1sZWZ0OiA0cHggc29saWQgI2ZmOTgwMDtcclxuICBib3gtc2hhZG93OiAwIDJweCA4cHggcmdiYSgyNTUsIDE1MiwgMCwgMC4xNSk7XHJcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcblxyXG4gIGlvbi1jYXJkLWNvbnRlbnQge1xyXG4gICAgcGFkZGluZzogMTZweDtcclxuICB9XHJcblxyXG4gIHAge1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gICAgY29sb3I6ICNlNjUxMDA7XHJcbiAgICBmb250LXNpemU6IDEzcHg7XHJcbiAgICBsaW5lLWhlaWdodDogMS41O1xyXG4gIH1cclxufVxyXG5cclxuLy8gUHJpY2UgSW5mbyBDYXJkXHJcbi5wcmljZS1pbmZvLWNhcmQge1xyXG4gIGJvcmRlci1sZWZ0OiA0cHggc29saWQgI2ZmNmYwMDtcclxuICBib3gtc2hhZG93OiAwIDJweCA4cHggcmdiYSgyNTUsIDExMSwgMCwgMC4xNSk7XHJcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgcmdiYSgyNTUsIDExMSwgMCwgMC4wMikgMCUsIHJnYmEoMjU1LCAxMTEsIDAsIDAuMDUpIDEwMCUpO1xyXG5cclxuICBpb24tY2FyZC1oZWFkZXIge1xyXG4gICAgcGFkZGluZzogMTZweCAxNnB4IDhweCAxNnB4O1xyXG4gIH1cclxuXHJcbiAgaW9uLWNhcmQtdGl0bGUge1xyXG4gICAgY29sb3I6ICNmZjZmMDA7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBmb250LXdlaWdodDogNjAwO1xyXG4gIH1cclxuXHJcbiAgaW9uLWNhcmQtY29udGVudCB7XHJcbiAgICBwYWRkaW5nOiAxMnB4IDE2cHggMTZweCAxNnB4O1xyXG4gIH1cclxufVxyXG5cclxuLy8gUHJpY2UgSXRlbVxyXG4ucHJpY2UtaXRlbSB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBwYWRkaW5nOiAxMHB4IDA7XHJcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHJnYmEoMjU1LCAxMTEsIDAsIDAuMSk7XHJcblxyXG4gICY6bGFzdC1jaGlsZCB7XHJcbiAgICBib3JkZXItYm90dG9tOiBub25lO1xyXG4gIH1cclxuXHJcbiAgLnByaWNlLWxhYmVsIHtcclxuICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgIGNvbG9yOiAjNjY2O1xyXG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICB9XHJcblxyXG4gIC5wcmljZS12YWx1ZSB7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBjb2xvcjogI2ZmNmYwMDtcclxuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgfVxyXG59XHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_zakat-emas_zakat-emas_module_ts.js.map