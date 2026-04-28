"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_zakat-fitrah_zakat-fitrah_module_ts"],{

/***/ 3002
/*!*******************************************************************!*\
  !*** ./src/app/pages/zakat-fitrah/beras-price-modal.component.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BerasPriceModalComponent: () => (/* binding */ BerasPriceModalComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
var _staticBlock;




function BerasPriceModalComponent_span_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "\u2713");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function BerasPriceModalComponent_div_29_div_8_span_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](item_r2.wilayah);
  }
}
function BerasPriceModalComponent_div_29_div_8_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "\u2713");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function BerasPriceModalComponent_div_29_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BerasPriceModalComponent_div_29_div_8_Template_div_click_0_listener() {
      const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.selectPrice(item_r2.harga));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 15)(2, "div", 32)(3, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](7, BerasPriceModalComponent_div_29_div_8_span_7_Template, 2, 1, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, BerasPriceModalComponent_div_29_div_8_span_8_Template, 2, 0, "span", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("selected", ctx_r2.selectedPrice === item_r2.harga);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate2"]("", item_r2.bulan, " ", item_r2.tahun);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.formatRupiah(item_r2.harga));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", item_r2.wilayah);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r2.selectedPrice === item_r2.harga);
  }
}
function BerasPriceModalComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 28)(1, "div", 9)(2, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "ion-icon", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "h3", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Data Bulanan");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, BerasPriceModalComponent_div_29_div_8_Template, 9, 7, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("", ctx_r2.priceData.length, " Data");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx_r2.priceData);
  }
}
function BerasPriceModalComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 35)(1, "button", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BerasPriceModalComponent_div_38_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.toggleCustomPrice());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "ion-icon", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " Masukkan Harga Manual ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
}
function BerasPriceModalComponent_div_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 38)(1, "div", 39)(2, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Harga per kg (Rp)");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "ion-input", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("ngModelChange", function BerasPriceModalComponent_div_39_Template_ion_input_ngModelChange_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx_r2.customPrice, $event) || (ctx_r2.customPrice = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 41)(6, "button", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BerasPriceModalComponent_div_39_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.toggleCustomPrice());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, " Batal ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BerasPriceModalComponent_div_39_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.saveCustomPrice());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, " Simpan ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.customPrice);
  }
}
class BerasPriceModalComponent {
  constructor(modalController) {
    this.modalController = modalController;
    this.priceData = [];
    this.averagePrice = 0;
    this.selectedPrice = null;
    this.showCustomInput = false;
    this.customPrice = '';
  }
  ngOnInit() {
    if (this.averagePrice > 0) {
      this.selectedPrice = this.averagePrice;
    }
  }
  /**
   * Pilih harga dari list
   */
  selectPrice(price) {
    this.selectedPrice = price;
    this.showCustomInput = false;
  }
  /**
   * Toggle custom price input
   */
  toggleCustomPrice() {
    this.showCustomInput = !this.showCustomInput;
    if (this.showCustomInput) {
      this.customPrice = this.selectedPrice?.toString() || '';
    }
  }
  /**
   * Simpan custom price
   */
  saveCustomPrice() {
    const price = parseInt(this.customPrice.replace(/[^0-9]/g, ''));
    if (!isNaN(price) && price > 0) {
      this.selectedPrice = price;
      this.showCustomInput = false;
    }
  }
  /**
   * Format angka ke Rupiah
   */
  formatRupiah(value) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  }
  /**
   * Konfirmasi dan tutup modal
   */
  confirm() {
    if (this.selectedPrice !== null) {
      this.modalController.dismiss({
        selectedPrice: this.selectedPrice
      });
    }
  }
  /**
   * Batal
   */
  cancel() {
    this.modalController.dismiss();
  }
  static #_ = _staticBlock = () => (this.ɵfac = function BerasPriceModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BerasPriceModalComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_2__.ModalController));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: BerasPriceModalComponent,
    selectors: [["app-beras-price-modal"]],
    inputs: {
      priceData: "priceData",
      averagePrice: "averagePrice"
    },
    standalone: false,
    decls: 51,
    vars: 7,
    consts: [["color", "success"], [1, "ion-text-center"], [1, "modal-container"], [1, "info-card"], [1, "info-title"], [1, "info-subtitle"], [1, "large-price"], [1, "data-container"], ["id", "rata-rata-nasional", 1, "section"], [1, "section-header"], [1, "section-icon"], ["name", "calculator-outline"], [1, "section-title"], [1, "section-badge"], [1, "price-item", "selected", 3, "click"], [1, "price-info"], [1, "price-label"], [1, "price-value"], ["class", "checkmark", 4, "ngIf"], ["class", "section", "id", "data-bulanan", 4, "ngIf"], ["id", "harga-khusus", 1, "section"], ["name", "create-outline"], ["class", "custom-button", 4, "ngIf"], ["class", "custom-input-group", 4, "ngIf"], [1, "info-box"], ["fill", "clear", "slot", "start", 3, "click"], ["color", "success", "slot", "end", 3, "click", "disabled"], [1, "checkmark"], ["id", "data-bulanan", 1, "section"], ["name", "calendar-outline"], ["class", "price-item", 3, "selected", "click", 4, "ngFor", "ngForOf"], [1, "price-item", 3, "click"], [1, "price-header"], ["class", "price-location", 4, "ngIf"], [1, "price-location"], [1, "custom-button"], ["ion-button", "", "expand", "block", "fill", "outline", 3, "click"], ["name", "create-outline", "slot", "start"], [1, "custom-input-group"], [1, "input-wrapper"], ["type", "number", "placeholder", "Masukkan harga beras", 3, "ngModelChange", "ngModel"], [1, "button-group"], ["ion-button", "", "fill", "outline", 3, "click"], ["ion-button", "", "color", "success", 3, "click"]],
    template: function BerasPriceModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-title", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Harga Beras Terkini");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "ion-content")(5, "div", 2)(6, "div", 3)(7, "p", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8, "Rata-rata Harga Beras (Grosir)");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "p", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, "Sumber: Badan Pusat Statistik (BPS)");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "div", 7)(14, "div", 8)(15, "div", 9)(16, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](17, "ion-icon", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "h3", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](19, "Rata-rata Nasional");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](20, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](21, "Resmi");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](22, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BerasPriceModalComponent_Template_div_click_22_listener() {
          return ctx.selectPrice(ctx.averagePrice);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "div", 15)(24, "span", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](25, "Rata-rata Indonesia");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](26, "span", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](27);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](28, BerasPriceModalComponent_span_28_Template, 2, 0, "span", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](29, BerasPriceModalComponent_div_29_Template, 9, 2, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](30, "div", 20)(31, "div", 9)(32, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](33, "ion-icon", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](34, "h3", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](35, "Harga Khusus");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](36, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](37, "Manual");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](38, BerasPriceModalComponent_div_38_Template, 4, 0, "div", 22)(39, BerasPriceModalComponent_div_39_Template, 10, 1, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](40, "div", 24)(41, "p")(42, "strong");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](43, "Catatan:");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](44, " Harga di atas adalah rata-rata harga di tingkat perdagangan besar (grosir). Anda dapat menyesuaikan dengan harga di wilayah Anda.");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](45, "ion-footer")(46, "ion-toolbar")(47, "ion-button", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BerasPriceModalComponent_Template_ion_button_click_47_listener() {
          return ctx.cancel();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](48, "Batal");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](49, "ion-button", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BerasPriceModalComponent_Template_ion_button_click_49_listener() {
          return ctx.confirm();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](50, " Gunakan Harga Ini ");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("", ctx.formatRupiah(ctx.averagePrice), "/kg");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](15);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.formatRupiah(ctx.averagePrice));
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.selectedPrice === ctx.averagePrice);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.priceData.length > 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](9);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !ctx.showCustomInput);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.showCustomInput);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", !ctx.selectedPrice);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonFooter, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.NumericValueAccessor],
    styles: ["ion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #0a1628 0%, #1a3a52 40%, #0f4c6b 70%, #061018 100%) !important;\n  --padding-top: 0;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\nion-content[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: radial-gradient(circle at 20% 50%, rgba(0, 187, 212, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(31, 143, 53, 0.06) 0%, transparent 50%);\n  pointer-events: none;\n  z-index: 0;\n}\n\n.modal-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  padding: 16px;\n  gap: 16px;\n  position: relative;\n  z-index: 1;\n}\n\n.info-card[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1f7a1f 0%, #2e9e4e 60%, #0f7938 100%);\n  border-radius: 18px;\n  padding: 28px 24px;\n  text-align: center;\n  color: white;\n  box-shadow: 0 12px 32px rgba(31, 122, 31, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.1);\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  position: relative;\n  overflow: hidden;\n  animation: _ngcontent-%COMP%_slideInDown 0.6s ease-out;\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n}\n.info-card[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50%;\n  right: -10%;\n  width: 150px;\n  height: 150px;\n  background: radial-gradient(circle, rgba(255, 255, 255, 0.15), transparent);\n  border-radius: 50%;\n}\n.info-card[_ngcontent-%COMP%]   .info-title[_ngcontent-%COMP%] {\n  margin: 0 0 6px 0;\n  font-size: 14px;\n  font-weight: 700;\n  opacity: 0.95;\n  letter-spacing: 0.3px;\n  position: relative;\n  z-index: 1;\n}\n.info-card[_ngcontent-%COMP%]   .info-subtitle[_ngcontent-%COMP%] {\n  margin: 0 0 18px 0;\n  font-size: 12px;\n  opacity: 0.85;\n  position: relative;\n  z-index: 1;\n}\n.info-card[_ngcontent-%COMP%]   .large-price[_ngcontent-%COMP%] {\n  font-size: 38px;\n  font-weight: 900;\n  margin: 0;\n  letter-spacing: -0.5px;\n  position: relative;\n  z-index: 1;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);\n}\n\n@keyframes _ngcontent-%COMP%_slideInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.data-container[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.section[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideInUp 0.5s ease-out forwards;\n  opacity: 0;\n  position: relative;\n}\n.section[_ngcontent-%COMP%]:nth-of-type(1) {\n  animation-delay: 0.1s;\n}\n.section[_ngcontent-%COMP%]:nth-of-type(2) {\n  animation-delay: 0.2s;\n}\n.section[_ngcontent-%COMP%]:nth-of-type(3) {\n  animation-delay: 0.3s;\n}\n.section[_ngcontent-%COMP%]:nth-of-type(4) {\n  animation-delay: 0.4s;\n}\n.section[_ngcontent-%COMP%]:nth-of-type(5) {\n  animation-delay: 0.5s;\n}\n@keyframes _ngcontent-%COMP%_slideInUp {\n  from {\n    opacity: 0;\n    transform: translateY(15px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.section[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 14px;\n  padding: 0 4px;\n}\n.section[_ngcontent-%COMP%]   .section-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  background: linear-gradient(135deg, rgba(0, 187, 212, 0.15), rgba(31, 143, 53, 0.12));\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.section[_ngcontent-%COMP%]   .section-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #0f7938;\n}\n.section[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 800;\n  color: #ffffff;\n  text-transform: uppercase;\n  letter-spacing: 0.8px;\n  flex: 1;\n  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);\n}\n.section[_ngcontent-%COMP%]   .section-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  background: rgba(0, 187, 212, 0.2);\n  color: rgba(0, 221, 255, 0.9);\n  padding: 4px 10px;\n  border-radius: 12px;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  border: 1px solid rgba(0, 187, 212, 0.3);\n  text-transform: uppercase;\n  flex-shrink: 0;\n}\n\n.price-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(248, 252, 254, 0.93));\n  border: 2px solid rgba(0, 187, 212, 0.2);\n  border-radius: 14px;\n  padding: 16px 18px;\n  cursor: pointer;\n  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n  margin-bottom: 10px;\n  box-shadow: 0 6px 16px rgba(2, 73, 95, 0.08);\n  position: relative;\n  overflow: hidden;\n}\n.price-item[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 1px;\n  background: linear-gradient(90deg, transparent, rgba(0, 187, 212, 0.3), transparent);\n}\n.price-item[_ngcontent-%COMP%]:hover {\n  border-color: rgba(0, 187, 212, 0.4);\n  background: linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(245, 250, 255, 0.96));\n  box-shadow: 0 10px 24px rgba(2, 102, 135, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.3);\n  transform: translateY(-2px);\n}\n.price-item.selected[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #e8f5e9 0%, rgba(232, 245, 233, 0.9) 100%);\n  border-color: rgba(31, 143, 53, 0.5);\n  box-shadow: 0 8px 24px rgba(31, 143, 53, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.4);\n}\n.price-item[_ngcontent-%COMP%]   .price-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex: 1;\n}\n.price-item[_ngcontent-%COMP%]   .price-info[_ngcontent-%COMP%]   .price-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}\n.price-item[_ngcontent-%COMP%]   .price-info[_ngcontent-%COMP%]   .price-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: #1a1a1a;\n  letter-spacing: 0.2px;\n}\n.price-item[_ngcontent-%COMP%]   .price-info[_ngcontent-%COMP%]   .price-value[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 900;\n  color: #0f7938;\n  letter-spacing: -0.3px;\n}\n.price-item[_ngcontent-%COMP%]   .price-info[_ngcontent-%COMP%]   .price-location[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: rgba(51, 51, 51, 0.7);\n  font-weight: 500;\n}\n.price-item[_ngcontent-%COMP%]   .checkmark[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  background: linear-gradient(135deg, #1f7a1f, #2fb84d);\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 900;\n  font-size: 16px;\n  flex-shrink: 0;\n  box-shadow: 0 4px 12px rgba(31, 143, 53, 0.28);\n  border: 2px solid rgba(31, 143, 53, 0.15);\n}\n\n.custom-button[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  --color: #1f7a1f;\n  --border-color: rgba(0, 187, 212, 0.3);\n  --background: rgba(255, 255, 255, 0.95);\n  border-radius: 14px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  transition: all 0.4s ease;\n  border: 2px solid rgba(0, 187, 212, 0.3) !important;\n}\n.custom-button[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  --background: rgba(255, 255, 255, 1);\n  --border-color: rgba(0, 187, 212, 0.5);\n  box-shadow: 0 6px 16px rgba(0, 187, 212, 0.15);\n}\n.custom-button[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  margin-right: 8px;\n}\n\n.custom-input-group[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(248, 252, 254, 0.93));\n  border: 2px solid rgba(31, 143, 53, 0.3);\n  border-radius: 14px;\n  padding: 18px;\n  margin-bottom: 10px;\n  box-shadow: 0 8px 20px rgba(31, 143, 53, 0.12);\n  animation: _ngcontent-%COMP%_slideInUp 0.4s ease-out;\n}\n.custom-input-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n.custom-input-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  color: #0d5a2f;\n  margin-bottom: 8px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.custom-input-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%]   ion-input[_ngcontent-%COMP%] {\n  --padding-start: 14px;\n  --padding-end: 14px;\n  --padding-top: 12px;\n  --padding-bottom: 12px;\n  --border-radius: 10px;\n  --background: #ffffff;\n  --border: 2px solid rgba(0, 187, 212, 0.2);\n  font-weight: 600;\n}\n.custom-input-group[_ngcontent-%COMP%]   .input-wrapper[_ngcontent-%COMP%]   ion-input[_ngcontent-%COMP%]:focus {\n  --border-color: rgba(31, 143, 53, 0.4);\n  --background: #ffffff;\n}\n.custom-input-group[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  justify-content: flex-end;\n}\n.custom-input-group[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex: 1;\n  max-width: 120px;\n  border-radius: 10px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n}\n\n.info-box[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(0, 187, 212, 0.12), rgba(31, 143, 53, 0.08));\n  border-left: 4px solid rgba(0, 187, 212, 0.6);\n  border-radius: 12px;\n  padding: 14px 16px;\n  margin-top: auto;\n  box-shadow: 0 6px 16px rgba(0, 187, 212, 0.08);\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n  border: 1px solid rgba(0, 187, 212, 0.15);\n  animation: _ngcontent-%COMP%_slideInUp 0.6s ease-out 0.5s both;\n}\n.info-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: rgba(200, 220, 230, 0.95);\n  line-height: 1.6;\n  font-weight: 500;\n  letter-spacing: 0.2px;\n}\n.info-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: rgba(0, 221, 255, 0.9);\n  font-weight: 700;\n}\n\nion-header[_ngcontent-%COMP%]   ion-toolbar[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #1f7a1f 0%, #2e9e4e 100%);\n  --color: white;\n  --border-color: rgba(255, 255, 255, 0.1);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\nion-header[_ngcontent-%COMP%]   ion-toolbar[_ngcontent-%COMP%]   ion-title[_ngcontent-%COMP%] {\n  font-weight: 800;\n  letter-spacing: 0.3px;\n  font-size: 18px;\n}\n\nion-footer[_ngcontent-%COMP%]   ion-toolbar[_ngcontent-%COMP%] {\n  --background: rgba(255, 255, 255, 0.95);\n  --border-color: rgba(0, 187, 212, 0.1);\n  padding: 10px 0;\n  border-top: 1px solid rgba(0, 187, 212, 0.1);\n  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.05);\n}\nion-footer[_ngcontent-%COMP%]   ion-toolbar[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  margin: 0 8px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  border-radius: 10px;\n  min-height: 40px;\n}\nion-footer[_ngcontent-%COMP%]   ion-toolbar[_ngcontent-%COMP%]   ion-button[color=success][_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #1f7a1f, #2fb84d);\n  box-shadow: 0 4px 12px rgba(31, 143, 53, 0.24);\n}\nion-footer[_ngcontent-%COMP%]   ion-toolbar[_ngcontent-%COMP%]   ion-button[color=success][_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  box-shadow: none;\n}\n\n\n\n@media (max-width: 576px) {\n  .modal-container[_ngcontent-%COMP%] {\n    padding: 12px;\n    gap: 12px;\n  }\n  .info-card[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .info-card[_ngcontent-%COMP%]   .large-price[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .price-item[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .price-item[_ngcontent-%COMP%]   .price-info[_ngcontent-%COMP%]   .price-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvemFrYXQtZml0cmFoL2JlcmFzLXByaWNlLW1vZGFsLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0Usb0dBQUE7RUFDQSxnQkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtBQUNGO0FBQ0U7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxNQUFBO0VBQ0EsT0FBQTtFQUNBLFFBQUE7RUFDQSxTQUFBO0VBQ0EsNEtBQUE7RUFFQSxvQkFBQTtFQUNBLFVBQUE7QUFBSjs7QUFJQTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EsU0FBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQURGOztBQUlBO0VBQ0UsMEVBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0Esa0JBQUE7RUFDQSxZQUFBO0VBQ0EsdUZBQUE7RUFFQSwyQ0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxvQ0FBQTtFQUNBLG1DQUFBO1VBQUEsMkJBQUE7QUFGRjtBQUlFO0VBQ0UsV0FBQTtFQUNBLGtCQUFBO0VBQ0EsU0FBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLDJFQUFBO0VBQ0Esa0JBQUE7QUFGSjtBQUtFO0VBQ0UsaUJBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxhQUFBO0VBQ0EscUJBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUFISjtBQU1FO0VBQ0Usa0JBQUE7RUFDQSxlQUFBO0VBQ0EsYUFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQUpKO0FBT0U7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxTQUFBO0VBQ0Esc0JBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7RUFDQSx5Q0FBQTtBQUxKOztBQVNBO0VBQ0U7SUFDRSxVQUFBO0lBQ0EsNEJBQUE7RUFORjtFQVFBO0lBQ0UsVUFBQTtJQUNBLHdCQUFBO0VBTkY7QUFDRjtBQVNBO0VBQ0UsT0FBQTtFQUNBLGdCQUFBO0VBQ0EsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsU0FBQTtBQVBGOztBQVVBO0VBQ0UsMkNBQUE7RUFDQSxVQUFBO0VBQ0Esa0JBQUE7QUFQRjtBQVVJO0VBQ0UscUJBQUE7QUFSTjtBQU9JO0VBQ0UscUJBQUE7QUFMTjtBQUlJO0VBQ0UscUJBQUE7QUFGTjtBQUNJO0VBQ0UscUJBQUE7QUFDTjtBQUZJO0VBQ0UscUJBQUE7QUFJTjtBQUFFO0VBQ0U7SUFDRSxVQUFBO0lBQ0EsMkJBQUE7RUFFSjtFQUFFO0lBQ0UsVUFBQTtJQUNBLHdCQUFBO0VBRUo7QUFDRjtBQUNFO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLG1CQUFBO0VBQ0EsY0FBQTtBQUNKO0FBRUU7RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLHFGQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLGNBQUE7QUFBSjtBQUVJO0VBQ0UsZUFBQTtFQUNBLGNBQUE7QUFBTjtBQUlFO0VBQ0UsU0FBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSx5QkFBQTtFQUNBLHFCQUFBO0VBQ0EsT0FBQTtFQUNBLHlDQUFBO0FBRko7QUFLRTtFQUNFLHFCQUFBO0VBQ0Esa0NBQUE7RUFDQSw2QkFBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtFQUNBLHdDQUFBO0VBQ0EseUJBQUE7RUFDQSxjQUFBO0FBSEo7O0FBT0E7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSw4QkFBQTtFQUNBLHlGQUFBO0VBQ0Esd0NBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLHNEQUFBO0VBQ0EsbUJBQUE7RUFDQSw0Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFKRjtBQU1FO0VBQ0UsV0FBQTtFQUNBLGtCQUFBO0VBQ0EsTUFBQTtFQUNBLE9BQUE7RUFDQSxRQUFBO0VBQ0EsV0FBQTtFQUNBLG9GQUFBO0FBSko7QUFPRTtFQUNFLG9DQUFBO0VBQ0EseUZBQUE7RUFDQSx1RkFBQTtFQUVBLDJCQUFBO0FBTko7QUFTRTtFQUNFLDhFQUFBO0VBQ0Esb0NBQUE7RUFDQSxzRkFBQTtBQVBKO0FBV0U7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxRQUFBO0VBQ0EsT0FBQTtBQVRKO0FBV0k7RUFDRSxhQUFBO0VBQ0EsOEJBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7QUFUTjtBQVlJO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLHFCQUFBO0FBVk47QUFhSTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSxzQkFBQTtBQVhOO0FBY0k7RUFDRSxlQUFBO0VBQ0EsNEJBQUE7RUFDQSxnQkFBQTtBQVpOO0FBZ0JFO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxxREFBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsY0FBQTtFQUNBLDhDQUFBO0VBQ0EseUNBQUE7QUFkSjs7QUFtQkU7RUFDRSxnQkFBQTtFQUNBLHNDQUFBO0VBQ0EsdUNBQUE7RUFDQSxtQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7RUFDQSx5QkFBQTtFQUNBLG1EQUFBO0FBaEJKO0FBa0JJO0VBQ0Usb0NBQUE7RUFDQSxzQ0FBQTtFQUNBLDhDQUFBO0FBaEJOO0FBbUJJO0VBQ0UsZUFBQTtFQUNBLGlCQUFBO0FBakJOOztBQXNCQTtFQUNFLHlGQUFBO0VBQ0Esd0NBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLDhDQUFBO0VBQ0Esa0NBQUE7QUFuQkY7QUFxQkU7RUFDRSxtQkFBQTtBQW5CSjtBQXFCSTtFQUNFLGNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSx5QkFBQTtFQUNBLHFCQUFBO0FBbkJOO0FBc0JJO0VBQ0UscUJBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBO0VBQ0Esc0JBQUE7RUFDQSxxQkFBQTtFQUNBLHFCQUFBO0VBQ0EsMENBQUE7RUFDQSxnQkFBQTtBQXBCTjtBQXNCTTtFQUNFLHNDQUFBO0VBQ0EscUJBQUE7QUFwQlI7QUF5QkU7RUFDRSxhQUFBO0VBQ0EsU0FBQTtFQUNBLHlCQUFBO0FBdkJKO0FBeUJJO0VBQ0UsT0FBQTtFQUNBLGdCQUFBO0VBQ0EsbUJBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0FBdkJOOztBQTRCQTtFQUNFLHFGQUFBO0VBQ0EsNkNBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSw4Q0FBQTtFQUNBLG1DQUFBO1VBQUEsMkJBQUE7RUFDQSx5Q0FBQTtFQUNBLDRDQUFBO0FBekJGO0FBMkJFO0VBQ0UsU0FBQTtFQUNBLGVBQUE7RUFDQSxnQ0FBQTtFQUNBLGdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtBQXpCSjtBQTJCSTtFQUNFLDZCQUFBO0VBQ0EsZ0JBQUE7QUF6Qk47O0FBK0JFO0VBQ0UsK0RBQUE7RUFDQSxjQUFBO0VBQ0Esd0NBQUE7RUFDQSxpREFBQTtBQTVCSjtBQThCSTtFQUNFLGdCQUFBO0VBQ0EscUJBQUE7RUFDQSxlQUFBO0FBNUJOOztBQWtDRTtFQUNFLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSxlQUFBO0VBQ0EsNENBQUE7RUFDQSwyQ0FBQTtBQS9CSjtBQWlDSTtFQUNFLGFBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0VBQ0EsbUJBQUE7RUFDQSxnQkFBQTtBQS9CTjtBQWlDTTtFQUNFLHVEQUFBO0VBQ0EsOENBQUE7QUEvQlI7QUFpQ1E7RUFDRSxZQUFBO0VBQ0EsZ0JBQUE7QUEvQlY7O0FBc0NBLGVBQUE7QUFDQTtFQUNFO0lBQ0UsYUFBQTtJQUNBLFNBQUE7RUFuQ0Y7RUFzQ0E7SUFDRSxhQUFBO0VBcENGO0VBc0NFO0lBQ0UsZUFBQTtFQXBDSjtFQXdDQTtJQUNFLGFBQUE7RUF0Q0Y7RUF5Q0k7SUFDRSxzQkFBQTtJQUNBLHVCQUFBO0VBdkNOO0FBQ0YiLCJzb3VyY2VzQ29udGVudCI6WyJpb24tY29udGVudCB7XHJcbiAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMGExNjI4IDAlLCAjMWEzYTUyIDQwJSwgIzBmNGM2YiA3MCUsICMwNjEwMTggMTAwJSkgIWltcG9ydGFudDtcclxuICAtLXBhZGRpbmctdG9wOiAwO1xyXG4gIC0tcGFkZGluZy1ib3R0b206IDA7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcblxyXG4gICY6OmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiAnJztcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRvcDogMDtcclxuICAgIGxlZnQ6IDA7XHJcbiAgICByaWdodDogMDtcclxuICAgIGJvdHRvbTogMDtcclxuICAgIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudChjaXJjbGUgYXQgMjAlIDUwJSwgcmdiYSgwLCAxODcsIDIxMiwgMC4wOCkgMCUsIHRyYW5zcGFyZW50IDUwJSksXHJcbiAgICAgICAgICAgICAgICByYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IDgwJSA4MCUsIHJnYmEoMzEsIDE0MywgNTMsIDAuMDYpIDAlLCB0cmFuc3BhcmVudCA1MCUpO1xyXG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XHJcbiAgICB6LWluZGV4OiAwO1xyXG4gIH1cclxufSBcclxuXHJcbi5tb2RhbC1jb250YWluZXIge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICBoZWlnaHQ6IDEwMCU7XHJcbiAgcGFkZGluZzogMTZweDtcclxuICBnYXA6IDE2cHg7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIHotaW5kZXg6IDE7XHJcbn1cclxuXHJcbi5pbmZvLWNhcmQge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxZjdhMWYgMCUsICMyZTllNGUgNjAlLCAjMGY3OTM4IDEwMCUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDE4cHg7XHJcbiAgcGFkZGluZzogMjhweCAyNHB4O1xyXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICBjb2xvcjogd2hpdGU7XHJcbiAgYm94LXNoYWRvdzogMCAxMnB4IDMycHggcmdiYSgzMSwgMTIyLCAzMSwgMC4yOCksXHJcbiAgICAgICAgICAgICAgaW5zZXQgMCAxcHggMCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSk7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjE1KTtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuICBhbmltYXRpb246IHNsaWRlSW5Eb3duIDAuNnMgZWFzZS1vdXQ7XHJcbiAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDEwcHgpO1xyXG5cclxuICAmOjpiZWZvcmUge1xyXG4gICAgY29udGVudDogJyc7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6IC01MCU7XHJcbiAgICByaWdodDogLTEwJTtcclxuICAgIHdpZHRoOiAxNTBweDtcclxuICAgIGhlaWdodDogMTUwcHg7XHJcbiAgICBiYWNrZ3JvdW5kOiByYWRpYWwtZ3JhZGllbnQoY2lyY2xlLCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMTUpLCB0cmFuc3BhcmVudCk7XHJcbiAgICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgfVxyXG5cclxuICAuaW5mby10aXRsZSB7XHJcbiAgICBtYXJnaW46IDAgMCA2cHggMDtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICBvcGFjaXR5OiAwLjk1O1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgei1pbmRleDogMTtcclxuICB9XHJcblxyXG4gIC5pbmZvLXN1YnRpdGxlIHtcclxuICAgIG1hcmdpbjogMCAwIDE4cHggMDtcclxuICAgIGZvbnQtc2l6ZTogMTJweDtcclxuICAgIG9wYWNpdHk6IDAuODU7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICB6LWluZGV4OiAxO1xyXG4gIH1cclxuXHJcbiAgLmxhcmdlLXByaWNlIHtcclxuICAgIGZvbnQtc2l6ZTogMzhweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA5MDA7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBsZXR0ZXItc3BhY2luZzogLTAuNXB4O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgei1pbmRleDogMTtcclxuICAgIHRleHQtc2hhZG93OiAwIDJweCA4cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xyXG4gIH1cclxufVxyXG5cclxuQGtleWZyYW1lcyBzbGlkZUluRG93biB7XHJcbiAgZnJvbSB7XHJcbiAgICBvcGFjaXR5OiAwO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0yMHB4KTtcclxuICB9XHJcbiAgdG8ge1xyXG4gICAgb3BhY2l0eTogMTtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICB9XHJcbn1cclxuXHJcbi5kYXRhLWNvbnRhaW5lciB7XHJcbiAgZmxleDogMTtcclxuICBvdmVyZmxvdy15OiBhdXRvO1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICBnYXA6IDE2cHg7XHJcbn1cclxuXHJcbi5zZWN0aW9uIHtcclxuICBhbmltYXRpb246IHNsaWRlSW5VcCAwLjVzIGVhc2Utb3V0IGZvcndhcmRzO1xyXG4gIG9wYWNpdHk6IDA7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG5cclxuICBAZm9yICRpIGZyb20gMSB0aHJvdWdoIDUge1xyXG4gICAgJjpudGgtb2YtdHlwZSgjeyRpfSkge1xyXG4gICAgICBhbmltYXRpb24tZGVsYXk6IDAuMXMgKiAkaTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIEBrZXlmcmFtZXMgc2xpZGVJblVwIHtcclxuICAgIGZyb20ge1xyXG4gICAgICBvcGFjaXR5OiAwO1xyXG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMTVweCk7XHJcbiAgICB9XHJcbiAgICB0byB7XHJcbiAgICAgIG9wYWNpdHk6IDE7XHJcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5zZWN0aW9uLWhlYWRlciB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGdhcDogMTJweDtcclxuICAgIG1hcmdpbi1ib3R0b206IDE0cHg7XHJcbiAgICBwYWRkaW5nOiAwIDRweDtcclxuICB9XHJcblxyXG4gIC5zZWN0aW9uLWljb24ge1xyXG4gICAgd2lkdGg6IDM2cHg7XHJcbiAgICBoZWlnaHQ6IDM2cHg7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDAsIDE4NywgMjEyLCAwLjE1KSwgcmdiYSgzMSwgMTQzLCA1MywgMC4xMikpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICBmbGV4LXNocmluazogMDtcclxuXHJcbiAgICBpb24taWNvbiB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICAgICAgY29sb3I6ICMwZjc5Mzg7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuc2VjdGlvbi10aXRsZSB7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgY29sb3I6ICNmZmZmZmY7XHJcbiAgICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuOHB4O1xyXG4gICAgZmxleDogMTtcclxuICAgIHRleHQtc2hhZG93OiAwIDJweCA2cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xyXG4gIH1cclxuXHJcbiAgLnNlY3Rpb24tYmFkZ2Uge1xyXG4gICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLCAxODcsIDIxMiwgMC4yKTtcclxuICAgIGNvbG9yOiByZ2JhKDAsIDIyMSwgMjU1LCAwLjkpO1xyXG4gICAgcGFkZGluZzogNHB4IDEwcHg7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gICAgZm9udC1zaXplOiAxMHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGxldHRlci1zcGFjaW5nOiAwLjVweDtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMCwgMTg3LCAyMTIsIDAuMyk7XHJcbiAgICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xyXG4gICAgZmxleC1zaHJpbms6IDA7XHJcbiAgfVxyXG59XHJcblxyXG4ucHJpY2UtaXRlbSB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTUpLCByZ2JhKDI0OCwgMjUyLCAyNTQsIDAuOTMpKTtcclxuICBib3JkZXI6IDJweCBzb2xpZCByZ2JhKDAsIDE4NywgMjEyLCAwLjIpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDE0cHg7XHJcbiAgcGFkZGluZzogMTZweCAxOHB4O1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC40cyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSk7XHJcbiAgbWFyZ2luLWJvdHRvbTogMTBweDtcclxuICBib3gtc2hhZG93OiAwIDZweCAxNnB4IHJnYmEoMiwgNzMsIDk1LCAwLjA4KTtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuXHJcbiAgJjo6YmVmb3JlIHtcclxuICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgdG9wOiAwO1xyXG4gICAgbGVmdDogMDtcclxuICAgIHJpZ2h0OiAwO1xyXG4gICAgaGVpZ2h0OiAxcHg7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHRyYW5zcGFyZW50LCByZ2JhKDAsIDE4NywgMjEyLCAwLjMpLCB0cmFuc3BhcmVudCk7XHJcbiAgfVxyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIGJvcmRlci1jb2xvcjogcmdiYSgwLCAxODcsIDIxMiwgMC40KTtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC45OCksIHJnYmEoMjQ1LCAyNTAsIDI1NSwgMC45NikpO1xyXG4gICAgYm94LXNoYWRvdzogMCAxMHB4IDI0cHggcmdiYSgyLCAxMDIsIDEzNSwgMC4xNCksXHJcbiAgICAgICAgICAgICAgICBpbnNldCAwIDFweCAwIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4zKTtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICB9XHJcblxyXG4gICYuc2VsZWN0ZWQge1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2U4ZjVlOSAwJSwgcmdiYSgyMzIsIDI0NSwgMjMzLCAwLjkpIDEwMCUpO1xyXG4gICAgYm9yZGVyLWNvbG9yOiByZ2JhKDMxLCAxNDMsIDUzLCAwLjUpO1xyXG4gICAgYm94LXNoYWRvdzogMCA4cHggMjRweCByZ2JhKDMxLCAxNDMsIDUzLCAwLjE4KSxcclxuICAgICAgICAgICAgICAgIGluc2V0IDAgMXB4IDAgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjQpO1xyXG4gIH1cclxuXHJcbiAgLnByaWNlLWluZm8ge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICBnYXA6IDZweDtcclxuICAgIGZsZXg6IDE7XHJcblxyXG4gICAgLnByaWNlLWhlYWRlciB7XHJcbiAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgICAgZ2FwOiAxMnB4O1xyXG4gICAgfVxyXG5cclxuICAgIC5wcmljZS1sYWJlbCB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgICAgY29sb3I6ICMxYTFhMWE7XHJcbiAgICAgIGxldHRlci1zcGFjaW5nOiAwLjJweDtcclxuICAgIH1cclxuXHJcbiAgICAucHJpY2UtdmFsdWUge1xyXG4gICAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA5MDA7XHJcbiAgICAgIGNvbG9yOiAjMGY3OTM4O1xyXG4gICAgICBsZXR0ZXItc3BhY2luZzogLTAuM3B4O1xyXG4gICAgfVxyXG5cclxuICAgIC5wcmljZS1sb2NhdGlvbiB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTJweDtcclxuICAgICAgY29sb3I6IHJnYmEoNTEsIDUxLCA1MSwgMC43KTtcclxuICAgICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5jaGVja21hcmsge1xyXG4gICAgd2lkdGg6IDI4cHg7XHJcbiAgICBoZWlnaHQ6IDI4cHg7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmLCAjMmZiODRkKTtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICBmb250LXdlaWdodDogOTAwO1xyXG4gICAgZm9udC1zaXplOiAxNnB4O1xyXG4gICAgZmxleC1zaHJpbms6IDA7XHJcbiAgICBib3gtc2hhZG93OiAwIDRweCAxMnB4IHJnYmEoMzEsIDE0MywgNTMsIDAuMjgpO1xyXG4gICAgYm9yZGVyOiAycHggc29saWQgcmdiYSgzMSwgMTQzLCA1MywgMC4xNSk7XHJcbiAgfVxyXG59XHJcblxyXG4uY3VzdG9tLWJ1dHRvbiB7XHJcbiAgYnV0dG9uIHtcclxuICAgIC0tY29sb3I6ICMxZjdhMWY7XHJcbiAgICAtLWJvcmRlci1jb2xvcjogcmdiYSgwLCAxODcsIDIxMiwgMC4zKTtcclxuICAgIC0tYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjk1KTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDE0cHg7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xyXG4gICAgdHJhbnNpdGlvbjogYWxsIDAuNHMgZWFzZTtcclxuICAgIGJvcmRlcjogMnB4IHNvbGlkIHJnYmEoMCwgMTg3LCAyMTIsIDAuMykgIWltcG9ydGFudDtcclxuXHJcbiAgICAmOmhvdmVyIHtcclxuICAgICAgLS1iYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDEpO1xyXG4gICAgICAtLWJvcmRlci1jb2xvcjogcmdiYSgwLCAxODcsIDIxMiwgMC41KTtcclxuICAgICAgYm94LXNoYWRvdzogMCA2cHggMTZweCByZ2JhKDAsIDE4NywgMjEyLCAwLjE1KTtcclxuICAgIH1cclxuXHJcbiAgICBpb24taWNvbiB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICAgICAgbWFyZ2luLXJpZ2h0OiA4cHg7XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG4uY3VzdG9tLWlucHV0LWdyb3VwIHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTUpLCByZ2JhKDI0OCwgMjUyLCAyNTQsIDAuOTMpKTtcclxuICBib3JkZXI6IDJweCBzb2xpZCByZ2JhKDMxLCAxNDMsIDUzLCAwLjMpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDE0cHg7XHJcbiAgcGFkZGluZzogMThweDtcclxuICBtYXJnaW4tYm90dG9tOiAxMHB4O1xyXG4gIGJveC1zaGFkb3c6IDAgOHB4IDIwcHggcmdiYSgzMSwgMTQzLCA1MywgMC4xMik7XHJcbiAgYW5pbWF0aW9uOiBzbGlkZUluVXAgMC40cyBlYXNlLW91dDtcclxuXHJcbiAgLmlucHV0LXdyYXBwZXIge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTZweDtcclxuXHJcbiAgICBsYWJlbCB7XHJcbiAgICAgIGRpc3BsYXk6IGJsb2NrO1xyXG4gICAgICBmb250LXNpemU6IDEycHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgICAgIGNvbG9yOiAjMGQ1YTJmO1xyXG4gICAgICBtYXJnaW4tYm90dG9tOiA4cHg7XHJcbiAgICAgIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XHJcbiAgICAgIGxldHRlci1zcGFjaW5nOiAwLjVweDtcclxuICAgIH1cclxuXHJcbiAgICBpb24taW5wdXQge1xyXG4gICAgICAtLXBhZGRpbmctc3RhcnQ6IDE0cHg7XHJcbiAgICAgIC0tcGFkZGluZy1lbmQ6IDE0cHg7XHJcbiAgICAgIC0tcGFkZGluZy10b3A6IDEycHg7XHJcbiAgICAgIC0tcGFkZGluZy1ib3R0b206IDEycHg7XHJcbiAgICAgIC0tYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgICAgLS1iYWNrZ3JvdW5kOiAjZmZmZmZmO1xyXG4gICAgICAtLWJvcmRlcjogMnB4IHNvbGlkIHJnYmEoMCwgMTg3LCAyMTIsIDAuMik7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcblxyXG4gICAgICAmOmZvY3VzIHtcclxuICAgICAgICAtLWJvcmRlci1jb2xvcjogcmdiYSgzMSwgMTQzLCA1MywgMC40KTtcclxuICAgICAgICAtLWJhY2tncm91bmQ6ICNmZmZmZmY7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5idXR0b24tZ3JvdXAge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGdhcDogMTBweDtcclxuICAgIGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XHJcblxyXG4gICAgYnV0dG9uIHtcclxuICAgICAgZmxleDogMTtcclxuICAgICAgbWF4LXdpZHRoOiAxMjBweDtcclxuICAgICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgICAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLmluZm8tYm94IHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDAsIDE4NywgMjEyLCAwLjEyKSwgcmdiYSgzMSwgMTQzLCA1MywgMC4wOCkpO1xyXG4gIGJvcmRlci1sZWZ0OiA0cHggc29saWQgcmdiYSgwLCAxODcsIDIxMiwgMC42KTtcclxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gIHBhZGRpbmc6IDE0cHggMTZweDtcclxuICBtYXJnaW4tdG9wOiBhdXRvO1xyXG4gIGJveC1zaGFkb3c6IDAgNnB4IDE2cHggcmdiYSgwLCAxODcsIDIxMiwgMC4wOCk7XHJcbiAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDEwcHgpO1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMCwgMTg3LCAyMTIsIDAuMTUpO1xyXG4gIGFuaW1hdGlvbjogc2xpZGVJblVwIDAuNnMgZWFzZS1vdXQgMC41cyBib3RoO1xyXG5cclxuICBwIHtcclxuICAgIG1hcmdpbjogMDtcclxuICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgIGNvbG9yOiByZ2JhKDIwMCwgMjIwLCAyMzAsIDAuOTUpO1xyXG4gICAgbGluZS1oZWlnaHQ6IDEuNjtcclxuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XHJcbiAgICBsZXR0ZXItc3BhY2luZzogMC4ycHg7XHJcblxyXG4gICAgc3Ryb25nIHtcclxuICAgICAgY29sb3I6IHJnYmEoMCwgMjIxLCAyNTUsIDAuOSk7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG5pb24taGVhZGVyIHtcclxuICBpb24tdG9vbGJhciB7XHJcbiAgICAtLWJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxZjdhMWYgMCUsICMyZTllNGUgMTAwJSk7XHJcbiAgICAtLWNvbG9yOiB3aGl0ZTtcclxuICAgIC0tYm9yZGVyLWNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSk7XHJcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpO1xyXG5cclxuICAgIGlvbi10aXRsZSB7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgICAgIGxldHRlci1zcGFjaW5nOiAwLjNweDtcclxuICAgICAgZm9udC1zaXplOiAxOHB4O1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuaW9uLWZvb3RlciB7XHJcbiAgaW9uLXRvb2xiYXIge1xyXG4gICAgLS1iYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTUpO1xyXG4gICAgLS1ib3JkZXItY29sb3I6IHJnYmEoMCwgMTg3LCAyMTIsIDAuMSk7XHJcbiAgICBwYWRkaW5nOiAxMHB4IDA7XHJcbiAgICBib3JkZXItdG9wOiAxcHggc29saWQgcmdiYSgwLCAxODcsIDIxMiwgMC4xKTtcclxuICAgIGJveC1zaGFkb3c6IDAgLTRweCAxMnB4IHJnYmEoMCwgMCwgMCwgMC4wNSk7XHJcblxyXG4gICAgaW9uLWJ1dHRvbiB7XHJcbiAgICAgIG1hcmdpbjogMCA4cHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICAgIGxldHRlci1zcGFjaW5nOiAwLjNweDtcclxuICAgICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgICAgbWluLWhlaWdodDogNDBweDtcclxuXHJcbiAgICAgICZbY29sb3I9XCJzdWNjZXNzXCJdIHtcclxuICAgICAgICAtLWJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxZjdhMWYsICMyZmI4NGQpO1xyXG4gICAgICAgIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgzMSwgMTQzLCA1MywgMC4yNCk7XHJcblxyXG4gICAgICAgICY6ZGlzYWJsZWQge1xyXG4gICAgICAgICAgb3BhY2l0eTogMC42O1xyXG4gICAgICAgICAgYm94LXNoYWRvdzogbm9uZTtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbi8qIFJlc3BvbnNpdmUgKi9cclxuQG1lZGlhIChtYXgtd2lkdGg6IDU3NnB4KSB7XHJcbiAgLm1vZGFsLWNvbnRhaW5lciB7XHJcbiAgICBwYWRkaW5nOiAxMnB4O1xyXG4gICAgZ2FwOiAxMnB4O1xyXG4gIH1cclxuXHJcbiAgLmluZm8tY2FyZCB7XHJcbiAgICBwYWRkaW5nOiAxNnB4O1xyXG5cclxuICAgIC5sYXJnZS1wcmljZSB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMjRweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5wcmljZS1pdGVtIHtcclxuICAgIHBhZGRpbmc6IDEycHg7XHJcblxyXG4gICAgLnByaWNlLWluZm8ge1xyXG4gICAgICAucHJpY2UtaGVhZGVyIHtcclxuICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgICAgIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  }));
}
_staticBlock();

