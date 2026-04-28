"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_zakat-tabungan_zakat-tabungan_module_ts"],{

/***/ 953
/*!***********************************************************************!*\
  !*** ./src/app/pages/zakat-tabungan/zakat-tabungan-routing.module.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatTabunganPageRoutingModule: () => (/* binding */ ZakatTabunganPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _zakat_tabungan_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zakat-tabungan.page */ 6267);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _zakat_tabungan_page__WEBPACK_IMPORTED_MODULE_1__.ZakatTabunganPage
}];
class ZakatTabunganPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatTabunganPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatTabunganPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: ZakatTabunganPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](ZakatTabunganPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 8032
/*!***************************************************************!*\
  !*** ./src/app/pages/zakat-tabungan/zakat-tabungan.module.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatTabunganPageModule: () => (/* binding */ ZakatTabunganPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 3855);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _zakat_tabungan_routing_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./zakat-tabungan-routing.module */ 953);
/* harmony import */ var _zakat_tabungan_page__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./zakat-tabungan.page */ 6267);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;







class ZakatTabunganPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatTabunganPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatTabunganPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineNgModule"]({
    type: ZakatTabunganPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClientModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule, _zakat_tabungan_routing_module__WEBPACK_IMPORTED_MODULE_4__.ZakatTabunganPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsetNgModuleScope"](ZakatTabunganPageModule, {
    declarations: [_zakat_tabungan_page__WEBPACK_IMPORTED_MODULE_5__.ZakatTabunganPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClientModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule, _zakat_tabungan_routing_module__WEBPACK_IMPORTED_MODULE_4__.ZakatTabunganPageRoutingModule]
  });
})();

/***/ },

/***/ 6267
/*!*************************************************************!*\
  !*** ./src/app/pages/zakat-tabungan/zakat-tabungan.page.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatTabunganPage: () => (/* binding */ ZakatTabunganPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _services_logam_mulia_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/logam-mulia.service */ 1319);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;






