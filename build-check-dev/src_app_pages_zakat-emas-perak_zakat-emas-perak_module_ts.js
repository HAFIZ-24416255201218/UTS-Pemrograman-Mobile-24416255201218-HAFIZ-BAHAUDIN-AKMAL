"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_zakat-emas-perak_zakat-emas-perak_module_ts"],{

/***/ 5933
/*!***************************************************************************!*\
  !*** ./src/app/pages/zakat-emas-perak/zakat-emas-perak-routing.module.ts ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatEmasPeakRoutingModule: () => (/* binding */ ZakatEmasPeakRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _zakat_emas_perak_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zakat-emas-perak.page */ 9631);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _zakat_emas_perak_page__WEBPACK_IMPORTED_MODULE_1__.ZakatEmasPeakPage
}];
class ZakatEmasPeakRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatEmasPeakRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatEmasPeakRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: ZakatEmasPeakRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](ZakatEmasPeakRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 8708
/*!*******************************************************************!*\
  !*** ./src/app/pages/zakat-emas-perak/zakat-emas-perak.module.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatEmasPeakPageModule: () => (/* binding */ ZakatEmasPeakPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 3855);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _zakat_emas_perak_routing_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./zakat-emas-perak-routing.module */ 5933);
/* harmony import */ var _zakat_emas_perak_page__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./zakat-emas-perak.page */ 9631);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;







class ZakatEmasPeakPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatEmasPeakPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatEmasPeakPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineNgModule"]({
    type: ZakatEmasPeakPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClientModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule, _zakat_emas_perak_routing_module__WEBPACK_IMPORTED_MODULE_4__.ZakatEmasPeakRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsetNgModuleScope"](ZakatEmasPeakPageModule, {
    declarations: [_zakat_emas_perak_page__WEBPACK_IMPORTED_MODULE_5__.ZakatEmasPeakPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClientModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonicModule, _zakat_emas_perak_routing_module__WEBPACK_IMPORTED_MODULE_4__.ZakatEmasPeakRoutingModule]
  });
})();

/***/ },

/***/ 9631
/*!*****************************************************************!*\
  !*** ./src/app/pages/zakat-emas-perak/zakat-emas-perak.page.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatEmasPeakPage: () => (/* binding */ ZakatEmasPeakPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _services_logam_mulia_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/logam-mulia.service */ 1319);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;