/***/ },

/***/ 141
/*!*******************************************************************!*\
  !*** ./src/app/pages/zakat-fitrah/zakat-fitrah-routing.module.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatFitrahPageRoutingModule: () => (/* binding */ ZakatFitrahPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _zakat_fitrah_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zakat-fitrah.page */ 8799);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _zakat_fitrah_page__WEBPACK_IMPORTED_MODULE_1__.ZakatFitrahPage
}];
class ZakatFitrahPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatFitrahPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatFitrahPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: ZakatFitrahPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](ZakatFitrahPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 3412
/*!***********************************************************!*\
  !*** ./src/app/pages/zakat-fitrah/zakat-fitrah.module.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatFitrahPageModule: () => (/* binding */ ZakatFitrahPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _zakat_fitrah_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./zakat-fitrah-routing.module */ 141);
/* harmony import */ var _zakat_fitrah_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./zakat-fitrah.page */ 8799);
/* harmony import */ var _beras_price_modal_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./beras-price-modal.component */ 3002);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;







class ZakatFitrahPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatFitrahPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatFitrahPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineNgModule"]({
    type: ZakatFitrahPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _zakat_fitrah_routing_module__WEBPACK_IMPORTED_MODULE_3__.ZakatFitrahPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsetNgModuleScope"](ZakatFitrahPageModule, {
    declarations: [_zakat_fitrah_page__WEBPACK_IMPORTED_MODULE_4__.ZakatFitrahPage, _beras_price_modal_component__WEBPACK_IMPORTED_MODULE_5__.BerasPriceModalComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _zakat_fitrah_routing_module__WEBPACK_IMPORTED_MODULE_3__.ZakatFitrahPageRoutingModule]
  });
})();

