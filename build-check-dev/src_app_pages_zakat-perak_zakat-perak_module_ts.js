"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_zakat-perak_zakat-perak_module_ts"],{

/***/ 8319
/*!*****************************************************************!*\
  !*** ./src/app/pages/zakat-perak/zakat-perak-routing.module.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatPerakPageRoutingModule: () => (/* binding */ ZakatPerakPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _zakat_perak_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zakat-perak.page */ 2593);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _zakat_perak_page__WEBPACK_IMPORTED_MODULE_1__.ZakatPerakPage
}];
class ZakatPerakPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatPerakPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatPerakPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: ZakatPerakPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](ZakatPerakPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 446
/*!*********************************************************!*\
  !*** ./src/app/pages/zakat-perak/zakat-perak.module.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatPerakPageModule: () => (/* binding */ ZakatPerakPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 3855);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _zakat_perak_routing_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./zakat-perak-routing.module */ 8319);
/* harmony import */ var _zakat_perak_page__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./zakat-perak.page */ 2593);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;







class ZakatPerakPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatPerakPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatPerakPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineNgModule"]({
    type: ZakatPerakPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClientModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule, _zakat_perak_routing_module__WEBPACK_IMPORTED_MODULE_4__.ZakatPerakPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsetNgModuleScope"](ZakatPerakPageModule, {
    declarations: [_zakat_perak_page__WEBPACK_IMPORTED_MODULE_5__.ZakatPerakPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClientModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule, _zakat_perak_routing_module__WEBPACK_IMPORTED_MODULE_4__.ZakatPerakPageRoutingModule]
  });
})();

/***/ },

/***/ 2593
/*!*******************************************************!*\
  !*** ./src/app/pages/zakat-perak/zakat-perak.page.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatPerakPage: () => (/* binding */ ZakatPerakPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _services_logam_mulia_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/logam-mulia.service */ 1319);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;