function ZakatTabunganPage_ion_card_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-card", 25)(1, "ion-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "Mengambil harga dari logammulia.com...");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
}
function ZakatTabunganPage_ion_card_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-card", 26)(1, "ion-card-content")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r0.priceError);
  }
}
function ZakatTabunganPage_ion_card_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-card", 27)(1, "ion-card-header")(2, "ion-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Harga Emas Realtime");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ion-card-content")(5, "div", 28)(6, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7, "Harga per gram:");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "span", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.hargaEmas));
  }
}
function ZakatTabunganPage_div_40_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 31)(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, "--- HASIL PERHITUNGAN ---");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 32)(4, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Nisab (85 gram emas):");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 32)(9, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "Total Tabungan:");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](14, "ion-icon", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "div", 39)(18, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19, "Zakat yang harus dibayar:");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](23, "ion-icon", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "div")(25, "p")(26, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](27, "Catatan:");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "Zakat dihitung 2.5% dari tabungan jika total tabungan mencapai nisab (85 gram emas).");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, "Harga emas bisa disesuaikan sesuai pasar saat ini.");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.nisab));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.tabungan));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("wajib", ctx_r0.status === "Wajib Zakat")("tidak-wajib", ctx_r0.status === "Tidak Wajib Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("name", ctx_r0.status === "Wajib Zakat" ? "checkmark-circle" : "close-circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Status: ", ctx_r0.status);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.zakat));
  }
}
function ZakatTabunganPage_div_41_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "ion-icon", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Masukkan jumlah tabungan dan harga emas untuk menghitung zakat tabungan");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
}
class ZakatTabunganPage {
  constructor(router, logamMuliaService) {
    this.router = router;
    this.logamMuliaService = logamMuliaService;
    this.tabungan = 0;
    this.hargaEmas = 0;
    this.nisab = 0;
    this.zakat = 0;
    this.status = '';
    this.hasCalculated = false;
    // New properties for API integration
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
        this.hargaEmas = prices.amasPerGram;
        this.isLoadingPrice = false;
        console.log('Harga emas berhasil dimuat:', this.hargaEmas);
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
  // Auto-calculate saat input berubah
  onInputChange() {
    if (this.tabungan > 0 && this.hargaEmas > 0) {
      this.hitungZakat();
    } else {
      this.hasCalculated = false;
    }
  }
  hitungZakat() {
    // Validasi input
    if (!this.tabungan || !this.hargaEmas || this.tabungan <= 0 || this.hargaEmas <= 0) {
      this.hasCalculated = false;
      return;
    }
    // Hitung nisab (85 gram emas)
    this.nisab = 85 * this.hargaEmas;
    // Cek wajib zakat
    if (this.tabungan >= this.nisab) {
      this.status = 'Wajib Zakat';
      this.zakat = 0.025 * this.tabungan;
    } else {
      this.status = 'Tidak Wajib Zakat';
      this.zakat = 0;
    }
    this.hasCalculated = true;
  }
  // Format angka ke rupiah
  formatRupiah(angka) {
    return angka.toLocaleString('id-ID', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  }
  goBack() {
    this.router.navigate(['/kalkulator']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatTabunganPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatTabunganPage)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_services_logam_mulia_service__WEBPACK_IMPORTED_MODULE_2__.LogamMuliaService));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: ZakatTabunganPage,
    selectors: [["app-zakat-tabungan"]],
    standalone: false,
    decls: 42,
    vars: 10,
    consts: [[3, "translucent"], ["slot", "start"], ["defaultHref", "/kalkulator"], ["slot", "end"], [3, "click", "disabled"], ["name", "refresh"], [1, "zakat-tabungan-content", 3, "fullscreen"], [1, "calculator-container"], [1, "info-header"], ["name", "wallet-outline"], ["class", "loading-card", 4, "ngIf"], ["color", "warning", "class", "error-card", 4, "ngIf"], ["class", "price-info-card", 4, "ngIf"], [1, "card", "input-card"], [1, "form-group"], ["for", "tabungan"], [1, "input-wrapper"], [1, "currency"], ["id", "tabungan", "type", "number", "inputmode", "decimal", "placeholder", "0", 3, "ngModelChange", "ngModel"], ["for", "hargaEmas"], ["id", "hargaEmas", "type", "number", "inputmode", "decimal", "placeholder", "0", 3, "ngModelChange", "ngModel"], ["expand", "block", "color", "success", 1, "calculate-btn", 3, "click"], ["name", "calculator-outline", "slot", "start"], ["class", "card result-card", 4, "ngIf"], ["class", "empty-state", 4, "ngIf"], [1, "loading-card"], ["color", "warning", 1, "error-card"], [1, "price-info-card"], [1, "price-item"], [1, "price-label"], [1, "price-value"], [1, "card", "result-card"], [1, "result-row"], [1, "label"], [1, "value", "bold"], [1, "value"], [1, "status-box"], [3, "name"], [1, "status-text"], [1, "zakat-box"], [1, "amount"], [1, "info-box"], ["name", "information-circle-outline"], [1, "empty-state"], ["name", "calculator-outline"]],
    template: function ZakatTabunganPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Zakat Tabungan");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "ion-buttons", 3)(7, "ion-button", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ZakatTabunganPage_Template_ion_button_click_7_listener() {
          return ctx.refreshPrice();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "ion-icon", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "ion-content", 6)(10, "div", 7)(11, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](12, "ion-icon", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "Kalkulator Zakat Tabungan");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16, "Sesuai dengan nisab emas (85 gram)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](17, ZakatTabunganPage_ion_card_17_Template, 5, 0, "ion-card", 10)(18, ZakatTabunganPage_ion_card_18_Template, 4, 1, "ion-card", 11)(19, ZakatTabunganPage_ion_card_19_Template, 10, 1, "ion-card", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "div", 13)(21, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "=== INPUT ===");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "div", 14)(24, "label", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "Jumlah Tabungan:");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "div", 16)(27, "span", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, "Rp");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "ion-input", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function ZakatTabunganPage_Template_ion_input_ngModelChange_29_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.tabungan, $event) || (ctx.tabungan = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function ZakatTabunganPage_Template_ion_input_ngModelChange_29_listener() {
          return ctx.onInputChange();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "div", 14)(31, "label", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, "Harga Emas per Gram:");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "div", 16)(34, "span", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](35, "Rp");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](36, "ion-input", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function ZakatTabunganPage_Template_ion_input_ngModelChange_36_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.hargaEmas, $event) || (ctx.hargaEmas = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function ZakatTabunganPage_Template_ion_input_ngModelChange_36_listener() {
          return ctx.onInputChange();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "ion-button", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ZakatTabunganPage_Template_ion_button_click_37_listener() {
          return ctx.hitungZakat();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](38, "ion-icon", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](39, " Hitung Zakat ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](40, ZakatTabunganPage_div_40_Template, 32, 9, "div", 23)(41, ZakatTabunganPage_div_41_Template, 4, 0, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx.isLoadingPrice);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.isLoadingPrice);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.priceError);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.isLoadingPrice && ctx.hargaEmas > 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.tabungan);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.hargaEmas);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.hasCalculated);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.hasCalculated);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCardContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCardHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCardTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonSpinner, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.NumericValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonBackButton],
    styles: [".zakat-tabungan-content[_ngcontent-%COMP%] {\n  --background: #f5f7fa;\n  --padding: 0;\n}\n\n.calculator-container[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #f5f7fa 0%, #e8f5e9 100%);\n  min-height: 100vh;\n  padding: 20px;\n  font-family: \"Segoe UI\", Tahoma, Geneva, Verdana, sans-serif;\n}\n.calculator-container[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 30px;\n  color: #1f7a1f;\n}\n.calculator-container[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  color: #1f7a1f;\n  margin-bottom: 10px;\n}\n.calculator-container[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: bold;\n  margin: 0 0 5px 0;\n}\n.calculator-container[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #666;\n  margin: 0;\n}\n.calculator-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 15px;\n  padding: 20px;\n  margin-bottom: 20px;\n  box-shadow: 0 4px 12px rgba(31, 122, 31, 0.1);\n  border-left: 5px solid #1f7a1f;\n}\n.calculator-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n  font-size: 16px;\n  font-weight: bold;\n  margin: 0 0 15px 0;\n  padding-bottom: 10px;\n  border-bottom: 2px solid #e8f5e9;\n}\n.calculator-container[_ngcontent-%COMP%]   .input-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  margin-bottom: 15px;\n  position: relative;\n}\n.calculator-container[_ngcontent-%COMP%]   .input-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 600;\n  color: #333;\n  margin-bottom: 8px;\n  font-size: 14px;\n}\n.calculator-container[_ngcontent-%COMP%]   .input-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n.calculator-container[_ngcontent-%COMP%]   .input-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   ion-input[_ngcontent-%COMP%] {\n  --padding-start: 40px;\n  --padding-end: 12px;\n  --padding-top: 12px;\n  --padding-bottom: 12px;\n  --color: #333 !important;\n  border: 2px solid #ddd;\n  border-radius: 10px;\n  font-size: 16px;\n  transition: all 0.3s ease;\n  flex: 1;\n  background: white !important;\n}\n.calculator-container[_ngcontent-%COMP%]   .input-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   ion-input[_ngcontent-%COMP%]:focus {\n  --color: #1f7a1f;\n  border-color: #1f7a1f;\n  box-shadow: 0 0 0 3px rgba(31, 122, 31, 0.1);\n}\n.calculator-container[_ngcontent-%COMP%]   .input-card[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   .currency[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  color: #999;\n  font-weight: 600;\n  font-size: 14px;\n  pointer-events: none;\n}\n.calculator-container[_ngcontent-%COMP%]   .input-card[_ngcontent-%COMP%]   .calculate-btn[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #1f7a1f 0%, #2e9e4e 100%);\n  --box-shadow: 0 4px 8px rgba(31, 122, 31, 0.3);\n  margin-top: 10px;\n  font-weight: 600;\n  letter-spacing: 0.5px;\n  height: 50px;\n}\n.calculator-container[_ngcontent-%COMP%]   .input-card[_ngcontent-%COMP%]   .calculate-btn[_ngcontent-%COMP%]:active {\n  --box-shadow: 0 2px 4px rgba(31, 122, 31, 0.3);\n  transform: scale(0.98);\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideIn 0.5s ease;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .result-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 0;\n  border-bottom: 1px solid #f0f0f0;\n  font-size: 15px;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .result-row[_ngcontent-%COMP%]:last-of-type {\n  border-bottom: none;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .result-row[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  color: #666;\n  font-weight: 500;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .result-row[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\n  color: #333;\n  font-weight: 600;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .result-row[_ngcontent-%COMP%]   .value.bold[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n  font-size: 16px;\n  font-weight: 700;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .status-box[_ngcontent-%COMP%] {\n  margin: 15px 0;\n  padding: 15px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-weight: 600;\n  animation: _ngcontent-%COMP%_fadeIn 0.4s ease;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .status-box[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .status-box[_ngcontent-%COMP%]   .status-text[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .status-box.wajib[_ngcontent-%COMP%] {\n  background: #c8e6c9;\n  color: #1f7a1f;\n  border: 2px solid #1f7a1f;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .status-box.wajib[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .status-box.tidak-wajib[_ngcontent-%COMP%] {\n  background: #f8d7da;\n  color: #dc3545;\n  border: 2px solid #dc3545;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .status-box.tidak-wajib[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: #dc3545;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .zakat-box[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);\n  padding: 15px;\n  border-radius: 10px;\n  margin: 15px 0;\n  border-left: 5px solid #1f7a1f;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .zakat-box[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  color: #666;\n  font-weight: 500;\n  font-size: 14px;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .zakat-box[_ngcontent-%COMP%]   .amount[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n  font-size: 22px;\n  font-weight: 700;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .info-box[_ngcontent-%COMP%] {\n  background: #f0f4ff;\n  padding: 12px;\n  border-radius: 10px;\n  margin-top: 15px;\n  border-left: 4px solid #2196f3;\n  display: flex;\n  gap: 10px;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .info-box[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: #2196f3;\n  font-size: 20px;\n  flex-shrink: 0;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .info-box[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #555;\n  line-height: 1.5;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .info-box[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 5px 0;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .info-box[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:first-child {\n  margin-top: 0;\n}\n.calculator-container[_ngcontent-%COMP%]   .result-card[_ngcontent-%COMP%]   .info-box[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.calculator-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 40px 20px;\n  color: #999;\n}\n.calculator-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  color: #ddd;\n  margin-bottom: 15px;\n}\n.calculator-container[_ngcontent-%COMP%]   .empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  line-height: 1.6;\n}\n\n@keyframes _ngcontent-%COMP%_slideIn {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n\n\n@media (max-width: 480px) {\n  .calculator-container[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n  .calculator-container[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n  }\n  .calculator-container[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .calculator-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n}\n@media (min-width: 768px) {\n  .calculator-container[_ngcontent-%COMP%] {\n    max-width: 600px;\n    margin: 0 auto;\n  }\n}\n.loading-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #2196f3;\n  box-shadow: 0 2px 8px rgba(33, 150, 243, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n  background: linear-gradient(135deg, rgba(33, 150, 243, 0.02) 0%, rgba(33, 150, 243, 0.05) 100%);\n}\n.loading-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 20px;\n  gap: 12px;\n}\n.loading-card[_ngcontent-%COMP%]   ion-spinner[_ngcontent-%COMP%] {\n  color: #2196f3;\n}\n.loading-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #2196f3;\n  font-weight: 500;\n  font-size: 14px;\n}\n\n.error-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #ff9800;\n  box-shadow: 0 2px 8px rgba(255, 152, 0, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\n.error-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding: 16px;\n}\n.error-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #e65100;\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.price-info-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #ff6f00;\n  box-shadow: 0 2px 8px rgba(255, 111, 0, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n  background: linear-gradient(135deg, rgba(255, 111, 0, 0.02) 0%, rgba(255, 111, 0, 0.05) 100%);\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%] {\n  padding: 16px 16px 8px 16px;\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-title[_ngcontent-%COMP%] {\n  color: #ff6f00;\n  font-size: 14px;\n  font-weight: 600;\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding: 12px 16px 16px 16px;\n}\n\n.price-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 0;\n  border-bottom: 1px solid rgba(255, 111, 0, 0.1);\n}\n.price-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.price-item[_ngcontent-%COMP%]   .price-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #666;\n  font-weight: 500;\n}\n.price-item[_ngcontent-%COMP%]   .price-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #ff6f00;\n  font-weight: 700;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvemFrYXQtdGFidW5nYW4vemFrYXQtdGFidW5nYW4ucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UscUJBQUE7RUFDQSxZQUFBO0FBQ0Y7O0FBRUE7RUFDRSw2REFBQTtFQUNBLGlCQUFBO0VBQ0EsYUFBQTtFQUNBLDREQUFBO0FBQ0Y7QUFDRTtFQUNFLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxjQUFBO0FBQ0o7QUFDSTtFQUNFLGVBQUE7RUFDQSxjQUFBO0VBQ0EsbUJBQUE7QUFDTjtBQUVJO0VBQ0UsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsaUJBQUE7QUFBTjtBQUdJO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxTQUFBO0FBRE47QUFLRTtFQUNFLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSw2Q0FBQTtFQUNBLDhCQUFBO0FBSEo7QUFLSTtFQUNFLGNBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLG9CQUFBO0VBQ0EsZ0NBQUE7QUFITjtBQVFJO0VBQ0UsbUJBQUE7RUFDQSxrQkFBQTtBQU5OO0FBUU07RUFDRSxjQUFBO0VBQ0EsZ0JBQUE7RUFDQSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxlQUFBO0FBTlI7QUFTTTtFQUNFLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0FBUFI7QUFVTTtFQUNFLHFCQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLHNCQUFBO0VBQ0Esd0JBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtFQUNBLHlCQUFBO0VBQ0EsT0FBQTtFQUNBLDRCQUFBO0FBUlI7QUFVUTtFQUNFLGdCQUFBO0VBQ0EscUJBQUE7RUFDQSw0Q0FBQTtBQVJWO0FBWU07RUFDRSxrQkFBQTtFQUNBLFVBQUE7RUFDQSxXQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0Esb0JBQUE7QUFWUjtBQWNJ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QUFBO0VBQ0EsbUJBQUE7RUFDQSw2RkFBQTtBQXhERjtBQTBERTtFQUNFLDJCQUFBO0FBeERKO0FBMkRFO0VBQ0UsY0FBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtBQXpESjtBQTRERTtFQUNFLDRCQUFBO0FBMURKOztBQStEQTtFQUNFLGFBQUE7RUFDQSw4QkFBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtFQUNBLCtDQUFBO0FBNURGO0FBOERFO0VBQ0UsbUJBQUE7QUE1REo7QUErREU7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLGdCQUFBO0FBN0RKO0FBZ0VFO0VBQ0UsZUFBQTtFQUNBLGNBQUE7RUFDQSxnQkFBQTtBQTlESiIsInNvdXJjZXNDb250ZW50IjpbIi56YWthdC10YWJ1bmdhbi1jb250ZW50IHtcclxuICAtLWJhY2tncm91bmQ6ICNmNWY3ZmE7XHJcbiAgLS1wYWRkaW5nOiAwO1xyXG59XHJcblxyXG4uY2FsY3VsYXRvci1jb250YWluZXIge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmNWY3ZmEgMCUsICNlOGY1ZTkgMTAwJSk7XHJcbiAgbWluLWhlaWdodDogMTAwdmg7XHJcbiAgcGFkZGluZzogMjBweDtcclxuICBmb250LWZhbWlseTogJ1NlZ29lIFVJJywgVGFob21hLCBHZW5ldmEsIFZlcmRhbmEsIHNhbnMtc2VyaWY7XHJcblxyXG4gIC5pbmZvLWhlYWRlciB7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAzMHB4O1xyXG4gICAgY29sb3I6ICMxZjdhMWY7XHJcblxyXG4gICAgaW9uLWljb24ge1xyXG4gICAgICBmb250LXNpemU6IDQ4cHg7XHJcbiAgICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgICBtYXJnaW4tYm90dG9tOiAxMHB4O1xyXG4gICAgfVxyXG5cclxuICAgIGgxIHtcclxuICAgICAgZm9udC1zaXplOiAyNHB4O1xyXG4gICAgICBmb250LXdlaWdodDogYm9sZDtcclxuICAgICAgbWFyZ2luOiAwIDAgNXB4IDA7XHJcbiAgICB9XHJcblxyXG4gICAgcCB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgICAgY29sb3I6ICM2NjY7XHJcbiAgICAgIG1hcmdpbjogMDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5jYXJkIHtcclxuICAgIGJhY2tncm91bmQ6IHdoaXRlO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTVweDtcclxuICAgIHBhZGRpbmc6IDIwcHg7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG4gICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjEpO1xyXG4gICAgYm9yZGVyLWxlZnQ6IDVweCBzb2xpZCAjMWY3YTFmO1xyXG5cclxuICAgIGgyIHtcclxuICAgICAgY29sb3I6ICMxZjdhMWY7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTZweDtcclxuICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgICAgIG1hcmdpbjogMCAwIDE1cHggMDtcclxuICAgICAgcGFkZGluZy1ib3R0b206IDEwcHg7XHJcbiAgICAgIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAjZThmNWU5O1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLmlucHV0LWNhcmQge1xyXG4gICAgLmZvcm0tZ3JvdXAge1xyXG4gICAgICBtYXJnaW4tYm90dG9tOiAxNXB4O1xyXG4gICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcblxyXG4gICAgICBsYWJlbCB7XHJcbiAgICAgICAgZGlzcGxheTogYmxvY2s7XHJcbiAgICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgICAgICBjb2xvcjogIzMzMztcclxuICAgICAgICBtYXJnaW4tYm90dG9tOiA4cHg7XHJcbiAgICAgICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgICB9XHJcblxyXG4gICAgICAuaW5wdXQtd3JhcHBlciB7XHJcbiAgICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgICAgfVxyXG5cclxuICAgICAgaW9uLWlucHV0IHtcclxuICAgICAgICAtLXBhZGRpbmctc3RhcnQ6IDQwcHg7XHJcbiAgICAgICAgLS1wYWRkaW5nLWVuZDogMTJweDtcclxuICAgICAgICAtLXBhZGRpbmctdG9wOiAxMnB4O1xyXG4gICAgICAgIC0tcGFkZGluZy1ib3R0b206IDEycHg7XHJcbiAgICAgICAgLS1jb2xvcjogIzMzMyAhaW1wb3J0YW50O1xyXG4gICAgICAgIGJvcmRlcjogMnB4IHNvbGlkICNkZGQ7XHJcbiAgICAgICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgICAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICAgICAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxuICAgICAgICBmbGV4OiAxO1xyXG4gICAgICAgIGJhY2tncm91bmQ6IHdoaXRlICFpbXBvcnRhbnQ7XHJcblxyXG4gICAgICAgICY6Zm9jdXMge1xyXG4gICAgICAgICAgLS1jb2xvcjogIzFmN2ExZjtcclxuICAgICAgICAgIGJvcmRlci1jb2xvcjogIzFmN2ExZjtcclxuICAgICAgICAgIGJveC1zaGFkb3c6IDAgMCAwIDNweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjEpO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG5cclxuICAgICAgLmN1cnJlbmN5IHtcclxuICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgICAgbGVmdDogMTJweDtcclxuICAgICAgICBjb2xvcjogIzk5OTtcclxuICAgICAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgICAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC5jYWxjdWxhdGUtYnRuIHtcclxuICAgICAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmIDAlLCAjMmU5ZTRlIDEwMCUpO1xyXG4gICAgICAtLWJveC1zaGFkb3c6IDAgNHB4IDhweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjMpO1xyXG4gICAgICBtYXJnaW4tdG9wOiAxMHB4O1xyXG4gICAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgICBsZXR0ZXItc3BhY2luZzogMC41cHg7XHJcbiAgICAgIGhlaWdodDogNTBweDtcclxuXHJcbiAgICAgICY6YWN0aXZlIHtcclxuICAgICAgICAtLWJveC1zaGFkb3c6IDAgMnB4IDRweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjMpO1xyXG4gICAgICAgIHRyYW5zZm9ybTogc2NhbGUoMC45OCk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5yZXN1bHQtY2FyZCB7XHJcbiAgICBhbmltYXRpb246IHNsaWRlSW4gMC41cyBlYXNlO1xyXG5cclxuICAgIC5yZXN1bHQtcm93IHtcclxuICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgICBwYWRkaW5nOiAxMnB4IDA7XHJcbiAgICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZjBmMGYwO1xyXG4gICAgICBmb250LXNpemU6IDE1cHg7XHJcblxyXG4gICAgICAmOmxhc3Qtb2YtdHlwZSB7XHJcbiAgICAgICAgYm9yZGVyLWJvdHRvbTogbm9uZTtcclxuICAgICAgfVxyXG5cclxuICAgICAgLmxhYmVsIHtcclxuICAgICAgICBjb2xvcjogIzY2NjtcclxuICAgICAgICBmb250LXdlaWdodDogNTAwO1xyXG4gICAgICB9XHJcblxyXG4gICAgICAudmFsdWUge1xyXG4gICAgICAgIGNvbG9yOiAjMzMzO1xyXG4gICAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcblxyXG4gICAgICAgICYuYm9sZCB7XHJcbiAgICAgICAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgICAgICAgIGZvbnQtc2l6ZTogMTZweDtcclxuICAgICAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLnN0YXR1cy1ib3gge1xyXG4gICAgICBtYXJnaW46IDE1cHggMDtcclxuICAgICAgcGFkZGluZzogMTVweDtcclxuICAgICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgICAgZ2FwOiAxMHB4O1xyXG4gICAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgICBhbmltYXRpb246IGZhZGVJbiAwLjRzIGVhc2U7XHJcblxyXG4gICAgICBpb24taWNvbiB7XHJcbiAgICAgICAgZm9udC1zaXplOiAyNHB4O1xyXG4gICAgICB9XHJcblxyXG4gICAgICAuc3RhdHVzLXRleHQge1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMTVweDtcclxuICAgICAgfVxyXG5cclxuICAgICAgJi53YWppYiB7XHJcbiAgICAgICAgYmFja2dyb3VuZDogI2M4ZTZjOTtcclxuICAgICAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgICAgICBib3JkZXI6IDJweCBzb2xpZCAjMWY3YTFmO1xyXG5cclxuICAgICAgICBpb24taWNvbiB7XHJcbiAgICAgICAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuXHJcbiAgICAgICYudGlkYWstd2FqaWIge1xyXG4gICAgICAgIGJhY2tncm91bmQ6ICNmOGQ3ZGE7XHJcbiAgICAgICAgY29sb3I6ICNkYzM1NDU7XHJcbiAgICAgICAgYm9yZGVyOiAycHggc29saWQgI2RjMzU0NTtcclxuXHJcbiAgICAgICAgaW9uLWljb24ge1xyXG4gICAgICAgICAgY29sb3I6ICNkYzM1NDU7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLnpha2F0LWJveCB7XHJcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNlOGY1ZTkgMCUsICNjOGU2YzkgMTAwJSk7XHJcbiAgICAgIHBhZGRpbmc6IDE1cHg7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgICAgIG1hcmdpbjogMTVweCAwO1xyXG4gICAgICBib3JkZXItbGVmdDogNXB4IHNvbGlkICMxZjdhMWY7XHJcblxyXG4gICAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgICBnYXA6IDVweDtcclxuXHJcbiAgICAgIC5sYWJlbCB7XHJcbiAgICAgICAgY29sb3I6ICM2NjY7XHJcbiAgICAgICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICAgICAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC5hbW91bnQge1xyXG4gICAgICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMjJweDtcclxuICAgICAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLmluZm8tYm94IHtcclxuICAgICAgYmFja2dyb3VuZDogI2YwZjRmZjtcclxuICAgICAgcGFkZGluZzogMTJweDtcclxuICAgICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgICAgbWFyZ2luLXRvcDogMTVweDtcclxuICAgICAgYm9yZGVyLWxlZnQ6IDRweCBzb2xpZCAjMjE5NmYzO1xyXG4gICAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgICBnYXA6IDEwcHg7XHJcblxyXG4gICAgICBpb24taWNvbiB7XHJcbiAgICAgICAgY29sb3I6ICMyMTk2ZjM7XHJcbiAgICAgICAgZm9udC1zaXplOiAyMHB4O1xyXG4gICAgICAgIGZsZXgtc2hyaW5rOiAwO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBkaXYge1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgICAgICBjb2xvcjogIzU1NTtcclxuICAgICAgICBsaW5lLWhlaWdodDogMS41O1xyXG5cclxuICAgICAgICBwIHtcclxuICAgICAgICAgIG1hcmdpbjogNXB4IDA7XHJcblxyXG4gICAgICAgICAgJjpmaXJzdC1jaGlsZCB7XHJcbiAgICAgICAgICAgIG1hcmdpbi10b3A6IDA7XHJcbiAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgJjpsYXN0LWNoaWxkIHtcclxuICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogMDtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5lbXB0eS1zdGF0ZSB7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nOiA0MHB4IDIwcHg7XHJcbiAgICBjb2xvcjogIzk5OTtcclxuXHJcbiAgICBpb24taWNvbiB7XHJcbiAgICAgIGZvbnQtc2l6ZTogNjRweDtcclxuICAgICAgY29sb3I6ICNkZGQ7XHJcbiAgICAgIG1hcmdpbi1ib3R0b206IDE1cHg7XHJcbiAgICB9XHJcblxyXG4gICAgcCB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTVweDtcclxuICAgICAgbGluZS1oZWlnaHQ6IDEuNjtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbkBrZXlmcmFtZXMgc2xpZGVJbiB7XHJcbiAgZnJvbSB7XHJcbiAgICBvcGFjaXR5OiAwO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDEwcHgpO1xyXG4gIH1cclxuICB0byB7XHJcbiAgICBvcGFjaXR5OiAxO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gIH1cclxufVxyXG5cclxuQGtleWZyYW1lcyBmYWRlSW4ge1xyXG4gIGZyb20ge1xyXG4gICAgb3BhY2l0eTogMDtcclxuICB9XHJcbiAgdG8ge1xyXG4gICAgb3BhY2l0eTogMTtcclxuICB9XHJcbn1cclxuXHJcbi8qIFJlc3BvbnNpdmUgRGVzaWduICovXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA0ODBweCkge1xyXG4gIC5jYWxjdWxhdG9yLWNvbnRhaW5lciB7XHJcbiAgICBwYWRkaW5nOiAxNXB4O1xyXG5cclxuICAgIC5pbmZvLWhlYWRlciB7XHJcbiAgICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcblxyXG4gICAgICBoMSB7XHJcbiAgICAgICAgZm9udC1zaXplOiAyMHB4O1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLmNhcmQge1xyXG4gICAgICBwYWRkaW5nOiAxNXB4O1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuQG1lZGlhIChtaW4td2lkdGg6IDc2OHB4KSB7XHJcbiAgLmNhbGN1bGF0b3ItY29udGFpbmVyIHtcclxuICAgIG1heC13aWR0aDogNjAwcHg7XHJcbiAgICBtYXJnaW46IDAgYXV0bztcclxuICB9XHJcbn1cclxuXHJcbi8vIExvYWRpbmcgQ2FyZFxyXG4ubG9hZGluZy1jYXJkIHtcclxuICBib3JkZXItbGVmdDogNHB4IHNvbGlkICMyMTk2ZjM7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMzMsIDE1MCwgMjQzLCAwLjE1KTtcclxuICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDMzLCAxNTAsIDI0MywgMC4wMikgMCUsIHJnYmEoMzMsIDE1MCwgMjQzLCAwLjA1KSAxMDAlKTtcclxuXHJcbiAgaW9uLWNhcmQtY29udGVudCB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgZ2FwOiAxMnB4O1xyXG4gIH1cclxuXHJcbiAgaW9uLXNwaW5uZXIge1xyXG4gICAgY29sb3I6ICMyMTk2ZjM7XHJcbiAgfVxyXG5cclxuICBwIHtcclxuICAgIG1hcmdpbjogMDtcclxuICAgIGNvbG9yOiAjMjE5NmYzO1xyXG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICB9XHJcbn1cclxuXHJcbi8vIEVycm9yIENhcmRcclxuLmVycm9yLWNhcmQge1xyXG4gIGJvcmRlci1sZWZ0OiA0cHggc29saWQgI2ZmOTgwMDtcclxuICBib3gtc2hhZG93OiAwIDJweCA4cHggcmdiYSgyNTUsIDE1MiwgMCwgMC4xNSk7XHJcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcblxyXG4gIGlvbi1jYXJkLWNvbnRlbnQge1xyXG4gICAgcGFkZGluZzogMTZweDtcclxuICB9XHJcblxyXG4gIHAge1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gICAgY29sb3I6ICNlNjUxMDA7XHJcbiAgICBmb250LXNpemU6IDEzcHg7XHJcbiAgICBsaW5lLWhlaWdodDogMS41O1xyXG4gIH1cclxufVxyXG5cclxuLy8gUHJpY2UgSW5mbyBDYXJkXHJcbi5wcmljZS1pbmZvLWNhcmQge1xyXG4gIGJvcmRlci1sZWZ0OiA0cHggc29saWQgI2ZmNmYwMDtcclxuICBib3gtc2hhZG93OiAwIDJweCA4cHggcmdiYSgyNTUsIDExMSwgMCwgMC4xNSk7XHJcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgcmdiYSgyNTUsIDExMSwgMCwgMC4wMikgMCUsIHJnYmEoMjU1LCAxMTEsIDAsIDAuMDUpIDEwMCUpO1xyXG5cclxuICBpb24tY2FyZC1oZWFkZXIge1xyXG4gICAgcGFkZGluZzogMTZweCAxNnB4IDhweCAxNnB4O1xyXG4gIH1cclxuXHJcbiAgaW9uLWNhcmQtdGl0bGUge1xyXG4gICAgY29sb3I6ICNmZjZmMDA7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBmb250LXdlaWdodDogNjAwO1xyXG4gIH1cclxuXHJcbiAgaW9uLWNhcmQtY29udGVudCB7XHJcbiAgICBwYWRkaW5nOiAxMnB4IDE2cHggMTZweCAxNnB4O1xyXG4gIH1cclxufVxyXG5cclxuLy8gUHJpY2UgSXRlbVxyXG4ucHJpY2UtaXRlbSB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBwYWRkaW5nOiAxMHB4IDA7XHJcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHJnYmEoMjU1LCAxMTEsIDAsIDAuMSk7XHJcblxyXG4gICY6bGFzdC1jaGlsZCB7XHJcbiAgICBib3JkZXItYm90dG9tOiBub25lO1xyXG4gIH1cclxuXHJcbiAgLnByaWNlLWxhYmVsIHtcclxuICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgIGNvbG9yOiAjNjY2O1xyXG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICB9XHJcblxyXG4gIC5wcmljZS12YWx1ZSB7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBjb2xvcjogI2ZmNmYwMDtcclxuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgfVxyXG59XHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_zakat-tabungan_zakat-tabungan_module_ts.js.map