/***/ },

/***/ 8799
/*!*********************************************************!*\
  !*** ./src/app/pages/zakat-fitrah/zakat-fitrah.page.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatFitrahPage: () => (/* binding */ ZakatFitrahPage)
/* harmony export */ });
/* harmony import */ var C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var _beras_price_modal_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./beras-price-modal.component */ 3002);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _services_beras_price_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/beras-price.service */ 823);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 4456);

var _staticBlock;







function ZakatFitrahPage_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 7)(1, "h3", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Bayar dengan beras atau makanan pokok");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 17)(4, "label", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "Jumlah Orang");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "input", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function ZakatFitrahPage_div_21_Template_input_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r1.jumlahOrang, $event) || (ctx_r1.jumlahOrang = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("change", function ZakatFitrahPage_div_21_Template_input_change_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.onJumlahOrangChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div", 20)(8, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.jumlahOrang);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("Takaran: ", ctx_r1.TAKARAN_PER_ORANG, " kg per orang");
  }
}
function ZakatFitrahPage_div_22_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 20)(1, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("Total beras: ", ctx_r1.jumlahOrang * ctx_r1.TAKARAN_PER_ORANG, " kg");
  }
}
function ZakatFitrahPage_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 7)(1, "h3", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Bayar dengan uang");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 17)(4, "label", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "Jumlah Orang");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "input", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function ZakatFitrahPage_div_22_Template_input_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r1.jumlahOrang, $event) || (ctx_r1.jumlahOrang = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("change", function ZakatFitrahPage_div_22_Template_input_change_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.onJumlahOrangChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div", 17)(8, "label", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "Harga beras");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "input", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function ZakatFitrahPage_div_22_Template_input_ngModelChange_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r1.hargaBeras, $event) || (ctx_r1.hargaBeras = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("change", function ZakatFitrahPage_div_22_Template_input_change_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.onHargaBerasChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function ZakatFitrahPage_div_22_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.cariHargaBeras());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, " Cari harga beras ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](13, ZakatFitrahPage_div_22_div_13_Template, 3, 1, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.jumlahOrang);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.hargaBeras);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.jumlahOrang > 0 && ctx_r1.hargaBeras > 0);
  }
}
function ZakatFitrahPage_div_23_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r1.totalBerasKg, " kg ");
  }
}
function ZakatFitrahPage_div_23_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" Rp. ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](2, 1, ctx_r1.jumlahZakatUang, "1.0-0"), " ");
  }
}
function ZakatFitrahPage_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 7)(1, "h3", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Jumlah Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](4, ZakatFitrahPage_div_23_span_4_Template, 2, 1, "span", 25)(5, ZakatFitrahPage_div_23_span_5_Template, 3, 4, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.paymentMethod === "beras");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.paymentMethod === "uang");
  }
}
function ZakatFitrahPage_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 27)(1, "button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function ZakatFitrahPage_div_24_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.hitung());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "ion-icon", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, " HITUNG ZAKAT ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
}
class ZakatFitrahPage {
  constructor(router, berasPriceService, modalController, loadingController, toastController) {
    this.router = router;
    this.berasPriceService = berasPriceService;
    this.modalController = modalController;
    this.loadingController = loadingController;
    this.toastController = toastController;
    // Constants
    this.TAKARAN_PER_ORANG = 2.5; // kg
    // Properties
    this.paymentMethod = null;
    this.jumlahOrang = 0;
    this.hargaBeras = 0;
    this.totalBerasKg = 0;
    this.jumlahZakatUang = 0;
    this.isLoadingPrice = false;
  }
  ngOnInit() {}
  // Select payment method and show form
  selectPaymentMethod(method) {
    this.paymentMethod = method;
    this.resetForm();
  }
  // Reset form values
  resetForm() {
    this.jumlahOrang = 0;
    this.hargaBeras = 0;
    this.totalBerasKg = 0;
    this.jumlahZakatUang = 0;
  }
  // Calculate zakat beras: jumlah_anggota * TAKARAN_PER_ORANG
  hitungZakatBeras(jumlahAnggota) {
    return jumlahAnggota * this.TAKARAN_PER_ORANG;
  }
  // Calculate zakat uang: total_beras * harga_beras
  hitungZakatUang(jumlahAnggota, hargaBeras) {
    const totalBeras = this.hitungZakatBeras(jumlahAnggota);
    return totalBeras * hargaBeras;
  }
  // On jumlah orang change
  onJumlahOrangChange() {
    if (this.paymentMethod === 'beras') {
      this.totalBerasKg = this.hitungZakatBeras(this.jumlahOrang);
    } else if (this.paymentMethod === 'uang') {
      this.jumlahZakatUang = this.hitungZakatUang(this.jumlahOrang, this.hargaBeras);
    }
  }
  // On harga beras change
  onHargaBerasChange() {
    if (this.paymentMethod === 'uang') {
      this.jumlahZakatUang = this.hitungZakatUang(this.jumlahOrang, this.hargaBeras);
    }
  }
  // Cari harga beras
  cariHargaBeras() {
    var _this = this;
    return (0,C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.isLoadingPrice) {
        return;
      }
      _this.isLoadingPrice = true;
      try {
        const loading = yield _this.loadingController.create({
          message: 'Mengambil data harga beras terbaru dari BPS...',
          spinner: 'crescent'
        });
        yield loading.present();
        _this.berasPriceService.getBerasPrice().subscribe({
          next: function () {
            var _ref = (0,C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (response) {
              yield loading.dismiss();
              _this.isLoadingPrice = false;
              if (response.success && response.data.length > 0) {
                yield _this.showPriceModal(response.data, response.average);
              } else {
                yield _this.showToast('Menggunakan data harga default BPS', 'warning');
                yield _this.showPriceModal([{
                  tahun: new Date().getFullYear(),
                  bulan: '-',
                  harga: response.average
                }], response.average);
              }
            });
            return function next(_x) {
              return _ref.apply(this, arguments);
            };
          }(),
          error: function () {
            var _ref2 = (0,C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (_error) {
              yield loading.dismiss();
              _this.isLoadingPrice = false;
              console.error('Error fetching beras price:', _error);
              yield _this.showToast('Gagal mengambil data. Menggunakan harga default.', 'danger');
              // Set harga default dan user bisa manual edit
              _this.hargaBeras = 14282;
            });
            return function error(_x2) {
              return _ref2.apply(this, arguments);
            };
          }()
        });
      } catch (error) {
        _this.isLoadingPrice = false;
        console.error('Error:', error);
        yield _this.showToast('Terjadi kesalahan saat mengambil data harga.', 'danger');
      }
    })();
  }
  /**
   * Tampilkan modal untuk pilih harga
   */
  showPriceModal(priceData, averagePrice) {
    var _this2 = this;
    return (0,C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _this2.modalController.create({
        component: _beras_price_modal_component__WEBPACK_IMPORTED_MODULE_1__.BerasPriceModalComponent,
        componentProps: {
          priceData: priceData,
          averagePrice: averagePrice
        },
        cssClass: 'beras-price-modal',
        backdropDismiss: false
      });
      modal.onDidDismiss().then(/*#__PURE__*/function () {
        var _ref3 = (0,C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (result) {
          if (result.data && result.data.selectedPrice) {
            _this2.hargaBeras = result.data.selectedPrice;
            _this2.onHargaBerasChange();
            yield _this2.showToast(`Harga beras Rp ${_this2.hargaBeras.toLocaleString('id-ID')}/kg dipilih`, 'success');
          }
        });
        return function (_x3) {
          return _ref3.apply(this, arguments);
        };
      }());
      yield modal.present();
    })();
  }
  /**
   * Show toast message
   */
  showToast(_x4) {
    var _this3 = this;
    return (0,C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (message, color = 'success') {
      const toast = yield _this3.toastController.create({
        message: message,
        duration: 3000,
        position: 'bottom',
        color: color
      });
      yield toast.present();
    }).apply(this, arguments);
  }
  // Submit calculation
  hitung() {
    if (this.paymentMethod === 'beras') {
      if (this.jumlahOrang === 0) {
        alert('Silakan isi jumlah orang terlebih dahulu');
        return;
      }
      alert(`Total Zakat Fitrah: ${this.totalBerasKg} kg beras`);
    } else if (this.paymentMethod === 'uang') {
      if (this.jumlahOrang === 0 || this.hargaBeras === 0) {
        alert('Silakan isi jumlah orang dan harga beras terlebih dahulu');
        return;
      }
      alert(`Total Zakat Fitrah: Rp. ${this.jumlahZakatUang.toLocaleString('id-ID')}`);
    }
  }
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatFitrahPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatFitrahPage)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_beras_price_service__WEBPACK_IMPORTED_MODULE_5__.BerasPriceService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_6__.LoadingController), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ToastController));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: ZakatFitrahPage,
    selectors: [["app-zakat-fitrah"]],
    standalone: false,
    decls: 25,
    vars: 12,
    consts: [[3, "translucent"], ["color", "success"], ["slot", "start"], ["defaultHref", "/kalkulator", "text", ""], [1, "ion-text-center"], [1, "zakat-fitrah-content", 3, "fullscreen"], [1, "content-container"], [1, "card-section"], [1, "section-title"], [1, "payment-option"], ["type", "radio", "id", "beras", "name", "payment", "value", "beras", 1, "radio-input", 3, "change", "checked"], ["for", "beras", 1, "payment-label"], [1, "radio-circle"], ["type", "radio", "id", "uang", "name", "payment", "value", "uang", 1, "radio-input", 3, "change", "checked"], ["for", "uang", 1, "payment-label"], ["class", "card-section", 4, "ngIf"], ["class", "button-section", 4, "ngIf"], [1, "input-group"], [1, "input-label"], ["type", "number", "placeholder", "Masukkan jumlah orang", 1, "form-input", 3, "ngModelChange", "change", "ngModel"], [1, "info-text"], ["type", "number", "placeholder", "Masukkan harga beras per kg", 1, "form-input", 3, "ngModelChange", "change", "ngModel"], [1, "cari-harga-btn", 3, "click"], ["class", "info-text", 4, "ngIf"], [1, "zakat-amount"], ["class", "amount-text", 4, "ngIf"], [1, "amount-text"], [1, "button-section"], [1, "hitung-button", 3, "click"], ["name", "calculator-outline"]],
    template: function ZakatFitrahPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "Zakat Fitrah");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "ion-content", 5)(7, "div", 6)(8, "div", 7)(9, "h3", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10, "Pilih pilihan pembayaran");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "div", 9)(12, "input", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("change", function ZakatFitrahPage_Template_input_change_12_listener() {
          return ctx.selectPaymentMethod("beras");
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "label", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](14, "span", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, " Bayar dengan beras atau makanan pokok ");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "div", 9)(17, "input", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("change", function ZakatFitrahPage_Template_input_change_17_listener() {
          return ctx.selectPaymentMethod("uang");
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](18, "label", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](19, "span", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](20, " Bayar dengan uang ");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](21, ZakatFitrahPage_div_21_Template, 10, 2, "div", 15)(22, ZakatFitrahPage_div_22_Template, 14, 3, "div", 15)(23, ZakatFitrahPage_div_23_Template, 6, 2, "div", 15)(24, ZakatFitrahPage_div_24_Template, 4, 0, "div", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("checked", ctx.paymentMethod === "beras");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("checked", ctx.paymentMethod === "beras");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("checked", ctx.paymentMethod === "uang");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("checked", ctx.paymentMethod === "uang");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.paymentMethod === "beras");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.paymentMethod === "uang");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.paymentMethod !== null);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.paymentMethod !== null);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonBackButton, _angular_common__WEBPACK_IMPORTED_MODULE_7__.DecimalPipe],
    styles: ["@charset \"UTF-8\";\n.zakat-fitrah-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #f0f7f4 0%, #e8f5e9 100%);\n  --padding: 0;\n}\n\n.content-container[_ngcontent-%COMP%] {\n  padding: 20px 15px 30px 15px;\n}\n\n.card-section[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.95);\n  border-radius: 16px;\n  border: none;\n  padding: 24px;\n  margin-bottom: 20px;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04);\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n  position: relative;\n  overflow: hidden;\n  animation: _ngcontent-%COMP%_slideInUp 0.4s ease-out;\n  border-left: 5px solid #0f7938;\n  transition: all 0.3s ease;\n}\n.card-section[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.06);\n  transform: translateY(-2px);\n}\n.card-section[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 3px;\n  background: linear-gradient(90deg, #0f7938, #1a9a4d, #0f7938);\n  border-radius: 16px 16px 0 0;\n}\n\n@keyframes _ngcontent-%COMP%_slideInUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.section-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: #0f7938;\n  margin: 0 0 18px 0;\n  display: block;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.section-title[_ngcontent-%COMP%]::before {\n  content: \"\";\n  width: 4px;\n  height: 20px;\n  background: linear-gradient(135deg, #0f7938, #1a9a4d);\n  border-radius: 2px;\n}\n\n.payment-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 15px 0;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  border-bottom: 1px solid #f0f0f0;\n}\n.payment-option[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.payment-option[_ngcontent-%COMP%]:hover {\n  padding-left: 8px;\n}\n.payment-option[_ngcontent-%COMP%]:hover   .payment-label[_ngcontent-%COMP%] {\n  color: #0f7938;\n}\n\n.radio-input[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.payment-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  cursor: pointer;\n  font-size: 15px;\n  color: #333;\n  margin: 0;\n  font-weight: 500;\n  transition: all 0.3s ease;\n}\n\n.radio-circle[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border: 2.5px solid #d0d0d0;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.3s ease;\n  flex-shrink: 0;\n  background: #ffffff;\n}\n.radio-circle.checked[_ngcontent-%COMP%] {\n  border-color: #0f7938;\n  background: linear-gradient(135deg, #0f7938, #1a9a4d);\n  box-shadow: 0 3px 10px rgba(15, 121, 56, 0.2);\n}\n.radio-circle.checked[_ngcontent-%COMP%]::after {\n  content: \"\";\n  width: 7px;\n  height: 11px;\n  border: solid #ffffff;\n  border-width: 0 2px 2px 0;\n  transform: rotate(45deg);\n}\n\n.input-group[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.input-group[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n\n.input-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 700;\n  color: #555;\n  margin-bottom: 10px;\n  padding: 0 5px;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n\n.form-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px 16px;\n  border: 2px solid #e0e0e0;\n  border-radius: 12px;\n  font-size: 15px;\n  color: #333;\n  background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);\n  transition: all 0.3s ease;\n  box-sizing: border-box;\n  font-weight: 500;\n}\n.form-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #0f7938;\n  background: linear-gradient(135deg, #ffffff 0%, #fafafa 100%);\n  box-shadow: 0 4px 16px rgba(15, 121, 56, 0.15);\n}\n.form-input[_ngcontent-%COMP%]::placeholder {\n  color: #aaa;\n}\n\n.cari-harga-btn[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  margin-top: 12px;\n  padding: 12px 16px;\n  background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);\n  border: none;\n  border-radius: 10px;\n  color: white;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 15px rgba(33, 150, 243, 0.25);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.cari-harga-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(33, 150, 243, 0.35);\n}\n.cari-harga-btn[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.cari-harga-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n\n.info-text[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  padding: 12px 16px;\n  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);\n  border-radius: 10px;\n  border-left: 4px solid #0f7938;\n  animation: _ngcontent-%COMP%_slideInLeft 0.3s ease-out;\n}\n.info-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #2e7d32;\n  font-size: 13px;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.info-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]::before {\n  content: \"\u2713\";\n  font-weight: bold;\n}\n\n@keyframes _ngcontent-%COMP%_slideInLeft {\n  from {\n    opacity: 0;\n    transform: translateX(-10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n.zakat-amount[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(15, 121, 56, 0.1) 0%, rgba(26, 154, 77, 0.08) 100%);\n  border-radius: 14px;\n  padding: 28px;\n  text-align: center;\n  min-height: 100px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 2px solid rgba(15, 121, 56, 0.15);\n  position: relative;\n  overflow: hidden;\n}\n.zakat-amount[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50%;\n  right: -50%;\n  width: 200%;\n  height: 200%;\n  background: radial-gradient(circle, rgba(26, 154, 77, 0.05) 1px, transparent 1px);\n  background-size: 40px 40px;\n}\n\n.amount-text[_ngcontent-%COMP%] {\n  font-size: 36px;\n  font-weight: 800;\n  color: #0f7938;\n  position: relative;\n  z-index: 1;\n  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);\n}\n\n.button-section[_ngcontent-%COMP%] {\n  margin: 24px 0 0 0;\n}\n\n.hitung-button[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 16px;\n  background: linear-gradient(135deg, #0f7938 0%, #1a9a4d 100%);\n  border: none;\n  border-radius: 12px;\n  color: #ffffff;\n  font-size: 16px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  box-shadow: 0 6px 20px rgba(15, 121, 56, 0.3);\n  text-transform: uppercase;\n  letter-spacing: 0.7px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  position: relative;\n  overflow: hidden;\n}\n.hitung-button[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: -100%;\n  width: 100%;\n  height: 100%;\n  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);\n  transition: left 0.5s ease;\n}\n.hitung-button[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n.hitung-button[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 10px 30px rgba(15, 121, 56, 0.4);\n  --background: linear-gradient(135deg, #1a9a4d 0%, #0f7938 100%);\n}\n.hitung-button[_ngcontent-%COMP%]:hover::before {\n  left: 100%;\n}\n.hitung-button[_ngcontent-%COMP%]:active {\n  transform: translateY(-1px);\n}\n\n@media (max-width: 576px) {\n  .content-container[_ngcontent-%COMP%] {\n    padding: 15px 12px 100px 12px;\n  }\n  .card-section[_ngcontent-%COMP%] {\n    padding: 18px;\n    margin-bottom: 15px;\n    border-radius: 14px;\n  }\n  .section-title[_ngcontent-%COMP%] {\n    font-size: 14px;\n    margin-bottom: 14px;\n    gap: 8px;\n  }\n  .section-title[_ngcontent-%COMP%]::before {\n    width: 3px;\n    height: 16px;\n  }\n  .payment-label[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .input-label[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .form-input[_ngcontent-%COMP%] {\n    padding: 12px 14px;\n    font-size: 14px;\n  }\n  .amount-text[_ngcontent-%COMP%] {\n    font-size: 32px;\n  }\n  .hitung-button[_ngcontent-%COMP%] {\n    padding: 14px;\n    font-size: 15px;\n    gap: 8px;\n  }\n  .hitung-button[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .cari-harga-btn[_ngcontent-%COMP%] {\n    padding: 11px 14px;\n    font-size: 13px;\n  }\n}\n@media (min-width: 577px) and (max-width: 768px) {\n  .card-section[_ngcontent-%COMP%] {\n    max-width: 500px;\n    margin-left: auto;\n    margin-right: auto;\n  }\n}\n@media (min-width: 769px) {\n  .content-container[_ngcontent-%COMP%] {\n    max-width: 600px;\n    margin: 0 auto;\n    padding: 30px 20px 30px 20px;\n  }\n  .card-section[_ngcontent-%COMP%] {\n    padding: 28px;\n    margin-bottom: 24px;\n    border-radius: 18px;\n  }\n  .section-title[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n  .amount-text[_ngcontent-%COMP%] {\n    font-size: 40px;\n  }\n  .hitung-button[_ngcontent-%COMP%] {\n    padding: 18px;\n    font-size: 17px;\n    gap: 12px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvemFrYXQtZml0cmFoL3pha2F0LWZpdHJhaC5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsZ0JBQWdCO0FBQWhCO0VBQ0UsK0RBQUE7RUFDQSxZQUFBO0FBRUY7O0FBQ0E7RUFDRSw0QkFBQTtBQUVGOztBQUVBO0VBQ0UscUNBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx5RUFBQTtFQUNBLG1DQUFBO1VBQUEsMkJBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0Esa0NBQUE7RUFDQSw4QkFBQTtFQUNBLHlCQUFBO0FBQ0Y7QUFDRTtFQUNFLDBFQUFBO0VBQ0EsMkJBQUE7QUFDSjtBQUVFO0VBQ0UsV0FBQTtFQUNBLGtCQUFBO0VBQ0EsTUFBQTtFQUNBLE9BQUE7RUFDQSxRQUFBO0VBQ0EsV0FBQTtFQUNBLDZEQUFBO0VBQ0EsNEJBQUE7QUFBSjs7QUFJQTtFQUNFO0lBQ0UsVUFBQTtJQUNBLDJCQUFBO0VBREY7RUFHQTtJQUNFLFVBQUE7SUFDQSx3QkFBQTtFQURGO0FBQ0Y7QUFJQTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSxrQkFBQTtFQUNBLGNBQUE7RUFDQSx5QkFBQTtFQUNBLHFCQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtBQUZGO0FBSUU7RUFDRSxXQUFBO0VBQ0EsVUFBQTtFQUNBLFlBQUE7RUFDQSxxREFBQTtFQUNBLGtCQUFBO0FBRko7O0FBT0E7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0VBQ0EsZUFBQTtFQUNBLHlCQUFBO0VBQ0EsZ0NBQUE7QUFKRjtBQU1FO0VBQ0UsbUJBQUE7QUFKSjtBQU9FO0VBQ0UsaUJBQUE7QUFMSjtBQU9JO0VBQ0UsY0FBQTtBQUxOOztBQVVBO0VBQ0UsYUFBQTtBQVBGOztBQVVBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtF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QXZCSjtBQTBCRTtFQUNFLDJCQUFBO0VBQ0EsOENBQUE7RUFDQSwrREFBQTtBQXhCSjtBQTBCSTtFQUNFLFVBQUE7QUF4Qk47QUE0QkU7RUFDRSwyQkFBQTtBQTFCSjs7QUErQkE7RUFDRTtJQUNFLDZCQUFBO0VBNUJGO0VBK0JBO0lBQ0UsYUFBQTtJQUNBLG1CQUFBO0lBQ0EsbUJBQUE7RUE3QkY7RUFnQ0E7SUFDRSxlQUFBO0lBQ0EsbUJBQUE7SUFDQSxRQUFBO0VBOUJGO0VBZ0NFO0lBQ0UsVUFBQTtJQUNBLFlBQUE7RUE5Qko7RUFrQ0E7SUFDRSxlQUFBO0VBaENGO0VBbUNBO0lBQ0UsZUFBQTtFQWpDRjtFQW9DQTtJQUNFLGtCQUFBO0lBQ0EsZUFBQTtFQWxDRjtFQXFDQTtJQUNFLGVBQUE7RUFuQ0Y7RUFzQ0E7SUFDRSxhQUFBO0lBQ0EsZUFBQTtJQUNBLFFBQUE7RUFwQ0Y7RUFzQ0U7SUFDRSxlQUFBO0VBcENKO0VBd0NBO0lBQ0Usa0JBQUE7SUFDQSxlQUFBO0VBdENGO0FBQ0Y7QUF5Q0E7RUFDRTtJQUNFLGdCQUFBO0lBQ0EsaUJBQUE7SUFDQSxrQkFBQTtFQXZDRjtBQUNGO0FBMENBO0VBQ0U7SUFDRSxnQkFBQTtJQUNBLGNBQUE7SUFDQSw0QkFBQTtFQXhDRjtFQTJDQTtJQUNFLGFBQUE7SUFDQSxtQkFBQTtJQUNBLG1CQUFBO0VBekNGO0VBNENBO0lBQ0UsZUFBQTtFQTFDRjtFQTZDQTtJQUNFLGVBQUE7RUEzQ0Y7RUE4Q0E7SUFDRSxhQUFBO0lBQ0EsZUFBQTtJQUNBLFNBQUE7RUE1Q0Y7QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIi56YWthdC1maXRyYWgtY29udGVudCB7XHJcbiAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZjBmN2Y0IDAlLCAjZThmNWU5IDEwMCUpO1xyXG4gIC0tcGFkZGluZzogMDtcclxufVxyXG5cclxuLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICBwYWRkaW5nOiAyMHB4IDE1cHggMzBweCAxNXB4O1xyXG59XHJcblxyXG4vLyBDYXJkIFNlY3Rpb25cclxuLmNhcmQtc2VjdGlvbiB7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjk1KTtcclxuICBib3JkZXItcmFkaXVzOiAxNnB4O1xyXG4gIGJvcmRlcjogbm9uZTtcclxuICBwYWRkaW5nOiAyNHB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgYm94LXNoYWRvdzogMCA0cHggMjBweCByZ2JhKDAsIDAsIDAsIDAuMDgpLCAwIDJweCA4cHggcmdiYSgwLCAwLCAwLCAwLjA0KTtcclxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTBweCk7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgYW5pbWF0aW9uOiBzbGlkZUluVXAgMC40cyBlYXNlLW91dDtcclxuICBib3JkZXItbGVmdDogNXB4IHNvbGlkICMwZjc5Mzg7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxuXHJcbiAgJjpob3ZlciB7XHJcbiAgICBib3gtc2hhZG93OiAwIDhweCAzMnB4IHJnYmEoMCwgMCwgMCwgMC4xMiksIDAgNHB4IDEycHggcmdiYSgwLCAwLCAwLCAwLjA2KTtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICB9XHJcblxyXG4gICY6OmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiAnJztcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRvcDogMDtcclxuICAgIGxlZnQ6IDA7XHJcbiAgICByaWdodDogMDtcclxuICAgIGhlaWdodDogM3B4O1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCAjMGY3OTM4LCAjMWE5YTRkLCAjMGY3OTM4KTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDE2cHggMTZweCAwIDA7XHJcbiAgfVxyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIHNsaWRlSW5VcCB7XHJcbiAgZnJvbSB7XHJcbiAgICBvcGFjaXR5OiAwO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDIwcHgpO1xyXG4gIH1cclxuICB0byB7XHJcbiAgICBvcGFjaXR5OiAxO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gIH1cclxufVxyXG5cclxuLnNlY3Rpb24tdGl0bGUge1xyXG4gIGZvbnQtc2l6ZTogMTZweDtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIGNvbG9yOiAjMGY3OTM4O1xyXG4gIG1hcmdpbjogMCAwIDE4cHggMDtcclxuICBkaXNwbGF5OiBibG9jaztcclxuICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xyXG4gIGxldHRlci1zcGFjaW5nOiAwLjVweDtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZ2FwOiAxMHB4O1xyXG5cclxuICAmOjpiZWZvcmUge1xyXG4gICAgY29udGVudDogJyc7XHJcbiAgICB3aWR0aDogNHB4O1xyXG4gICAgaGVpZ2h0OiAyMHB4O1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzBmNzkzOCwgIzFhOWE0ZCk7XHJcbiAgICBib3JkZXItcmFkaXVzOiAycHg7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBQYXltZW50IE9wdGlvbnNcclxuLnBheW1lbnQtb3B0aW9uIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgcGFkZGluZzogMTVweCAwO1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xyXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZjBmMGYwO1xyXG5cclxuICAmOmxhc3QtY2hpbGQge1xyXG4gICAgYm9yZGVyLWJvdHRvbTogbm9uZTtcclxuICB9XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgcGFkZGluZy1sZWZ0OiA4cHg7XHJcblxyXG4gICAgLnBheW1lbnQtbGFiZWwge1xyXG4gICAgICBjb2xvcjogIzBmNzkzODtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbi5yYWRpby1pbnB1dCB7XHJcbiAgZGlzcGxheTogbm9uZTtcclxufVxyXG5cclxuLnBheW1lbnQtbGFiZWwge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBnYXA6IDE0cHg7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIGZvbnQtc2l6ZTogMTVweDtcclxuICBjb2xvcjogIzMzMztcclxuICBtYXJnaW46IDA7XHJcbiAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xyXG59XHJcblxyXG4ucmFkaW8tY2lyY2xlIHtcclxuICB3aWR0aDogMjRweDtcclxuICBoZWlnaHQ6IDI0cHg7XHJcbiAgYm9yZGVyOiAyLjVweCBzb2xpZCAjZDBkMGQwO1xyXG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxuICBmbGV4LXNocmluazogMDtcclxuICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xyXG5cclxuICAmLmNoZWNrZWQge1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjMGY3OTM4O1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzBmNzkzOCwgIzFhOWE0ZCk7XHJcbiAgICBib3gtc2hhZG93OiAwIDNweCAxMHB4IHJnYmEoMTUsIDEyMSwgNTYsIDAuMik7XHJcblxyXG4gICAgJjo6YWZ0ZXIge1xyXG4gICAgICBjb250ZW50OiAnJztcclxuICAgICAgd2lkdGg6IDdweDtcclxuICAgICAgaGVpZ2h0OiAxMXB4O1xyXG4gICAgICBib3JkZXI6IHNvbGlkICNmZmZmZmY7XHJcbiAgICAgIGJvcmRlci13aWR0aDogMCAycHggMnB4IDA7XHJcbiAgICAgIHRyYW5zZm9ybTogcm90YXRlKDQ1ZGVnKTtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbi8vIElucHV0IEdyb3Vwc1xyXG4uaW5wdXQtZ3JvdXAge1xyXG4gIG1hcmdpbi1ib3R0b206IDE4cHg7XHJcblxyXG4gICY6bGFzdC1jaGlsZCB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAwO1xyXG4gIH1cclxufVxyXG5cclxuLmlucHV0LWxhYmVsIHtcclxuICBkaXNwbGF5OiBibG9jaztcclxuICBmb250LXNpemU6IDEzcHg7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBjb2xvcjogIzU1NTtcclxuICBtYXJnaW4tYm90dG9tOiAxMHB4O1xyXG4gIHBhZGRpbmc6IDAgNXB4O1xyXG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xyXG59XHJcblxyXG4uZm9ybS1pbnB1dCB7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbiAgcGFkZGluZzogMTRweCAxNnB4O1xyXG4gIGJvcmRlcjogMnB4IHNvbGlkICNlMGUwZTA7XHJcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcclxuICBmb250LXNpemU6IDE1cHg7XHJcbiAgY29sb3I6ICMzMzM7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2ZhZmFmYSAwJSwgI2Y1ZjVmNSAxMDAlKTtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xyXG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XHJcbiAgZm9udC13ZWlnaHQ6IDUwMDtcclxuXHJcbiAgJjpmb2N1cyB7XHJcbiAgICBvdXRsaW5lOiBub25lO1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjMGY3OTM4O1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2ZmZmZmZiAwJSwgI2ZhZmFmYSAxMDAlKTtcclxuICAgIGJveC1zaGFkb3c6IDAgNHB4IDE2cHggcmdiYSgxNSwgMTIxLCA1NiwgMC4xNSk7XHJcbiAgfVxyXG5cclxuICAmOjpwbGFjZWhvbGRlciB7XHJcbiAgICBjb2xvcjogI2FhYTtcclxuICB9XHJcbn1cclxuXHJcbi5jYXJpLWhhcmdhLWJ0biB7XHJcbiAgZGlzcGxheTogYmxvY2s7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbiAgbWFyZ2luLXRvcDogMTJweDtcclxuICBwYWRkaW5nOiAxMnB4IDE2cHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzIxOTZmMyAwJSwgIzE5NzZkMiAxMDAlKTtcclxuICBib3JkZXI6IG5vbmU7XHJcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICBjb2xvcjogd2hpdGU7XHJcbiAgZm9udC1zaXplOiAxNHB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XHJcbiAgYm94LXNoYWRvdzogMCA0cHggMTVweCByZ2JhKDMzLCAxNTAsIDI0MywgMC4yNSk7XHJcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcclxuICBsZXR0ZXItc3BhY2luZzogMC41cHg7XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xyXG4gICAgYm94LXNoYWRvdzogMCA2cHggMjBweCByZ2JhKDMzLCAxNTAsIDI0MywgMC4zNSk7XHJcbiAgfVxyXG5cclxuICAmOmFjdGl2ZSB7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XHJcbiAgfVxyXG5cclxuICAmOmRpc2FibGVkIHtcclxuICAgIG9wYWNpdHk6IDAuNjtcclxuICAgIGN1cnNvcjogbm90LWFsbG93ZWQ7XHJcbiAgfVxyXG59XHJcblxyXG4uaW5mby10ZXh0IHtcclxuICBtYXJnaW4tdG9wOiAxMnB4O1xyXG4gIHBhZGRpbmc6IDEycHggMTZweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZThmNWU5IDAlLCAjYzhlNmM5IDEwMCUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgYm9yZGVyLWxlZnQ6IDRweCBzb2xpZCAjMGY3OTM4O1xyXG4gIGFuaW1hdGlvbjogc2xpZGVJbkxlZnQgMC4zcyBlYXNlLW91dDtcclxuXHJcbiAgc21hbGwge1xyXG4gICAgY29sb3I6ICMyZTdkMzI7XHJcbiAgICBmb250LXNpemU6IDEzcHg7XHJcbiAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBnYXA6IDZweDtcclxuXHJcbiAgICAmOjpiZWZvcmUge1xyXG4gICAgICBjb250ZW50OiAnw6LCnMKTJztcclxuICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIHNsaWRlSW5MZWZ0IHtcclxuICBmcm9tIHtcclxuICAgIG9wYWNpdHk6IDA7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTEwcHgpO1xyXG4gIH1cclxuICB0byB7XHJcbiAgICBvcGFjaXR5OiAxO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDApO1xyXG4gIH1cclxufVxyXG5cclxuLy8gWmFrYXQgQW1vdW50XHJcbi56YWthdC1hbW91bnQge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMTUsIDEyMSwgNTYsIDAuMSkgMCUsIHJnYmEoMjYsIDE1NCwgNzcsIDAuMDgpIDEwMCUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDE0cHg7XHJcbiAgcGFkZGluZzogMjhweDtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgbWluLWhlaWdodDogMTAwcHg7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gIGJvcmRlcjogMnB4IHNvbGlkIHJnYmEoMTUsIDEyMSwgNTYsIDAuMTUpO1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG5cclxuICAmOjpiZWZvcmUge1xyXG4gICAgY29udGVudDogJyc7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6IC01MCU7XHJcbiAgICByaWdodDogLTUwJTtcclxuICAgIHdpZHRoOiAyMDAlO1xyXG4gICAgaGVpZ2h0OiAyMDAlO1xyXG4gICAgYmFja2dyb3VuZDogcmFkaWFsLWdyYWRpZW50KGNpcmNsZSwgcmdiYSgyNiwgMTU0LCA3NywgMC4wNSkgMXB4LCB0cmFuc3BhcmVudCAxcHgpO1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiA0MHB4IDQwcHg7XHJcbiAgfVxyXG59XHJcblxyXG4uYW1vdW50LXRleHQge1xyXG4gIGZvbnQtc2l6ZTogMzZweDtcclxuICBmb250LXdlaWdodDogODAwO1xyXG4gIGNvbG9yOiAjMGY3OTM4O1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICB6LWluZGV4OiAxO1xyXG4gIHRleHQtc2hhZG93OiAwIDJweCA0cHggcmdiYSgwLCAwLCAwLCAwLjA1KTtcclxufVxyXG5cclxuLy8gQnV0dG9uIFNlY3Rpb25cclxuLmJ1dHRvbi1zZWN0aW9uIHtcclxuICBtYXJnaW46IDI0cHggMCAwIDA7XHJcbn1cclxuXHJcbi5oaXR1bmctYnV0dG9uIHtcclxuICB3aWR0aDogMTAwJTtcclxuICBwYWRkaW5nOiAxNnB4O1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwZjc5MzggMCUsICMxYTlhNGQgMTAwJSk7XHJcbiAgYm9yZGVyOiBub25lO1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgY29sb3I6ICNmZmZmZmY7XHJcbiAgZm9udC1zaXplOiAxNnB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGN1YmljLWJlemllcigwLjM0LCAxLjU2LCAwLjY0LCAxKTtcclxuICBib3gtc2hhZG93OiAwIDZweCAyMHB4IHJnYmEoMTUsIDEyMSwgNTYsIDAuMyk7XHJcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcclxuICBsZXR0ZXItc3BhY2luZzogMC43cHg7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gIGdhcDogMTBweDtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuXHJcbiAgJjo6YmVmb3JlIHtcclxuICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgdG9wOiAwO1xyXG4gICAgbGVmdDogLTEwMCU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogMTAwJTtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdHJhbnNwYXJlbnQsIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4yKSwgdHJhbnNwYXJlbnQpO1xyXG4gICAgdHJhbnNpdGlvbjogbGVmdCAwLjVzIGVhc2U7XHJcbiAgfVxyXG5cclxuICBpb24taWNvbiB7XHJcbiAgICBmb250LXNpemU6IDIycHg7XHJcbiAgfVxyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtM3B4KTtcclxuICAgIGJveC1zaGFkb3c6IDAgMTBweCAzMHB4IHJnYmEoMTUsIDEyMSwgNTYsIDAuNCk7XHJcbiAgICAtLWJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxYTlhNGQgMCUsICMwZjc5MzggMTAwJSk7XHJcblxyXG4gICAgJjo6YmVmb3JlIHtcclxuICAgICAgbGVmdDogMTAwJTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gICY6YWN0aXZlIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMXB4KTtcclxuICB9XHJcbn1cclxuXHJcbi8vIFJlc3BvbnNpdmVcclxuQG1lZGlhIChtYXgtd2lkdGg6IDU3NnB4KSB7XHJcbiAgLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICAgIHBhZGRpbmc6IDE1cHggMTJweCAxMDBweCAxMnB4O1xyXG4gIH1cclxuXHJcbiAgLmNhcmQtc2VjdGlvbiB7XHJcbiAgICBwYWRkaW5nOiAxOHB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTVweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDE0cHg7XHJcbiAgfVxyXG5cclxuICAuc2VjdGlvbi10aXRsZSB7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxNHB4O1xyXG4gICAgZ2FwOiA4cHg7XHJcblxyXG4gICAgJjo6YmVmb3JlIHtcclxuICAgICAgd2lkdGg6IDNweDtcclxuICAgICAgaGVpZ2h0OiAxNnB4O1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLnBheW1lbnQtbGFiZWwge1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gIH1cclxuXHJcbiAgLmlucHV0LWxhYmVsIHtcclxuICAgIGZvbnQtc2l6ZTogMTJweDtcclxuICB9XHJcblxyXG4gIC5mb3JtLWlucHV0IHtcclxuICAgIHBhZGRpbmc6IDEycHggMTRweDtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICB9XHJcblxyXG4gIC5hbW91bnQtdGV4dCB7XHJcbiAgICBmb250LXNpemU6IDMycHg7XHJcbiAgfVxyXG5cclxuICAuaGl0dW5nLWJ1dHRvbiB7XHJcbiAgICBwYWRkaW5nOiAxNHB4O1xyXG4gICAgZm9udC1zaXplOiAxNXB4O1xyXG4gICAgZ2FwOiA4cHg7XHJcblxyXG4gICAgaW9uLWljb24ge1xyXG4gICAgICBmb250LXNpemU6IDIwcHg7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuY2FyaS1oYXJnYS1idG4ge1xyXG4gICAgcGFkZGluZzogMTFweCAxNHB4O1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gIH1cclxufVxyXG5cclxuQG1lZGlhIChtaW4td2lkdGg6IDU3N3B4KSBhbmQgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAuY2FyZC1zZWN0aW9uIHtcclxuICAgIG1heC13aWR0aDogNTAwcHg7XHJcbiAgICBtYXJnaW4tbGVmdDogYXV0bztcclxuICAgIG1hcmdpbi1yaWdodDogYXV0bztcclxuICB9XHJcbn1cclxuXHJcbkBtZWRpYSAobWluLXdpZHRoOiA3NjlweCkge1xyXG4gIC5jb250ZW50LWNvbnRhaW5lciB7XHJcbiAgICBtYXgtd2lkdGg6IDYwMHB4O1xyXG4gICAgbWFyZ2luOiAwIGF1dG87XHJcbiAgICBwYWRkaW5nOiAzMHB4IDIwcHggMzBweCAyMHB4O1xyXG4gIH1cclxuXHJcbiAgLmNhcmQtc2VjdGlvbiB7XHJcbiAgICBwYWRkaW5nOiAyOHB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjRweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDE4cHg7XHJcbiAgfVxyXG5cclxuICAuc2VjdGlvbi10aXRsZSB7XHJcbiAgICBmb250LXNpemU6IDE3cHg7XHJcbiAgfVxyXG5cclxuICAuYW1vdW50LXRleHQge1xyXG4gICAgZm9udC1zaXplOiA0MHB4O1xyXG4gIH1cclxuXHJcbiAgLmhpdHVuZy1idXR0b24ge1xyXG4gICAgcGFkZGluZzogMThweDtcclxuICAgIGZvbnQtc2l6ZTogMTdweDtcclxuICAgIGdhcDogMTJweDtcclxuICB9XHJcbn1cclxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  }));
}
_staticBlock();