function ZakatPerakPage_ion_card_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-card", 22)(1, "ion-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "Mengambil harga dari logammulia.com...");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
}
function ZakatPerakPage_ion_card_12_Template(rf, ctx) {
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
function ZakatPerakPage_ion_card_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-card", 24)(1, "ion-card-header")(2, "ion-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Harga Perak Realtime");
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
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.hargaPerakPerGram));
  }
}
function ZakatPerakPage_div_39_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 28)(1, "div", 29)(2, "p", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Zakat Perak Anda");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.hasilZakat));
  }
}
function ZakatPerakPage_div_40_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 32)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, "\u26A0\uFE0F Berat perak belum mencapai nisab (595 gram)");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
}
class ZakatPerakPage {
  constructor(router, logamMuliaService) {
    this.router = router;
    this.logamMuliaService = logamMuliaService;
    this.beratPerak = 0;
    this.hargaPerakPerGram = 0;
    this.hasilZakat = 0;
    this.NISAB_PERAK = 595; // gram
    this.isLoadingPrice = false;
    this.priceError = null;
  }
  ngOnInit() {
    this.loadLogamMuliaPrice();
  }
  /**
   * Mengambil harga perak dari logammulia.com
   */
  loadLogamMuliaPrice() {
    this.isLoadingPrice = true;
    this.priceError = null;
    this.logamMuliaService.getLogamMuliaPrice().subscribe({
      next: prices => {
        this.hargaPerakPerGram = prices.perakPerGram;
        this.isLoadingPrice = false;
        console.log('Harga perak berhasil dimuat:', this.hargaPerakPerGram);
      },
      error: error => {
        console.error('Gagal load harga perak:', error);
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
    const totalHarga = this.beratPerak * this.hargaPerakPerGram;
    const hargaNisab = this.NISAB_PERAK * this.hargaPerakPerGram;
    if (totalHarga >= hargaNisab) {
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
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatPerakPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatPerakPage)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_services_logam_mulia_service__WEBPACK_IMPORTED_MODULE_2__.LogamMuliaService));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: ZakatPerakPage,
    selectors: [["app-zakat-perak"]],
    standalone: false,
    decls: 41,
    vars: 10,
    consts: [[3, "translucent"], ["color", "success"], ["slot", "start"], ["defaultHref", "/kalkulator", "text", ""], [1, "ion-text-center"], ["slot", "end"], [3, "click", "disabled"], ["name", "refresh"], [1, "zakat-content", 3, "fullscreen"], [1, "content-container"], ["class", "loading-card", 4, "ngIf"], ["color", "warning", "class", "error-card", 4, "ngIf"], ["class", "price-info-card", 4, "ngIf"], [1, "header-section"], [1, "form-section"], [1, "form-group"], ["type", "number", "placeholder", "Masukkan berat perak", 1, "input-field", 3, "ngModelChange", "ngModel"], ["type", "number", "placeholder", "Masukkan harga perak per gram", 1, "input-field", 3, "ngModelChange", "ngModel"], [1, "info-box"], [1, "hitung-btn", 3, "click"], ["class", "result-section", 4, "ngIf"], ["class", "warning-box", 4, "ngIf"], [1, "loading-card"], ["color", "warning", 1, "error-card"], [1, "price-info-card"], [1, "price-item"], [1, "price-label"], [1, "price-value"], [1, "result-section"], [1, "result-box"], [1, "result-label"], [1, "result-value"], [1, "warning-box"]],
    template: function ZakatPerakPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Zakat Perak");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "ion-buttons", 5)(7, "ion-button", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ZakatPerakPage_Template_ion_button_click_7_listener() {
          return ctx.refreshPrice();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "ion-icon", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "ion-content", 8)(10, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](11, ZakatPerakPage_ion_card_11_Template, 5, 0, "ion-card", 10)(12, ZakatPerakPage_ion_card_12_Template, 4, 1, "ion-card", 11)(13, ZakatPerakPage_ion_card_13_Template, 10, 1, "ion-card", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "div", 13)(15, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16, "Hitung Zakat Perak");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, "Perak yang mencapai nisab (595 gram)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "div", 14)(20, "div", 15)(21, "label");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "Berat Perak (gram)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "ion-input", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function ZakatPerakPage_Template_ion_input_ngModelChange_23_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.beratPerak, $event) || (ctx.beratPerak = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "div", 15)(25, "label");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26, "Harga Perak per Gram (Rp)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "ion-input", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function ZakatPerakPage_Template_ion_input_ngModelChange_27_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.hargaPerakPerGram, $event) || (ctx.hargaPerakPerGram = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "div", 18)(29, "p")(30, "strong");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, "Nisab Perak:");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, " 595 gram");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "p")(34, "strong");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](35, "Persentase Zakat:");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, " 2.5%");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "button", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ZakatPerakPage_Template_button_click_37_listener() {
          return ctx.hitungZakat();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38, "HITUNG ZAKAT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](39, ZakatPerakPage_div_39_Template, 6, 1, "div", 20)(40, ZakatPerakPage_div_40_Template, 3, 0, "div", 21);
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
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.isLoadingPrice && ctx.hargaPerakPerGram > 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.beratPerak);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.hargaPerakPerGram);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.hasilZakat > 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.beratPerak > 0 && ctx.beratPerak < ctx.NISAB_PERAK && ctx.hasilZakat === 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCardContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCardHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonCardTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonSpinner, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.NumericValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonBackButton],
    styles: [".zakat-content[_ngcontent-%COMP%] {\n  --background: #f5f7fa;\n  --padding: 0;\n}\n\n.content-container[_ngcontent-%COMP%] {\n  padding: 20px 15px 30px;\n}\n\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 30px;\n  padding: 20px 0;\n}\n.header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 700;\n  color: #1f7a1f;\n  margin: 0 0 10px 0;\n}\n.header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #666;\n  margin: 0;\n}\n\n.form-section[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 20px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n  margin-bottom: 20px;\n}\n\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 600;\n  color: #333;\n  margin-bottom: 8px;\n}\n\n.input-field[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  border: 2px solid #e0e0e0;\n  border-radius: 8px;\n  --color: #333 !important;\n  transition: all 0.3s ease;\n}\n.input-field[_ngcontent-%COMP%]:focus {\n  border-color: #1f7a1f;\n  --color: #333 !important;\n}\n\n.info-box[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(31, 122, 31, 0.1), rgba(45, 156, 45, 0.1));\n  border-left: 4px solid #1f7a1f;\n  padding: 12px;\n  border-radius: 6px;\n  margin-bottom: 20px;\n}\n.info-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #333;\n  margin: 6px 0;\n}\n.info-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n}\n\n.hitung-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px;\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(31, 122, 31, 0.25);\n}\n.hitung-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n\n.result-section[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideUp 0.4s ease;\n}\n\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.result-box[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  border-radius: 12px;\n  padding: 25px;\n  text-align: center;\n  color: #fff;\n}\n\n.result-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.9;\n  margin: 0 0 8px 0;\n}\n\n.result-value[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 700;\n  margin: 0;\n}\n\n.warning-box[_ngcontent-%COMP%] {\n  background: rgba(255, 193, 7, 0.1);\n  border-left: 4px solid #ffc107;\n  padding: 12px;\n  border-radius: 6px;\n}\n.warning-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #856404;\n  margin: 0;\n}\n\n.loading-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #2196f3;\n  box-shadow: 0 2px 8px rgba(33, 150, 243, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n  background: linear-gradient(135deg, rgba(33, 150, 243, 0.02) 0%, rgba(33, 150, 243, 0.05) 100%);\n}\n.loading-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 20px;\n  gap: 12px;\n}\n.loading-card[_ngcontent-%COMP%]   ion-spinner[_ngcontent-%COMP%] {\n  color: #2196f3;\n}\n.loading-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #2196f3;\n  font-weight: 500;\n  font-size: 14px;\n}\n\n.error-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #ff9800;\n  box-shadow: 0 2px 8px rgba(255, 152, 0, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\n.error-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding: 16px;\n}\n.error-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #e65100;\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.price-info-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #ff6f00;\n  box-shadow: 0 2px 8px rgba(255, 111, 0, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n  background: linear-gradient(135deg, rgba(255, 111, 0, 0.02) 0%, rgba(255, 111, 0, 0.05) 100%);\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%] {\n  padding: 16px 16px 8px 16px;\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-title[_ngcontent-%COMP%] {\n  color: #ff6f00;\n  font-size: 14px;\n  font-weight: 600;\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding: 12px 16px 16px 16px;\n}\n\n.price-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 0;\n  border-bottom: 1px solid rgba(255, 111, 0, 0.1);\n}\n.price-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.price-item[_ngcontent-%COMP%]   .price-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #666;\n  font-weight: 500;\n}\n.price-item[_ngcontent-%COMP%]   .price-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #ff6f00;\n  font-weight: 700;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvemFrYXQtcGVyYWsvemFrYXQtcGVyYWsucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UscUJBQUE7RUFDQSxZQUFBO0FBQ0Y7O0FBRUE7RUFDRSx1QkFBQTtBQUNGOztBQUVBO0VBQ0Usa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7QUFDRjtBQUNFO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLGtCQUFBO0FBQ0o7QUFFRTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsU0FBQTtBQUFKOztBQUlBO0VBQ0UsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSx3Q0FBQTtFQUNBLG1CQUFBO0FBREY7O0FBSUE7RUFDRSxtQkFBQTtBQURGO0FBR0U7RUFDRSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsV0FBQTtFQUNBLGtCQUFBO0FBREo7O0FBS0E7RUFDRSxXQUFBO0VBQ0EsYUFBQTtFQUNBLHlCQUFBO0VBQ0Esa0JBQUE7RUFDQSx3QkFBQTtFQUNBLHlCQUFBO0FBRkY7QUFJRTtFQUNFLHFCQUFBO0VBQ0Esd0JBQUE7QUFGSjs7QUFNQTtFQUNFLG1GQUFBO0VBQ0EsOEJBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtBQUhGO0FBS0U7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLGFBQUE7QUFISjtBQUtJO0VBQ0UsY0FBQTtBQUhOOztBQVFBO0VBQ0UsV0FBQTtFQUNBLGFBQUE7RUFDQSw2REFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EseUJBQUE7RUFDQSw4Q0FBQTtBQUxGO0FBT0U7RUFDRSwyQkFBQTtBQUxKOztBQVNBO0VBQ0UsNEJBQUE7QUFORjs7QUFTQTtFQUNFO0lBQ0UsVUFBQTtJQUNBLDJCQUFBO0VBTkY7RUFRQTtJQUNFLFVBQUE7SUFDQSx3QkFBQTtFQU5GO0FBQ0Y7QUFTQTtFQUNFLDZEQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0FBUEY7O0FBVUE7RUFDRSxlQUFBO0VBQ0EsWUFBQTtFQUNBLGlCQUFBO0FBUEY7O0FBVUE7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxTQUFBO0FBUEY7O0FBVUE7RUFDRSxrQ0FBQTtFQUNBLDhCQUFBO0VBQ0EsYUFBQTtFQUNBLGtCQUFBO0FBUEY7QUFTRTtFQUNFLGVBQUE7RUFDQSxjQUFBO0VBQ0EsU0FBQTtBQVBKOztBQVlBO0VBQ0UsOEJBQUE7RUFDQSw4Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSwrRkFBQTtBQVRGO0FBV0U7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSxTQUFBO0FBVEo7QUFZRTtFQUNFLGNBQUE7QUFWSjtBQWFFO0VBQ0UsU0FBQTtFQUNBLGNBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7QUFYSjs7QUFnQkE7RUFDRSw4QkFBQTtFQUNBLDZDQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtBQWJGO0FBZUU7RUFDRSxhQUFBO0FBYko7QUFnQkU7RUFDRSxTQUFBO0VBQ0EsY0FBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtBQWRKOztBQW1CQTtFQUNFLDhCQUFBO0VBQ0EsNkNBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNkZBQUE7QUFoQkY7QUFrQkU7RUFDRSwyQkFBQTtBQWhCSjtBQW1CRTtFQUNFLGNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUFqQko7QUFvQkU7RUFDRSw0QkFBQTtBQWxCSjs7QUF1QkE7RUFDRSxhQUFBO0VBQ0EsOEJBQUE7RUFDQSxtQkFBQTtFQUNBLGVBQUE7RUFDQSwrQ0FBQTtBQXBCRjtBQXNCRTtFQUNFLG1CQUFBO0FBcEJKO0FBdUJFO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtBQXJCSjtBQXdCRTtFQUNFLGVBQUE7RUFDQSxjQUFBO0VBQ0EsZ0JBQUE7QUF0QkoiLCJzb3VyY2VzQ29udGVudCI6WyIuemFrYXQtY29udGVudCB7XHJcbiAgLS1iYWNrZ3JvdW5kOiAjZjVmN2ZhO1xyXG4gIC0tcGFkZGluZzogMDtcclxufVxyXG5cclxuLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICBwYWRkaW5nOiAyMHB4IDE1cHggMzBweDtcclxufVxyXG5cclxuLmhlYWRlci1zZWN0aW9uIHtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgbWFyZ2luLWJvdHRvbTogMzBweDtcclxuICBwYWRkaW5nOiAyMHB4IDA7XHJcblxyXG4gIGgyIHtcclxuICAgIGZvbnQtc2l6ZTogMjRweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgIG1hcmdpbjogMCAwIDEwcHggMDtcclxuICB9XHJcblxyXG4gIHAge1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgY29sb3I6ICM2NjY7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgfVxyXG59XHJcblxyXG4uZm9ybS1zZWN0aW9uIHtcclxuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgcGFkZGluZzogMjBweDtcclxuICBib3gtc2hhZG93OiAwIDJweCA4cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbn1cclxuXHJcbi5mb3JtLWdyb3VwIHtcclxuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG5cclxuICBsYWJlbCB7XHJcbiAgICBkaXNwbGF5OiBibG9jaztcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICBjb2xvcjogIzMzMztcclxuICAgIG1hcmdpbi1ib3R0b206IDhweDtcclxuICB9XHJcbn1cclxuXHJcbi5pbnB1dC1maWVsZCB7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbiAgcGFkZGluZzogMTJweDtcclxuICBib3JkZXI6IDJweCBzb2xpZCAjZTBlMGUwO1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICAtLWNvbG9yOiAjMzMzICFpbXBvcnRhbnQ7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxuXHJcbiAgJjpmb2N1cyB7XHJcbiAgICBib3JkZXItY29sb3I6ICMxZjdhMWY7XHJcbiAgICAtLWNvbG9yOiAjMzMzICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG59XHJcblxyXG4uaW5mby1ib3gge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMzEsIDEyMiwgMzEsIDAuMSksIHJnYmEoNDUsIDE1NiwgNDUsIDAuMSkpO1xyXG4gIGJvcmRlci1sZWZ0OiA0cHggc29saWQgIzFmN2ExZjtcclxuICBwYWRkaW5nOiAxMnB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDZweDtcclxuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG5cclxuICBwIHtcclxuICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgIGNvbG9yOiAjMzMzO1xyXG4gICAgbWFyZ2luOiA2cHggMDtcclxuXHJcbiAgICBzdHJvbmcge1xyXG4gICAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbi5oaXR1bmctYnRuIHtcclxuICB3aWR0aDogMTAwJTtcclxuICBwYWRkaW5nOiAxNHB4O1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxZjdhMWYgMCUsICMyZDljMmQgMTAwJSk7XHJcbiAgY29sb3I6ICNmZmY7XHJcbiAgYm9yZGVyOiBub25lO1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICBmb250LXNpemU6IDE0cHg7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxuICBib3gtc2hhZG93OiAwIDRweCAxMnB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMjUpO1xyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICB9XHJcbn1cclxuXHJcbi5yZXN1bHQtc2VjdGlvbiB7XHJcbiAgYW5pbWF0aW9uOiBzbGlkZVVwIDAuNHMgZWFzZTtcclxufVxyXG5cclxuQGtleWZyYW1lcyBzbGlkZVVwIHtcclxuICBmcm9tIHtcclxuICAgIG9wYWNpdHk6IDA7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMjBweCk7XHJcbiAgfVxyXG4gIHRvIHtcclxuICAgIG9wYWNpdHk6IDE7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XHJcbiAgfVxyXG59XHJcblxyXG4ucmVzdWx0LWJveCB7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzFmN2ExZiAwJSwgIzJkOWMyZCAxMDAlKTtcclxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gIHBhZGRpbmc6IDI1cHg7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIGNvbG9yOiAjZmZmO1xyXG59XHJcblxyXG4ucmVzdWx0LWxhYmVsIHtcclxuICBmb250LXNpemU6IDE0cHg7XHJcbiAgb3BhY2l0eTogMC45O1xyXG4gIG1hcmdpbjogMCAwIDhweCAwO1xyXG59XHJcblxyXG4ucmVzdWx0LXZhbHVlIHtcclxuICBmb250LXNpemU6IDI4cHg7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBtYXJnaW46IDA7XHJcbn1cclxuXHJcbi53YXJuaW5nLWJveCB7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDE5MywgNywgMC4xKTtcclxuICBib3JkZXItbGVmdDogNHB4IHNvbGlkICNmZmMxMDc7XHJcbiAgcGFkZGluZzogMTJweDtcclxuICBib3JkZXItcmFkaXVzOiA2cHg7XHJcblxyXG4gIHAge1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gICAgY29sb3I6ICM4NTY0MDQ7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBMb2FkaW5nIENhcmRcclxuLmxvYWRpbmctY2FyZCB7XHJcbiAgYm9yZGVyLWxlZnQ6IDRweCBzb2xpZCAjMjE5NmYzO1xyXG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDMzLCAxNTAsIDI0MywgMC4xNSk7XHJcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgcmdiYSgzMywgMTUwLCAyNDMsIDAuMDIpIDAlLCByZ2JhKDMzLCAxNTAsIDI0MywgMC4wNSkgMTAwJSk7XHJcblxyXG4gIGlvbi1jYXJkLWNvbnRlbnQge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgcGFkZGluZzogMjBweDtcclxuICAgIGdhcDogMTJweDtcclxuICB9XHJcblxyXG4gIGlvbi1zcGlubmVyIHtcclxuICAgIGNvbG9yOiAjMjE5NmYzO1xyXG4gIH1cclxuXHJcbiAgcCB7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBjb2xvcjogIzIxOTZmMztcclxuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBFcnJvciBDYXJkXHJcbi5lcnJvci1jYXJkIHtcclxuICBib3JkZXItbGVmdDogNHB4IHNvbGlkICNmZjk4MDA7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMjU1LCAxNTIsIDAsIDAuMTUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG5cclxuICBpb24tY2FyZC1jb250ZW50IHtcclxuICAgIHBhZGRpbmc6IDE2cHg7XHJcbiAgfVxyXG5cclxuICBwIHtcclxuICAgIG1hcmdpbjogMDtcclxuICAgIGNvbG9yOiAjZTY1MTAwO1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gICAgbGluZS1oZWlnaHQ6IDEuNTtcclxuICB9XHJcbn1cclxuXHJcbi8vIFByaWNlIEluZm8gQ2FyZFxyXG4ucHJpY2UtaW5mby1jYXJkIHtcclxuICBib3JkZXItbGVmdDogNHB4IHNvbGlkICNmZjZmMDA7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMjU1LCAxMTEsIDAsIDAuMTUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMjU1LCAxMTEsIDAsIDAuMDIpIDAlLCByZ2JhKDI1NSwgMTExLCAwLCAwLjA1KSAxMDAlKTtcclxuXHJcbiAgaW9uLWNhcmQtaGVhZGVyIHtcclxuICAgIHBhZGRpbmc6IDE2cHggMTZweCA4cHggMTZweDtcclxuICB9XHJcblxyXG4gIGlvbi1jYXJkLXRpdGxlIHtcclxuICAgIGNvbG9yOiAjZmY2ZjAwO1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICB9XHJcblxyXG4gIGlvbi1jYXJkLWNvbnRlbnQge1xyXG4gICAgcGFkZGluZzogMTJweCAxNnB4IDE2cHggMTZweDtcclxuICB9XHJcbn1cclxuXHJcbi8vIFByaWNlIEl0ZW1cclxuLnByaWNlLWl0ZW0ge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgcGFkZGluZzogMTBweCAwO1xyXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCByZ2JhKDI1NSwgMTExLCAwLCAwLjEpO1xyXG5cclxuICAmOmxhc3QtY2hpbGQge1xyXG4gICAgYm9yZGVyLWJvdHRvbTogbm9uZTtcclxuICB9XHJcblxyXG4gIC5wcmljZS1sYWJlbCB7XHJcbiAgICBmb250LXNpemU6IDEzcHg7XHJcbiAgICBjb2xvcjogIzY2NjtcclxuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XHJcbiAgfVxyXG5cclxuICAucHJpY2UtdmFsdWUge1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgY29sb3I6ICNmZjZmMDA7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gIH1cclxufVxyXG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_zakat-perak_zakat-perak_module_ts.js.map