function ZakatEmasPeakPage_ion_card_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-card", 16)(1, "ion-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "Mengambil harga from logammulia.com...");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
}
function ZakatEmasPeakPage_ion_card_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-card", 17)(1, "ion-card-content")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r0.priceError);
  }
}
function ZakatEmasPeakPage_ion_card_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-card", 18)(1, "ion-card-header")(2, "ion-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Harga Realtime dari Logam Mulia");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "ion-card-content")(5, "div", 19)(6, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "Emas per gram:");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "div", 19)(11, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12, "Perak per gram:");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.hargaEmasPerGram));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.hargaPerakPerGram));
  }
}
function ZakatEmasPeakPage_div_22_ion_card_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-card", 31)(1, "ion-card-content")(2, "div", 32)(3, "p", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "Total Nilai Emas:");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "p", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "div", 32)(8, "p", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "Nisab Emas:");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "p", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](12, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "div", 36)(14, "p", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15, "Zakat yang Harus Dikeluarkan (2.5%):");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "p", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.beratEmas * ctx_r0.hargaEmasPerGram));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.NISAB_EMAS * ctx_r0.hargaEmasPerGram));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.hasilZakatEmas));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngClass", ctx_r0.hasilZakatEmas > 0 ? "wajib" : "tidak-wajib");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r0.hasilZakatEmas > 0 ? "\u2713 Wajib Zakat" : "\u2717 Tidak Wajib Zakat", " ");
  }
}
function ZakatEmasPeakPage_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 22)(1, "ion-card", 23)(2, "ion-card-content")(3, "div", 24)(4, "ion-label", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Berat Emas (gram)");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "ion-input", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("ngModelChange", function ZakatEmasPeakPage_div_22_Template_ion_input_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx_r0.beratEmas, $event) || (ctx_r0.beratEmas = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function ZakatEmasPeakPage_div_22_Template_ion_input_ngModelChange_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r0.onInputChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "div", 24)(8, "ion-label", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "Harga Emas per Gram (Rp)");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "ion-input", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("ngModelChange", function ZakatEmasPeakPage_div_22_Template_ion_input_ngModelChange_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx_r0.hargaEmasPerGram, $event) || (ctx_r0.hargaEmasPerGram = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function ZakatEmasPeakPage_div_22_Template_ion_input_ngModelChange_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r0.onInputChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 28)(12, "p")(13, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "Nisab Emas:");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "p", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](18, ZakatEmasPeakPage_div_22_ion_card_18_Template, 20, 5, "ion-card", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.beratEmas);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.hargaEmasPerGram);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r0.NISAB_EMAS, " gram");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Zakat wajib dikeluarkan jika emas mencapai nisab (", ctx_r0.NISAB_EMAS, "g)");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.hasCalculated);
  }
}
function ZakatEmasPeakPage_div_23_ion_card_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-card", 31)(1, "ion-card-content")(2, "div", 32)(3, "p", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "Total Nilai Perak:");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "p", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "div", 32)(8, "p", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "Nisab Perak:");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "p", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](12, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "div", 36)(14, "p", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15, "Zakat yang Harus Dikeluarkan (2.5%):");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "p", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.beratPerak * ctx_r0.hargaPerakPerGram));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.NISAB_PERAK * ctx_r0.hargaPerakPerGram));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Rp ", ctx_r0.formatRupiah(ctx_r0.hasilZakatPerak));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngClass", ctx_r0.hasilZakatPerak > 0 ? "wajib" : "tidak-wajib");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r0.hasilZakatPerak > 0 ? "\u2713 Wajib Zakat" : "\u2717 Tidak Wajib Zakat", " ");
  }
}
function ZakatEmasPeakPage_div_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 22)(1, "ion-card", 23)(2, "ion-card-content")(3, "div", 24)(4, "ion-label", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Berat Perak (gram)");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "ion-input", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("ngModelChange", function ZakatEmasPeakPage_div_23_Template_ion_input_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx_r0.beratPerak, $event) || (ctx_r0.beratPerak = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function ZakatEmasPeakPage_div_23_Template_ion_input_ngModelChange_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r0.onInputChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "div", 24)(8, "ion-label", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "Harga Perak per Gram (Rp)");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "ion-input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("ngModelChange", function ZakatEmasPeakPage_div_23_Template_ion_input_ngModelChange_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx_r0.hargaPerakPerGram, $event) || (ctx_r0.hargaPerakPerGram = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ngModelChange", function ZakatEmasPeakPage_div_23_Template_ion_input_ngModelChange_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r0.onInputChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 28)(12, "p")(13, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "Nisab Perak:");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "p", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](18, ZakatEmasPeakPage_div_23_ion_card_18_Template, 20, 5, "ion-card", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.beratPerak);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.hargaPerakPerGram);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r0.NISAB_PERAK, " gram");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Zakat wajib dikeluarkan jika perak mencapai nisab (", ctx_r0.NISAB_PERAK, "g)");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.hasCalculated);
  }
}
class ZakatEmasPeakPage {
  constructor(router, logamMuliaService) {
    this.router = router;
    this.logamMuliaService = logamMuliaService;
    // Menu Utama
    this.tipeLogam = 'emas';
    // Data Emas
    this.beratEmas = 0;
    this.hargaEmasPerGram = 0;
    this.hasilZakatEmas = 0;
    this.NISAB_EMAS = 85; // gram
    // Data Perak
    this.beratPerak = 0;
    this.hargaPerakPerGram = 0;
    this.hasilZakatPerak = 0;
    this.NISAB_PERAK = 595; // gram
    // Status
    this.hasCalculated = false;
    this.isLoadingPrice = false;
    this.priceError = null;
  }
  ngOnInit() {
    this.loadLogamMuliaPrice();
  }
  /**
   * Mengambil harga emas dan perak dari logammulia.com
   */
  loadLogamMuliaPrice() {
    this.isLoadingPrice = true;
    this.priceError = null;
    this.logamMuliaService.getLogamMuliaPrice().subscribe({
      next: prices => {
        this.hargaEmasPerGram = prices.amasPerGram;
        this.hargaPerakPerGram = prices.perakPerGram;
        this.isLoadingPrice = false;
        console.log('Harga berhasil dimuat:', {
          emas: this.hargaEmasPerGram,
          perak: this.hargaPerakPerGram
        });
      },
      error: error => {
        console.error('Gagal load harga:', error);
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
  // Auto-hitung saat input berubah
  onInputChange() {
    if (this.tipeLogam === 'emas') {
      if (this.beratEmas > 0 && this.hargaEmasPerGram > 0) {
        this.hitungZakatEmas();
      }
    } else {
      if (this.beratPerak > 0 && this.hargaPerakPerGram > 0) {
        this.hitungZakatPerak();
      }
    }
  }
  // Hitung Zakat Emas
  hitungZakatEmas() {
    if (!this.beratEmas || !this.hargaEmasPerGram || this.beratEmas <= 0 || this.hargaEmasPerGram <= 0) {
      this.hasCalculated = false;
      return;
    }
    const totalHarga = this.beratEmas * this.hargaEmasPerGram;
    const hargaNisab = this.NISAB_EMAS * this.hargaEmasPerGram;
    if (totalHarga >= hargaNisab) {
      this.hasilZakatEmas = totalHarga * 2.5 / 100;
    } else {
      this.hasilZakatEmas = 0;
    }
    this.hasCalculated = true;
  }
  // Hitung Zakat Perak
  hitungZakatPerak() {
    if (!this.beratPerak || !this.hargaPerakPerGram || this.beratPerak <= 0 || this.hargaPerakPerGram <= 0) {
      this.hasCalculated = false;
      return;
    }
    const totalHarga = this.beratPerak * this.hargaPerakPerGram;
    const hargaNisab = this.NISAB_PERAK * this.hargaPerakPerGram;
    if (totalHarga >= hargaNisab) {
      this.hasilZakatPerak = totalHarga * 2.5 / 100;
    } else {
      this.hasilZakatPerak = 0;
    }
    this.hasCalculated = true;
  }
  // Format ke rupiah
  formatRupiah(angka) {
    return angka.toLocaleString('id-ID', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
  }
  goBack() {
    this.router.navigate(['/kalkulator']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatEmasPeakPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatEmasPeakPage)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_services_logam_mulia_service__WEBPACK_IMPORTED_MODULE_3__.LogamMuliaService));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: ZakatEmasPeakPage,
    selectors: [["app-zakat-emas-perak"]],
    standalone: false,
    decls: 24,
    vars: 7,
    consts: [["color", "primary"], ["slot", "start"], ["defaultHref", "/kalkulator"], ["slot", "end"], [3, "click", "disabled"], ["name", "refresh"], [1, "zakat-emas-perak-content"], [1, "container"], ["class", "loading-card", 4, "ngIf"], ["color", "warning", "class", "error-card", 4, "ngIf"], ["class", "price-info-card", 4, "ngIf"], [1, "type-selector"], [3, "ngModelChange", "ionChange", "ngModel"], ["value", "emas"], ["value", "perak"], ["class", "content-tab", 4, "ngIf"], [1, "loading-card"], ["color", "warning", 1, "error-card"], [1, "price-info-card"], [1, "price-item"], [1, "price-label"], [1, "price-value"], [1, "content-tab"], [1, "calculator-card"], [1, "form-group"], ["position", "floating"], ["type", "number", "placeholder", "Masukkan berat emas", 3, "ngModelChange", "ngModel"], ["type", "number", "placeholder", "Masukkan harga emas per gram", 3, "ngModelChange", "ngModel"], [1, "nisab-info"], [1, "nisab-desc"], ["class", "result-card", 4, "ngIf"], [1, "result-card"], [1, "result-container"], [1, "result-label"], [1, "result-value"], [1, "divider"], [1, "result-container", "final"], [1, "status", 3, "ngClass"], ["type", "number", "placeholder", "Masukkan berat perak", 3, "ngModelChange", "ngModel"], ["type", "number", "placeholder", "Masukkan harga perak per gram", 3, "ngModelChange", "ngModel"]],
    template: function ZakatEmasPeakPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Zakat Emas & Perak");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "ion-buttons", 3)(7, "ion-button", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ZakatEmasPeakPage_Template_ion_button_click_7_listener() {
          return ctx.refreshPrice();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](8, "ion-icon", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "ion-content", 6)(10, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](11, ZakatEmasPeakPage_ion_card_11_Template, 5, 0, "ion-card", 8)(12, ZakatEmasPeakPage_ion_card_12_Template, 4, 1, "ion-card", 9)(13, ZakatEmasPeakPage_ion_card_13_Template, 15, 2, "ion-card", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "div", 11)(15, "ion-segment", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("ngModelChange", function ZakatEmasPeakPage_Template_ion_segment_ngModelChange_15_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx.tipeLogam, $event) || (ctx.tipeLogam = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("ionChange", function ZakatEmasPeakPage_Template_ion_segment_ionChange_15_listener() {
          return ctx.onInputChange();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "ion-segment-button", 13)(17, "ion-label");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](18, "Emas");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](19, "ion-segment-button", 14)(20, "ion-label");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](21, "Perak");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](22, ZakatEmasPeakPage_div_22_Template, 19, 5, "div", 15)(23, ZakatEmasPeakPage_div_23_Template, 19, 5, "div", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx.isLoadingPrice);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.isLoadingPrice);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.priceError);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !ctx.isLoadingPrice && ctx.hargaEmasPerGram > 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("ngModel", ctx.tipeLogam);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.tipeLogam === "emas");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.tipeLogam === "perak");
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonCardContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonCardHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonCardTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonSegment, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonSegmentButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonSpinner, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.NumericValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonBackButton],
    styles: [".zakat-emas-perak-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #f5f7fa 0%, #e8f5e9 100%);\n  padding: 0;\n}\n.zakat-emas-perak-content[_ngcontent-%COMP%]   .container[_ngcontent-%COMP%] {\n  padding: 20px;\n  max-width: 500px;\n  margin: 0 auto;\n}\n\n.type-selector[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.type-selector[_ngcontent-%COMP%]   ion-segment[_ngcontent-%COMP%] {\n  --background: rgba(255, 255, 255, 0.1);\n  border-radius: 8px;\n  padding: 4px;\n}\n.type-selector[_ngcontent-%COMP%]   ion-segment[_ngcontent-%COMP%]   ion-segment-button[_ngcontent-%COMP%] {\n  --color: rgba(0, 0, 0, 0.6);\n  --color-checked: #1f7a1f;\n  font-weight: 600;\n  border-radius: 6px;\n}\n.type-selector[_ngcontent-%COMP%]   ion-segment[_ngcontent-%COMP%]   ion-segment-button.segment-button-checked[_ngcontent-%COMP%] {\n  --background: #ffffff;\n  box-shadow: 0 2px 8px rgba(31, 122, 31, 0.15);\n}\n\n.content-tab[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease-in;\n}\n\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(5px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.calculator-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #1f7a1f;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\n.calculator-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.form-group[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  --color: #333;\n  font-weight: 600;\n  font-size: 14px;\n}\n.form-group[_ngcontent-%COMP%]   ion-input[_ngcontent-%COMP%] {\n  --padding-start: 12px;\n  --padding-end: 12px;\n  --padding-top: 12px;\n  --padding-bottom: 12px;\n  border: 1px solid #e0e0e0;\n  border-radius: 6px;\n  --background: #ffffff;\n  margin-top: 8px;\n}\n.form-group[_ngcontent-%COMP%]   ion-input[_ngcontent-%COMP%]:focus {\n  border: 2px solid #1f7a1f;\n}\n\n.nisab-info[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  padding: 12px;\n  background-color: rgba(31, 122, 31, 0.08);\n  border-radius: 6px;\n  border-left: 3px solid #1f7a1f;\n}\n.nisab-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 6px 0;\n  font-size: 14px;\n  color: #333;\n}\n.nisab-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n  font-weight: 600;\n}\n.nisab-info[_ngcontent-%COMP%]   .nisab-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #666;\n  margin-top: 8px;\n}\n\n.result-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #1f7a1f;\n  box-shadow: 0 2px 12px rgba(31, 122, 31, 0.12);\n  border-radius: 8px;\n  background: linear-gradient(135deg, rgba(31, 122, 31, 0.02) 0%, rgba(31, 122, 31, 0.05) 100%);\n}\n.result-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n\n.result-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 12px;\n  padding: 8px 0;\n}\n.result-container.final[_ngcontent-%COMP%] {\n  padding-top: 12px;\n  border-top: 2px solid rgba(31, 122, 31, 0.2);\n}\n\n.result-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #666;\n  margin: 0;\n  font-weight: 500;\n}\n\n.result-value[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #1f7a1f;\n  font-weight: 700;\n  margin: 0;\n  text-align: right;\n}\n\n.result-container.final[_ngcontent-%COMP%]   .result-value[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n\n.divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background-color: rgba(31, 122, 31, 0.15);\n  margin: 12px 0;\n}\n\n.status[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  padding: 10px 16px;\n  border-radius: 6px;\n  text-align: center;\n  font-weight: 600;\n  font-size: 14px;\n}\n.status.wajib[_ngcontent-%COMP%] {\n  background-color: rgba(76, 175, 80, 0.12);\n  color: #2e7d32;\n}\n.status.tidak-wajib[_ngcontent-%COMP%] {\n  background-color: rgba(244, 67, 54, 0.12);\n  color: #c62828;\n}\n\n@media (max-width: 480px) {\n  .container[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .form-group[_ngcontent-%COMP%] {\n    margin-bottom: 14px;\n  }\n  .result-container[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 4px;\n  }\n  .result-value[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n}\n.loading-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #2196f3;\n  box-shadow: 0 2px 8px rgba(33, 150, 243, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n  background: linear-gradient(135deg, rgba(33, 150, 243, 0.02) 0%, rgba(33, 150, 243, 0.05) 100%);\n}\n.loading-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 20px;\n  gap: 12px;\n}\n.loading-card[_ngcontent-%COMP%]   ion-spinner[_ngcontent-%COMP%] {\n  color: #2196f3;\n}\n.loading-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #2196f3;\n  font-weight: 500;\n  font-size: 14px;\n}\n\n.error-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #ff9800;\n  box-shadow: 0 2px 8px rgba(255, 152, 0, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\n.error-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding: 16px;\n}\n.error-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #e65100;\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.price-info-card[_ngcontent-%COMP%] {\n  border-left: 4px solid #ff6f00;\n  box-shadow: 0 2px 8px rgba(255, 111, 0, 0.15);\n  border-radius: 8px;\n  margin-bottom: 20px;\n  background: linear-gradient(135deg, rgba(255, 111, 0, 0.02) 0%, rgba(255, 111, 0, 0.05) 100%);\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-header[_ngcontent-%COMP%] {\n  padding: 16px 16px 8px 16px;\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-title[_ngcontent-%COMP%] {\n  color: #ff6f00;\n  font-size: 14px;\n  font-weight: 600;\n}\n.price-info-card[_ngcontent-%COMP%]   ion-card-content[_ngcontent-%COMP%] {\n  padding: 12px 16px 16px 16px;\n}\n\n.price-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 10px 0;\n  border-bottom: 1px solid rgba(255, 111, 0, 0.1);\n}\n.price-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.price-item[_ngcontent-%COMP%]   .price-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #666;\n  font-weight: 500;\n}\n.price-item[_ngcontent-%COMP%]   .price-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #ff6f00;\n  font-weight: 700;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvemFrYXQtZW1hcy1wZXJhay96YWthdC1lbWFzLXBlcmFrLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLCtEQUFBO0VBQ0EsVUFBQTtBQUNGO0FBQ0U7RUFDRSxhQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0FBQ0o7O0FBSUE7RUFDRSxtQkFBQTtBQURGO0FBR0U7RUFDRSxzQ0FBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtBQURKO0FBR0k7RUFDRSwyQkFBQTtFQUNBLHdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtBQUROO0FBR007RUFDRSxxQkFBQTtFQUNBLDZDQUFBO0FBRFI7O0FBUUE7RUFDRSw4QkFBQTtBQUxGOztBQVFBO0VBQ0U7SUFDRSxVQUFBO0lBQ0EsMEJBQUE7RUFMRjtFQU9BO0lBQ0UsVUFBQTtJQUNBLHdCQUFBO0VBTEY7QUFDRjtBQVNBO0VBQ0UsOEJBQUE7RUFDQSx5Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUFQRjtBQVNFO0VBQ0UsYUFBQTtBQVBKOztBQVlBO0VBQ0UsbUJBQUE7QUFURjtBQVdFO0VBQ0UsYUFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtBQVRKO0FBWUU7RUFDRSxxQkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxzQkFBQTtFQUNBLHlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxxQkFBQTtFQUNBLGVBQUE7QUFWSjtBQVlJO0VBQ0UseUJBQUE7QUFWTjs7QUFnQkE7RUFDRSxnQkFBQTtFQUNBLGFBQUE7RUFDQSx5Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsOEJBQUE7QUFiRjtBQWVFO0VBQ0UsYUFBQTtFQUNBLGVBQUE7RUFDQSxXQUFBO0FBYko7QUFlSTtFQUNFLGNBQUE7RUFDQSxnQkFBQTtBQWJOO0FBaUJFO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxlQUFBO0FBZko7O0FBb0JBO0VBQ0UsOEJBQUE7RUFDQSw4Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsNkZBQUE7QUFqQkY7QUFtQkU7RUFDRSxhQUFBO0FBakJKOztBQXNCQTtFQUNFLGFBQUE7RUFDQSw4QkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxjQUFBO0FBbkJGO0FBcUJFO0VBQ0UsaUJBQUE7RUFDQSw0Q0FBQTtBQW5CSjs7QUF1QkE7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFNBQUE7RUFDQSxnQkFBQTtBQXBCRjs7QUF1QkE7RUFDRSxlQUFBO0VBQ0EsY0FBQTtFQUNBLGdCQUFBO0VBQ0EsU0FBQTtFQUNBLGlCQUFBO0FBcEJGOztBQXVCQTtFQUNFLGVBQUE7QUFwQkY7O0FBd0JBO0VBQ0UsV0FBQTtFQUNBLHlDQUFBO0VBQ0EsY0FBQTtBQXJCRjs7QUF5QkE7RUFDRSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtBQXRCRjtBQXdCRTtFQUNFLHlDQUFBO0VBQ0EsY0FBQTtBQXRCSjtBQXlCRTtFQUNFLHlDQUFBO0VBQ0EsY0FBQTtBQXZCSjs7QUE0QkE7RUFDRTtJQUNFLGFBQUE7RUF6QkY7RUE0QkE7SUFDRSxtQkFBQTtFQTFCRjtFQTZCQTtJQUNFLHNCQUFBO0lBQ0EsdUJBQUE7SUFDQSxRQUFBO0VBM0JGO0VBOEJBO0lBQ0UsZUFBQTtFQTVCRjtBQUNGO0FBZ0NBO0VBQ0UsOEJBQUE7RUFDQSw4Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSwrRkFBQTtBQTlCRjtBQWdDRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0VBQ0EsYUFBQTtFQUNBLFNBQUE7QUE5Qko7QUFpQ0U7RUFDRSxjQUFBO0FBL0JKO0FBa0NFO0VBQ0UsU0FBQTtFQUNBLGNBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7QUFoQ0o7O0FBcUNBO0VBQ0UsOEJBQUE7RUFDQSw2Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUFsQ0Y7QUFvQ0U7RUFDRSxhQUFBO0FBbENKO0FBcUNFO0VBQ0UsU0FBQTtFQUNBLGNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUFuQ0o7O0FBd0NBO0VBQ0UsOEJBQUE7RUFDQSw2Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSw2RkFBQTtBQXJDRjtBQXVDRTtFQUNFLDJCQUFBO0FBckNKO0FBd0NFO0VBQ0UsY0FBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtBQXRDSjtBQXlDRTtFQUNFLDRCQUFBO0FBdkNKOztBQTRDQTtFQUNFLGFBQUE7RUFDQSw4QkFBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtFQUNBLCtDQUFBO0FBekNGO0FBMkNFO0VBQ0UsbUJBQUE7QUF6Q0o7QUE0Q0U7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLGdCQUFBO0FBMUNKO0FBNkNFO0VBQ0UsZUFBQTtFQUNBLGNBQUE7RUFDQSxnQkFBQTtBQTNDSiIsInNvdXJjZXNDb250ZW50IjpbIi56YWthdC1lbWFzLXBlcmFrLWNvbnRlbnQge1xyXG4gIC0tYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2Y1ZjdmYSAwJSwgI2U4ZjVlOSAxMDAlKTtcclxuICBwYWRkaW5nOiAwO1xyXG5cclxuICAuY29udGFpbmVyIHtcclxuICAgIHBhZGRpbmc6IDIwcHg7XHJcbiAgICBtYXgtd2lkdGg6IDUwMHB4O1xyXG4gICAgbWFyZ2luOiAwIGF1dG87XHJcbiAgfVxyXG59XHJcblxyXG4vLyBUeXBlIFNlbGVjdG9yXHJcbi50eXBlLXNlbGVjdG9yIHtcclxuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG5cclxuICBpb24tc2VnbWVudCB7XHJcbiAgICAtLWJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xKTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICAgIHBhZGRpbmc6IDRweDtcclxuXHJcbiAgICBpb24tc2VnbWVudC1idXR0b24ge1xyXG4gICAgICAtLWNvbG9yOiByZ2JhKDAsIDAsIDAsIDAuNik7XHJcbiAgICAgIC0tY29sb3ItY2hlY2tlZDogIzFmN2ExZjtcclxuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgICAgYm9yZGVyLXJhZGl1czogNnB4O1xyXG5cclxuICAgICAgJi5zZWdtZW50LWJ1dHRvbi1jaGVja2VkIHtcclxuICAgICAgICAtLWJhY2tncm91bmQ6ICNmZmZmZmY7XHJcbiAgICAgICAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMTUpO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG4vLyBDb250ZW50IFRhYnNcclxuLmNvbnRlbnQtdGFiIHtcclxuICBhbmltYXRpb246IGZhZGVJbiAwLjNzIGVhc2UtaW47XHJcbn1cclxuXHJcbkBrZXlmcmFtZXMgZmFkZUluIHtcclxuICBmcm9tIHtcclxuICAgIG9wYWNpdHk6IDA7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoNXB4KTtcclxuICB9XHJcbiAgdG8ge1xyXG4gICAgb3BhY2l0eTogMTtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICB9XHJcbn1cclxuXHJcbi8vIENhbGN1bGF0b3IgQ2FyZFxyXG4uY2FsY3VsYXRvci1jYXJkIHtcclxuICBib3JkZXItbGVmdDogNHB4IHNvbGlkICMxZjdhMWY7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwgMCwgMCwgMC4wOCk7XHJcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcblxyXG4gIGlvbi1jYXJkLWNvbnRlbnQge1xyXG4gICAgcGFkZGluZzogMjBweDtcclxuICB9XHJcbn1cclxuXHJcbi8vIEZvcm0gR3JvdXBcclxuLmZvcm0tZ3JvdXAge1xyXG4gIG1hcmdpbi1ib3R0b206IDE2cHg7XHJcblxyXG4gIGlvbi1sYWJlbCB7XHJcbiAgICAtLWNvbG9yOiAjMzMzO1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICB9XHJcblxyXG4gIGlvbi1pbnB1dCB7XHJcbiAgICAtLXBhZGRpbmctc3RhcnQ6IDEycHg7XHJcbiAgICAtLXBhZGRpbmctZW5kOiAxMnB4O1xyXG4gICAgLS1wYWRkaW5nLXRvcDogMTJweDtcclxuICAgIC0tcGFkZGluZy1ib3R0b206IDEycHg7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZTBlMGUwO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNnB4O1xyXG4gICAgLS1iYWNrZ3JvdW5kOiAjZmZmZmZmO1xyXG4gICAgbWFyZ2luLXRvcDogOHB4O1xyXG5cclxuICAgICY6Zm9jdXMge1xyXG4gICAgICBib3JkZXI6IDJweCBzb2xpZCAjMWY3YTFmO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLy8gTmlzYWIgSW5mb1xyXG4ubmlzYWItaW5mbyB7XHJcbiAgbWFyZ2luLXRvcDogMTZweDtcclxuICBwYWRkaW5nOiAxMnB4O1xyXG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMzEsIDEyMiwgMzEsIDAuMDgpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDZweDtcclxuICBib3JkZXItbGVmdDogM3B4IHNvbGlkICMxZjdhMWY7XHJcblxyXG4gIHAge1xyXG4gICAgbWFyZ2luOiA2cHggMDtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGNvbG9yOiAjMzMzO1xyXG5cclxuICAgIHN0cm9uZyB7XHJcbiAgICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLm5pc2FiLWRlc2Mge1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG4gICAgY29sb3I6ICM2NjY7XHJcbiAgICBtYXJnaW4tdG9wOiA4cHg7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBSZXN1bHQgQ2FyZFxyXG4ucmVzdWx0LWNhcmQge1xyXG4gIGJvcmRlci1sZWZ0OiA0cHggc29saWQgIzFmN2ExZjtcclxuICBib3gtc2hhZG93OiAwIDJweCAxMnB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMTIpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDMxLCAxMjIsIDMxLCAwLjAyKSAwJSwgcmdiYSgzMSwgMTIyLCAzMSwgMC4wNSkgMTAwJSk7XHJcblxyXG4gIGlvbi1jYXJkLWNvbnRlbnQge1xyXG4gICAgcGFkZGluZzogMjBweDtcclxuICB9XHJcbn1cclxuXHJcbi8vIFJlc3VsdCBDb250YWluZXJcclxuLnJlc3VsdC1jb250YWluZXIge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgbWFyZ2luLWJvdHRvbTogMTJweDtcclxuICBwYWRkaW5nOiA4cHggMDtcclxuXHJcbiAgJi5maW5hbCB7XHJcbiAgICBwYWRkaW5nLXRvcDogMTJweDtcclxuICAgIGJvcmRlci10b3A6IDJweCBzb2xpZCByZ2JhKDMxLCAxMjIsIDMxLCAwLjIpO1xyXG4gIH1cclxufVxyXG5cclxuLnJlc3VsdC1sYWJlbCB7XHJcbiAgZm9udC1zaXplOiAxM3B4O1xyXG4gIGNvbG9yOiAjNjY2O1xyXG4gIG1hcmdpbjogMDtcclxuICBmb250LXdlaWdodDogNTAwO1xyXG59XHJcblxyXG4ucmVzdWx0LXZhbHVlIHtcclxuICBmb250LXNpemU6IDE2cHg7XHJcbiAgY29sb3I6ICMxZjdhMWY7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBtYXJnaW46IDA7XHJcbiAgdGV4dC1hbGlnbjogcmlnaHQ7XHJcbn1cclxuXHJcbi5yZXN1bHQtY29udGFpbmVyLmZpbmFsIC5yZXN1bHQtdmFsdWUge1xyXG4gIGZvbnQtc2l6ZTogMThweDtcclxufVxyXG5cclxuLy8gRGl2aWRlclxyXG4uZGl2aWRlciB7XHJcbiAgaGVpZ2h0OiAxcHg7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgzMSwgMTIyLCAzMSwgMC4xNSk7XHJcbiAgbWFyZ2luOiAxMnB4IDA7XHJcbn1cclxuXHJcbi8vIFN0YXR1cyBCYWRnZVxyXG4uc3RhdHVzIHtcclxuICBtYXJnaW4tdG9wOiAxNnB4O1xyXG4gIHBhZGRpbmc6IDEwcHggMTZweDtcclxuICBib3JkZXItcmFkaXVzOiA2cHg7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgZm9udC1zaXplOiAxNHB4O1xyXG5cclxuICAmLndhamliIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHJnYmEoNzYsIDE3NSwgODAsIDAuMTIpO1xyXG4gICAgY29sb3I6ICMyZTdkMzI7XHJcbiAgfVxyXG5cclxuICAmLnRpZGFrLXdhamliIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMjQ0LCA2NywgNTQsIDAuMTIpO1xyXG4gICAgY29sb3I6ICNjNjI4Mjg7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBSZXNwb25zaXZlXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA0ODBweCkge1xyXG4gIC5jb250YWluZXIge1xyXG4gICAgcGFkZGluZzogMTZweDtcclxuICB9XHJcblxyXG4gIC5mb3JtLWdyb3VwIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDE0cHg7XHJcbiAgfVxyXG5cclxuICAucmVzdWx0LWNvbnRhaW5lciB7XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XHJcbiAgICBnYXA6IDRweDtcclxuICB9XHJcblxyXG4gIC5yZXN1bHQtdmFsdWUge1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gIH1cclxufVxyXG5cclxuLy8gTG9hZGluZyBDYXJkXHJcbi5sb2FkaW5nLWNhcmQge1xyXG4gIGJvcmRlci1sZWZ0OiA0cHggc29saWQgIzIxOTZmMztcclxuICBib3gtc2hhZG93OiAwIDJweCA4cHggcmdiYSgzMywgMTUwLCAyNDMsIDAuMTUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMzMsIDE1MCwgMjQzLCAwLjAyKSAwJSwgcmdiYSgzMywgMTUwLCAyNDMsIDAuMDUpIDEwMCUpO1xyXG5cclxuICBpb24tY2FyZC1jb250ZW50IHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIHBhZGRpbmc6IDIwcHg7XHJcbiAgICBnYXA6IDEycHg7XHJcbiAgfVxyXG5cclxuICBpb24tc3Bpbm5lciB7XHJcbiAgICBjb2xvcjogIzIxOTZmMztcclxuICB9XHJcblxyXG4gIHAge1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gICAgY29sb3I6ICMyMTk2ZjM7XHJcbiAgICBmb250LXdlaWdodDogNTAwO1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gIH1cclxufVxyXG5cclxuLy8gRXJyb3IgQ2FyZFxyXG4uZXJyb3ItY2FyZCB7XHJcbiAgYm9yZGVyLWxlZnQ6IDRweCBzb2xpZCAjZmY5ODAwO1xyXG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDI1NSwgMTUyLCAwLCAwLjE1KTtcclxuICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuXHJcbiAgaW9uLWNhcmQtY29udGVudCB7XHJcbiAgICBwYWRkaW5nOiAxNnB4O1xyXG4gIH1cclxuXHJcbiAgcCB7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBjb2xvcjogI2U2NTEwMDtcclxuICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgIGxpbmUtaGVpZ2h0OiAxLjU7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBQcmljZSBJbmZvIENhcmRcclxuLnByaWNlLWluZm8tY2FyZCB7XHJcbiAgYm9yZGVyLWxlZnQ6IDRweCBzb2xpZCAjZmY2ZjAwO1xyXG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDI1NSwgMTExLCAwLCAwLjE1KTtcclxuICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDI1NSwgMTExLCAwLCAwLjAyKSAwJSwgcmdiYSgyNTUsIDExMSwgMCwgMC4wNSkgMTAwJSk7XHJcblxyXG4gIGlvbi1jYXJkLWhlYWRlciB7XHJcbiAgICBwYWRkaW5nOiAxNnB4IDE2cHggOHB4IDE2cHg7XHJcbiAgfVxyXG5cclxuICBpb24tY2FyZC10aXRsZSB7XHJcbiAgICBjb2xvcjogI2ZmNmYwMDtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgfVxyXG5cclxuICBpb24tY2FyZC1jb250ZW50IHtcclxuICAgIHBhZGRpbmc6IDEycHggMTZweCAxNnB4IDE2cHg7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBQcmljZSBJdGVtXHJcbi5wcmljZS1pdGVtIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIHBhZGRpbmc6IDEwcHggMDtcclxuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgcmdiYSgyNTUsIDExMSwgMCwgMC4xKTtcclxuXHJcbiAgJjpsYXN0LWNoaWxkIHtcclxuICAgIGJvcmRlci1ib3R0b206IG5vbmU7XHJcbiAgfVxyXG5cclxuICAucHJpY2UtbGFiZWwge1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gICAgY29sb3I6ICM2NjY7XHJcbiAgICBmb250LXdlaWdodDogNTAwO1xyXG4gIH1cclxuXHJcbiAgLnByaWNlLXZhbHVlIHtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGNvbG9yOiAjZmY2ZjAwO1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICB9XHJcbn1cclxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_zakat-emas-perak_zakat-emas-perak_module_ts.js.map