/***/ },

/***/ 823
/*!*************************************************!*\
  !*** ./src/app/services/beras-price.service.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BerasPriceService: () => (/* binding */ BerasPriceService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ 3855);
var _staticBlock;




class BerasPriceService {
  constructor(http) {
    this.http = http;
    // BPS WebAPI endpoint untuk harga beras
    // var/295 = Rata-rata Harga Beras di Tingkat Perdagangan Besar
    // th/126 = Tahun 126 (API parameter)
    this.BPS_API_URL = 'https://webapi.bps.go.id/v1/api/list/model/data/lang/ind/domain/0000/var/295/th/126/key/WebAPI_KEY';
    // Cache untuk mengurangi jumlah request
    this.priceCache = null;
    this.lastFetchTime = 0;
    this.CACHE_DURATION = 3600000; // 1 jam dalam milliseconds
    // Fallback/default price
    this.DEFAULT_PRICE = 14282;
  }
  /**
   * Mengambil harga beras terbaru dari API BPS
   * @returns Observable berisi data harga beras
   */
  getBerasPrice() {
    // Gunakan cache jika masih valid
    const now = Date.now();
    if (this.priceCache && now - this.lastFetchTime < this.CACHE_DURATION) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.priceCache);
    }
    // Fetch data dari BPS WebAPI
    return this.http.get(this.BPS_API_URL).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)(response => this.parseBerasPriceResponse(response)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_1__.catchError)(error => {
      console.error('Error fetching BPS beras prices:', error);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(this.getDefaultPrices());
    }));
  }
  /**
   * Parse response dari BPS WebAPI
   * @param response Response dari BPS API
   * @returns Object berisi data harga beras
   */
  parseBerasPriceResponse(response) {
    try {
      let berasPrices = [];
      let average = this.DEFAULT_PRICE;
      // BPS WebAPI response format
      if (response.data && Array.isArray(response.data)) {
        // Extract dan parse data dari response
        berasPrices = response.data.map(item => {
          // Handle berbagai format data dari BPS
          const hargaStr = item.val || item.nilai || item.harga || '0';
          const harga = this.parsePrice(hargaStr);
          return {
            tahun: item.tahun || new Date().getFullYear(),
            bulan: item.bulan || item.nama_bulan || '-',
            harga: harga,
            wilayah: item.wilayah || item.nama_wilayah || 'Indonesia'
          };
        }).filter(item => item.harga > 0);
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
      const result = {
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
  parseAlternateFormat(data) {
    const prices = [];
    try {
      data.forEach(item => {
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
  parsePrice(priceString) {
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
  getDefaultData() {
    return {
      tahun: new Date().getFullYear(),
      bulan: new Date().toLocaleString('id-ID', {
        month: 'long'
      }),
      harga: this.DEFAULT_PRICE,
      wilayah: 'Rata-rata Indonesia'
    };
  }
  /**
   * Harga default jika gagal fetch dari API
   * @returns Default prices response
   */
  getDefaultPrices() {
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
  getAverageBerasPrice() {
    return this.getBerasPrice().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)(response => response.average));
  }
  /**
   * Clear cache (untuk force refresh)
   */
  clearCache() {
    this.priceCache = null;
    this.lastFetchTime = 0;
  }
  static #_ = _staticBlock = () => (this.ɵfac = function BerasPriceService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BerasPriceService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpClient));
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: BerasPriceService,
    factory: BerasPriceService.ɵfac,
    providedIn: 'root'
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_zakat-fitrah_zakat-fitrah_module_ts.js.map