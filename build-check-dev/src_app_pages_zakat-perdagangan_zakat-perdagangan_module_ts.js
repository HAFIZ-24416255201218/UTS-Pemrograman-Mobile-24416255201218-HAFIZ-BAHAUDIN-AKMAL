"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_zakat-perdagangan_zakat-perdagangan_module_ts"],{

/***/ 6803
/*!*****************************************************************************!*\
  !*** ./src/app/pages/zakat-perdagangan/zakat-perdagangan-routing.module.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatPerdaganganPageRoutingModule: () => (/* binding */ ZakatPerdaganganPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _zakat_perdagangan_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zakat-perdagangan.page */ 4885);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _zakat_perdagangan_page__WEBPACK_IMPORTED_MODULE_1__.ZakatPerdaganganPage
}];
class ZakatPerdaganganPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatPerdaganganPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatPerdaganganPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: ZakatPerdaganganPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](ZakatPerdaganganPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 34
/*!*********************************************************************!*\
  !*** ./src/app/pages/zakat-perdagangan/zakat-perdagangan.module.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatPerdaganganPageModule: () => (/* binding */ ZakatPerdaganganPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _zakat_perdagangan_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./zakat-perdagangan-routing.module */ 6803);
/* harmony import */ var _zakat_perdagangan_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./zakat-perdagangan.page */ 4885);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;






class ZakatPerdaganganPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatPerdaganganPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatPerdaganganPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: ZakatPerdaganganPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _zakat_perdagangan_routing_module__WEBPACK_IMPORTED_MODULE_3__.ZakatPerdaganganPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](ZakatPerdaganganPageModule, {
    declarations: [_zakat_perdagangan_page__WEBPACK_IMPORTED_MODULE_4__.ZakatPerdaganganPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _zakat_perdagangan_routing_module__WEBPACK_IMPORTED_MODULE_3__.ZakatPerdaganganPageRoutingModule]
  });
})();

/***/ },

/***/ 4885
/*!*******************************************************************!*\
  !*** ./src/app/pages/zakat-perdagangan/zakat-perdagangan.page.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatPerdaganganPage: () => (/* binding */ ZakatPerdaganganPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;





function ZakatPerdaganganPage_div_48_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 29)(1, "div", 30)(2, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "ion-icon", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Hasil Perhitungan");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 33)(7, "p", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Zakat Perdagangan Anda");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "p", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "Besaran zakat yang harus Anda keluarkan");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rp ", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind2"](11, 1, ctx_r0.hasilZakat, "1.0-0"));
  }
}
class ZakatPerdaganganPage {
  constructor(router) {
    this.router = router;
    this.modalPerdagangan = 0;
    this.hasilZakat = 0;
  }
  ngOnInit() {}
  hitungZakat() {
    this.hasilZakat = this.modalPerdagangan * 2.5 / 100;
  }
  goBack() {
    this.router.navigate(['/kalkulator']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatPerdaganganPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatPerdaganganPage)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: ZakatPerdaganganPage,
    selectors: [["app-zakat-perdagangan"]],
    standalone: false,
    decls: 49,
    vars: 4,
    consts: [[3, "translucent"], ["color", "success", 1, "premium-header-toolbar"], ["slot", "start"], ["defaultHref", "/kalkulator", "text", "", 1, "back-btn"], [1, "ion-text-center", "toolbar-title"], [1, "zakat-content", 3, "fullscreen"], [1, "content-container"], [1, "header-section"], [1, "header-icon-wrapper"], ["name", "storefront-outline", 1, "header-icon"], [1, "form-section"], [1, "form-group"], [1, "form-label"], ["name", "bag-handle-outline", 1, "input-icon"], [1, "input-wrapper"], [1, "currency-prefix"], ["type", "number", "placeholder", "0", "inputmode", "numeric", 1, "input-field", 3, "ngModelChange", "ngModel"], [1, "formula-box"], [1, "formula-header"], ["name", "calculator-outline"], [1, "formula-content"], [1, "formula-text"], [1, "formula-breakdown"], [1, "breakdown-item"], [1, "breakdown-label"], [1, "breakdown-value"], [1, "hitung-btn", 3, "click"], ["name", "calculator"], ["class", "result-section", 4, "ngIf"], [1, "result-section"], [1, "result-card"], [1, "result-header"], ["name", "checkmark-circle-outline", 1, "result-icon"], [1, "result-box-main"], [1, "result-label"], [1, "result-value"], [1, "result-info"]],
    template: function ZakatPerdaganganPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Zakat Perdagangan");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "ion-content", 5)(7, "div", 6)(8, "div", 7)(9, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](10, "ion-icon", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "Hitung Zakat Perdagangan");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "Modal usaha perdagangan");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 10)(16, "div", 11)(17, "label", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](18, "ion-icon", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "Modal Perdagangan (Rp)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "div", 14)(22, "span", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, "Rp");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "ion-input", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function ZakatPerdaganganPage_Template_ion_input_ngModelChange_24_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.modalPerdagangan, $event) || (ctx.modalPerdagangan = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "div", 17)(26, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](27, "ion-icon", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "Rumus Perhitungan");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "div", 20)(31, "p", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, "Modal Perdagangan \u00D7 2.5%");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "div", 22)(34, "div", 23)(35, "span", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, "Nisab Zakat Perdagangan");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "span", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38, "2.5%");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](39, "div", 23)(40, "span", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](41, "Persyaratan Nisab");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](42, "span", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](43, "\u2265 85g Emas");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "button", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ZakatPerdaganganPage_Template_button_click_44_listener() {
          return ctx.hitungZakat();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](45, "ion-icon", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](46, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](47, "HITUNG ZAKAT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](48, ZakatPerdaganganPage_div_48_Template, 14, 4, "div", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.modalPerdagangan);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](24);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.hasilZakat > 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.NumericValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonBackButton, _angular_common__WEBPACK_IMPORTED_MODULE_2__.DecimalPipe],
    styles: [".zakat-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #f5f9f5 0%, #e8f5e9 100%);\n  --padding: 0;\n  --ion-font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;\n}\n\n.premium-header-toolbar[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #1f7a1f 0%, #157a15 100%);\n  box-shadow: 0 6px 16px rgba(31, 122, 31, 0.25);\n  --padding-start: 0;\n  --padding-end: 0;\n}\n\n.toolbar-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  letter-spacing: 0.5px;\n}\n\n.back-btn[_ngcontent-%COMP%] {\n  --color: white;\n  --icon-font-size: 24px;\n  padding: 0 12px;\n}\n\n.content-container[_ngcontent-%COMP%] {\n  padding: 24px 16px 40px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 32px;\n  animation: _ngcontent-%COMP%_slideInDown 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n\n.header-icon-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 80px;\n  height: 80px;\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  border-radius: 20px;\n  margin: 0 auto 16px;\n  box-shadow: 0 8px 24px rgba(31, 122, 31, 0.25);\n  animation: _ngcontent-%COMP%_scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both;\n}\n.header-icon-wrapper[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  font-size: 42px;\n  color: white;\n}\n\n.header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  color: #1f7a1f;\n  margin: 0 0 8px 0;\n  letter-spacing: -0.5px;\n}\n\n.header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #666;\n  margin: 0;\n  opacity: 0.85;\n  line-height: 1.5;\n}\n\n.form-section[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 20px;\n  padding: 28px;\n  box-shadow: 0 8px 32px rgba(31, 122, 31, 0.08);\n  margin-bottom: 24px;\n  animation: _ngcontent-%COMP%_slideInUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both;\n  border: 1px solid rgba(31, 122, 31, 0.05);\n}\n\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.form-group[_ngcontent-%COMP%]:last-of-type {\n  margin-bottom: 28px;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 14px;\n  font-weight: 600;\n  color: #222;\n  margin-bottom: 10px;\n  cursor: pointer;\n  transition: color 0.3s ease;\n}\n.form-label[_ngcontent-%COMP%]   .input-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #1f7a1f;\n  transition: color 0.3s ease;\n}\n.form-label[_ngcontent-%COMP%]:hover   .input-icon[_ngcontent-%COMP%] {\n  color: #2d9c2d;\n}\n\n.input-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  background: #f8faf8;\n  border: 2px solid #e8ede8;\n  border-radius: 12px;\n  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);\n  overflow: hidden;\n}\n.input-wrapper[_ngcontent-%COMP%]   .currency-prefix[_ngcontent-%COMP%] {\n  padding: 0 14px;\n  font-weight: 600;\n  color: #1f7a1f;\n  font-size: 14px;\n  background: rgba(31, 122, 31, 0.03);\n  border-right: 2px solid #e8ede8;\n  -webkit-user-select: none;\n          user-select: none;\n}\n.input-wrapper[_ngcontent-%COMP%]:focus-within {\n  border-color: #1f7a1f;\n  background: #fff;\n  box-shadow: 0 0 0 3px rgba(31, 122, 31, 0.08);\n}\n.input-wrapper[_ngcontent-%COMP%]:hover {\n  border-color: #d0d5d0;\n}\n\n.input-field[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 14px 14px;\n  border: none !important;\n  background: transparent !important;\n  --color: #333 !important;\n  --placeholder-color: #aaa !important;\n  font-size: 16px;\n  font-weight: 500;\n}\n.input-field[_ngcontent-%COMP%]::placeholder {\n  opacity: 0.6;\n}\n\n.formula-box[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(31, 122, 31, 0.06) 0%, rgba(45, 156, 45, 0.06) 100%);\n  border: 2px solid rgba(31, 122, 31, 0.15);\n  border-radius: 12px;\n  padding: 18px 16px;\n  margin-bottom: 24px;\n  transition: all 0.3s ease;\n}\n.formula-box[_ngcontent-%COMP%]:hover {\n  border-color: rgba(31, 122, 31, 0.25);\n  box-shadow: 0 4px 12px rgba(31, 122, 31, 0.12);\n}\n\n.formula-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #1f7a1f;\n  margin-bottom: 12px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.formula-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n\n.formula-content[_ngcontent-%COMP%]   .formula-text[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: #333;\n  margin: 0 0 12px 0;\n  font-family: \"Monaco\", \"Courier New\", monospace;\n  letter-spacing: 0.3px;\n}\n.formula-content[_ngcontent-%COMP%]   .formula-breakdown[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.formula-content[_ngcontent-%COMP%]   .breakdown-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.formula-content[_ngcontent-%COMP%]   .breakdown-item[_ngcontent-%COMP%]   .breakdown-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #888;\n  opacity: 0.8;\n}\n.formula-content[_ngcontent-%COMP%]   .breakdown-item[_ngcontent-%COMP%]   .breakdown-value[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: #1f7a1f;\n}\n\n.hitung-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 16px 24px;\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  color: white;\n  border: none;\n  border-radius: 12px;\n  font-size: 15px;\n  font-weight: 700;\n  letter-spacing: 0.8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);\n  box-shadow: 0 6px 20px rgba(31, 122, 31, 0.25);\n  position: relative;\n  overflow: hidden;\n}\n.hitung-btn[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.hitung-btn[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 0;\n  height: 0;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.3);\n  transform: translate(-50%, -50%);\n  transition: width 0.6s, height 0.6s;\n}\n.hitung-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 12px 32px rgba(31, 122, 31, 0.35);\n  background: linear-gradient(135deg, #2d9c2d 0%, #1f7a1f 100%);\n}\n.hitung-btn[_ngcontent-%COMP%]:hover::before {\n  width: 300px;\n  height: 300px;\n}\n.hitung-btn[_ngcontent-%COMP%]:active {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(31, 122, 31, 0.2);\n}\n\n.result-section[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideInUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n\n.result-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 20px;\n  overflow: hidden;\n  box-shadow: 0 12px 40px rgba(31, 122, 31, 0.15);\n  border: 1px solid rgba(31, 122, 31, 0.08);\n  animation: _ngcontent-%COMP%_scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n\n.result-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: linear-gradient(135deg, rgba(31, 122, 31, 0.08) 0%, rgba(45, 156, 45, 0.08) 100%);\n  padding: 20px 24px;\n  border-bottom: 2px solid rgba(31, 122, 31, 0.1);\n}\n.result-header[_ngcontent-%COMP%]   .result-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: #1f7a1f;\n}\n.result-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: #1f7a1f;\n  letter-spacing: 0.3px;\n}\n\n.result-box-main[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  padding: 32px 24px;\n  text-align: center;\n  color: white;\n  position: relative;\n  overflow: hidden;\n}\n.result-box-main[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50%;\n  right: -50%;\n  width: 200px;\n  height: 200px;\n  background: rgba(255, 255, 255, 0.05);\n  border-radius: 50%;\n}\n.result-box-main[_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  bottom: -30%;\n  left: -30%;\n  width: 150px;\n  height: 150px;\n  background: rgba(255, 255, 255, 0.05);\n  border-radius: 50%;\n}\n\n.result-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.9;\n  margin: 0 0 12px 0;\n  font-weight: 500;\n  letter-spacing: 0.3px;\n  position: relative;\n  z-index: 1;\n}\n\n.result-value[_ngcontent-%COMP%] {\n  font-size: 36px;\n  font-weight: 800;\n  margin: 0 0 8px 0;\n  letter-spacing: -1px;\n  position: relative;\n  z-index: 1;\n}\n\n.result-info[_ngcontent-%COMP%] {\n  font-size: 13px;\n  opacity: 0.85;\n  margin: 0;\n  line-height: 1.5;\n  position: relative;\n  z-index: 1;\n}\n\n@keyframes _ngcontent-%COMP%_slideInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_slideInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_scaleIn {\n  from {\n    opacity: 0;\n    transform: scale(0.9);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@media (max-height: 700px) {\n  .header-section[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n  }\n  .form-section[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n}\n@media (max-width: 480px) {\n  .content-container[_ngcontent-%COMP%] {\n    padding: 16px 12px 30px;\n  }\n  .form-section[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n  .header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .result-value[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvemFrYXQtcGVyZGFnYW5nYW4vemFrYXQtcGVyZGFnYW5nYW4ucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsK0RBQUE7RUFDQSxZQUFBO0VBQ0EsK0dBQUE7QUFDRjs7QUFFQTtFQUNFLCtEQUFBO0VBQ0EsOENBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0FBQ0Y7O0FBRUE7RUFDRSxnQkFBQTtFQUNBLHFCQUFBO0FBQ0Y7O0FBRUE7RUFDRSxjQUFBO0VBQ0Esc0JBQUE7RUFDQSxlQUFBO0FBQ0Y7O0FBRUE7RUFDRSx1QkFBQTtFQUNBLGdCQUFBO0VBQ0EsY0FBQTtBQUNGOztBQUdBO0VBQ0Usa0JBQUE7RUFDQSxtQkFBQTtFQUNBLDZEQUFBO0FBQUY7O0FBR0E7RUFDRSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSxtQkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsNkRBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBO0VBQ0EsOENBQUE7RUFDQSxtRUFBQTtBQUFGO0FBRUU7RUFDRSxlQUFBO0VBQ0EsWUFBQTtBQUFKOztBQUlBO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLGlCQUFBO0VBQ0Esc0JBQUE7QUFERjs7QUFJQTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsU0FBQTtFQUNBLGFBQUE7RUFDQSxnQkFBQTtBQURGOztBQUtBO0VBQ0UsaUJBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSw4Q0FBQTtFQUNBLG1CQUFBO0VBQ0EscUVBQUE7RUFDQSx5Q0FBQTtBQUZGOztBQUtBO0VBQ0UsbUJBQUE7QUFGRjtBQUlFO0VBQ0UsbUJBQUE7QUFGSjs7QUFNQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxXQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0VBQ0EsMkJBQUE7QUFIRjtBQUtFO0VBQ0Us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O0FBM0JKO0FBOEJFO0VBQ0UsV0FBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLFVBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLHFDQUFBO0VBQ0Esa0JBQUE7QUE1Qko7O0FBZ0NBO0VBQ0UsZUFBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUE3QkY7O0FBZ0NBO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsaUJBQUE7RUFDQSxvQkFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQTdCRjs7QUFnQ0E7RUFDRSxlQUFBO0VBQ0EsYUFBQTtFQUNBLFNBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQTdCRjs7QUFpQ0E7RUFDRTtJQUNFLFVBQUE7SUFDQSw0QkFBQTtFQTlCRjtFQWdDQTtJQUNFLFVBQUE7SUFDQSx3QkFBQTtFQTlCRjtBQUNGO0FBaUNBO0VBQ0U7SUFDRSxVQUFBO0lBQ0EsMkJBQUE7RUEvQkY7RUFpQ0E7SUFDRSxVQUFBO0lBQ0Esd0JBQUE7RUEvQkY7QUFDRjtBQWtDQTtFQUNFO0lBQ0UsVUFBQTtJQUNBLHFCQUFBO0VBaENGO0VBa0NBO0lBQ0UsVUFBQTtJQUNBLG1CQUFBO0VBaENGO0FBQ0Y7QUFvQ0E7RUFDRTtJQUNFLG1CQUFBO0VBbENGO0VBcUNBO0lBQ0UsYUFBQTtFQW5DRjtBQUNGO0FBc0NBO0VBQ0U7SUFDRSx1QkFBQTtFQXBDRjtFQXVDQTtJQUNFLGFBQUE7RUFyQ0Y7RUF3Q0E7SUFDRSxlQUFBO0VBdENGO0VBeUNBO0lBQ0UsZUFBQTtFQXZDRjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiLnpha2F0LWNvbnRlbnQge1xyXG4gIC0tYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2Y1ZjlmNSAwJSwgI2U4ZjVlOSAxMDAlKTtcclxuICAtLXBhZGRpbmc6IDA7XHJcbiAgLS1pb24tZm9udC1mYW1pbHk6IC1hcHBsZS1zeXN0ZW0sIEJsaW5rTWFjU3lzdGVtRm9udCwgJ1NlZ29lIFVJJywgUm9ib3RvLCBPeHlnZW4sIFVidW50dSwgQ2FudGFyZWxsLCBzYW5zLXNlcmlmO1xyXG59XHJcblxyXG4ucHJlbWl1bS1oZWFkZXItdG9vbGJhciB7XHJcbiAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmIDAlLCAjMTU3YTE1IDEwMCUpO1xyXG4gIGJveC1zaGFkb3c6IDAgNnB4IDE2cHggcmdiYSgzMSwgMTIyLCAzMSwgMC4yNSk7XHJcbiAgLS1wYWRkaW5nLXN0YXJ0OiAwO1xyXG4gIC0tcGFkZGluZy1lbmQ6IDA7XHJcbn1cclxuXHJcbi50b29sYmFyLXRpdGxlIHtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIGxldHRlci1zcGFjaW5nOiAwLjVweDtcclxufVxyXG5cclxuLmJhY2stYnRuIHtcclxuICAtLWNvbG9yOiB3aGl0ZTtcclxuICAtLWljb24tZm9udC1zaXplOiAyNHB4O1xyXG4gIHBhZGRpbmc6IDAgMTJweDtcclxufVxyXG5cclxuLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICBwYWRkaW5nOiAyNHB4IDE2cHggNDBweDtcclxuICBtYXgtd2lkdGg6IDYwMHB4O1xyXG4gIG1hcmdpbjogMCBhdXRvO1xyXG59XHJcblxyXG4vLyBIZWFkZXIgU2VjdGlvbiB3aXRoIEljb25cclxuLmhlYWRlci1zZWN0aW9uIHtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgbWFyZ2luLWJvdHRvbTogMzJweDtcclxuICBhbmltYXRpb246IHNsaWRlSW5Eb3duIDAuNnMgY3ViaWMtYmV6aWVyKDAuMzQsIDEuNTYsIDAuNjQsIDEpO1xyXG59XHJcblxyXG4uaGVhZGVyLWljb24td3JhcHBlciB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIHdpZHRoOiA4MHB4O1xyXG4gIGhlaWdodDogODBweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmIDAlLCAjMmQ5YzJkIDEwMCUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XHJcbiAgbWFyZ2luOiAwIGF1dG8gMTZweDtcclxuICBib3gtc2hhZG93OiAwIDhweCAyNHB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMjUpO1xyXG4gIGFuaW1hdGlvbjogc2NhbGVJbiAwLjVzIGN1YmljLWJlemllcigwLjM0LCAxLjU2LCAwLjY0LCAxKSAwLjFzIGJvdGg7XHJcblxyXG4gIC5oZWFkZXItaWNvbiB7XHJcbiAgICBmb250LXNpemU6IDQycHg7XHJcbiAgICBjb2xvcjogd2hpdGU7XHJcbiAgfVxyXG59XHJcblxyXG4uaGVhZGVyLXNlY3Rpb24gaDIge1xyXG4gIGZvbnQtc2l6ZTogMjhweDtcclxuICBmb250LXdlaWdodDogODAwO1xyXG4gIGNvbG9yOiAjMWY3YTFmO1xyXG4gIG1hcmdpbjogMCAwIDhweCAwO1xyXG4gIGxldHRlci1zcGFjaW5nOiAtMC41cHg7XHJcbn1cclxuXHJcbi5oZWFkZXItc2VjdGlvbiBwIHtcclxuICBmb250LXNpemU6IDE1cHg7XHJcbiAgY29sb3I6ICM2NjY7XHJcbiAgbWFyZ2luOiAwO1xyXG4gIG9wYWNpdHk6IDAuODU7XHJcbiAgbGluZS1oZWlnaHQ6IDEuNTtcclxufVxyXG5cclxuLy8gRm9ybSBTZWN0aW9uXHJcbi5mb3JtLXNlY3Rpb24ge1xyXG4gIGJhY2tncm91bmQ6IHdoaXRlO1xyXG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XHJcbiAgcGFkZGluZzogMjhweDtcclxuICBib3gtc2hhZG93OiAwIDhweCAzMnB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMDgpO1xyXG4gIG1hcmdpbi1ib3R0b206IDI0cHg7XHJcbiAgYW5pbWF0aW9uOiBzbGlkZUluVXAgMC42cyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSkgMC4xcyBib3RoO1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMzEsIDEyMiwgMzEsIDAuMDUpO1xyXG59XHJcblxyXG4uZm9ybS1ncm91cCB7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjRweDtcclxuXHJcbiAgJjpsYXN0LW9mLXR5cGUge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjhweDtcclxuICB9XHJcbn1cclxuXHJcbi5mb3JtLWxhYmVsIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZ2FwOiAxMHB4O1xyXG4gIGZvbnQtc2l6ZTogMTRweDtcclxuICBmb250LXdlaWdodDogNjAwO1xyXG4gIGNvbG9yOiAjMjIyO1xyXG4gIG1hcmdpbi1ib3R0b206IDEwcHg7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIHRyYW5zaXRpb246IGNvbG9yIDAuM3MgZWFzZTtcclxuXHJcbiAgLmlucHV0LWljb24ge1xyXG4gICAgZm9udC1zaXplOiAyMHB4O1xyXG4gICAgY29sb3I6ICMxZjdhMWY7XHJcbiAgICB0cmFuc2l0aW9uOiBjb2xvciAwLjNzIGVhc2U7XHJcbiAgfVxyXG5cclxuICAmOmhvdmVyIC5pbnB1dC1pY29uIHtcclxuICAgIGNvbG9yOiAjMmQ5YzJkO1xyXG4gIH1cclxufVxyXG5cclxuLmlucHV0LXdyYXBwZXIge1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgYmFja2dyb3VuZDogI2Y4ZmFmODtcclxuICBib3JkZXI6IDJweCBzb2xpZCAjZThlZGU4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgY3ViaWMtYmV6aWVyKDAuMjUsIDAuNDYsIDAuNDUsIDAuOTQpO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcblxyXG4gIC5jdXJyZW5jeS1wcmVmaXgge1xyXG4gICAgcGFkZGluZzogMCAxNHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgzMSwgMTIyLCAzMSwgMC4wMyk7XHJcbiAgICBib3JkZXItcmlnaHQ6IDJweCBzb2xpZCAjZThlZGU4O1xyXG4gICAgdXNlci1zZWxlY3Q6IG5vbmU7XHJcbiAgfVxyXG5cclxuICAmOmZvY3VzLXdpdGhpbiB7XHJcbiAgICBib3JkZXItY29sb3I6ICMxZjdhMWY7XHJcbiAgICBiYWNrZ3JvdW5kOiAjZmZmO1xyXG4gICAgYm94LXNoYWRvdzogMCAwIDAgM3B4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMDgpO1xyXG4gIH1cclxuXHJcbiAgJjpob3ZlciB7XHJcbiAgICBib3JkZXItY29sb3I6ICNkMGQ1ZDA7XHJcbiAgfVxyXG59XHJcblxyXG4uaW5wdXQtZmllbGQge1xyXG4gIGZsZXg6IDE7XHJcbiAgcGFkZGluZzogMTRweCAxNHB4O1xyXG4gIGJvcmRlcjogbm9uZSAhaW1wb3J0YW50O1xyXG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50ICFpbXBvcnRhbnQ7XHJcbiAgLS1jb2xvcjogIzMzMyAhaW1wb3J0YW50O1xyXG4gIC0tcGxhY2Vob2xkZXItY29sb3I6ICNhYWEgIWltcG9ydGFudDtcclxuICBmb250LXNpemU6IDE2cHg7XHJcbiAgZm9udC13ZWlnaHQ6IDUwMDtcclxuXHJcbiAgJjo6cGxhY2Vob2xkZXIge1xyXG4gICAgb3BhY2l0eTogMC42O1xyXG4gIH1cclxufVxyXG5cclxuLy8gRm9ybXVsYSBCb3hcclxuLmZvcm11bGEtYm94IHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDMxLCAxMjIsIDMxLCAwLjA2KSAwJSwgcmdiYSg0NSwgMTU2LCA0NSwgMC4wNikgMTAwJSk7XHJcbiAgYm9yZGVyOiAycHggc29saWQgcmdiYSgzMSwgMTIyLCAzMSwgMC4xNSk7XHJcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcclxuICBwYWRkaW5nOiAxOHB4IDE2cHg7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjRweDtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIGJvcmRlci1jb2xvcjogcmdiYSgzMSwgMTIyLCAzMSwgMC4yNSk7XHJcbiAgICBib3gtc2hhZG93OiAwIDRweCAxMnB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMTIpO1xyXG4gIH1cclxufVxyXG5cclxuLmZvcm11bGEtaGVhZGVyIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZ2FwOiA4cHg7XHJcbiAgZm9udC1zaXplOiAxM3B4O1xyXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgY29sb3I6ICMxZjdhMWY7XHJcbiAgbWFyZ2luLWJvdHRvbTogMTJweDtcclxuICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xyXG4gIGxldHRlci1zcGFjaW5nOiAwLjVweDtcclxuXHJcbiAgaW9uLWljb24ge1xyXG4gICAgZm9udC1zaXplOiAxOHB4O1xyXG4gIH1cclxufVxyXG5cclxuLmZvcm11bGEtY29udGVudCB7XHJcbiAgLmZvcm11bGEtdGV4dCB7XHJcbiAgICBmb250LXNpemU6IDE1cHg7XHJcbiAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgY29sb3I6ICMzMzM7XHJcbiAgICBtYXJnaW46IDAgMCAxMnB4IDA7XHJcbiAgICBmb250LWZhbWlseTogJ01vbmFjbycsICdDb3VyaWVyIE5ldycsIG1vbm9zcGFjZTtcclxuICAgIGxldHRlci1zcGFjaW5nOiAwLjNweDtcclxuICB9XHJcblxyXG4gIC5mb3JtdWxhLWJyZWFrZG93biB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGdhcDogMTZweDtcclxuICB9XHJcblxyXG4gIC5icmVha2Rvd24taXRlbSB7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgIGdhcDogMnB4O1xyXG5cclxuICAgIC5icmVha2Rvd24tbGFiZWwge1xyXG4gICAgICBmb250LXNpemU6IDEycHg7XHJcbiAgICAgIGNvbG9yOiAjODg4O1xyXG4gICAgICBvcGFjaXR5OiAwLjg7XHJcbiAgICB9XHJcblxyXG4gICAgLmJyZWFrZG93bi12YWx1ZSB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTZweDtcclxuICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgICAgY29sb3I6ICMxZjdhMWY7XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG4vLyBCdXR0b25cclxuLmhpdHVuZy1idG4ge1xyXG4gIHdpZHRoOiAxMDAlO1xyXG4gIHBhZGRpbmc6IDE2cHggMjRweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmIDAlLCAjMmQ5YzJkIDEwMCUpO1xyXG4gIGNvbG9yOiB3aGl0ZTtcclxuICBib3JkZXI6IG5vbmU7XHJcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcclxuICBmb250LXNpemU6IDE1cHg7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBsZXR0ZXItc3BhY2luZzogMC44cHg7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICBnYXA6IDEwcHg7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgY3ViaWMtYmV6aWVyKDAuMjUsIDAuNDYsIDAuNDUsIDAuOTQpO1xyXG4gIGJveC1zaGFkb3c6IDAgNnB4IDIwcHggcmdiYSgzMSwgMTIyLCAzMSwgMC4yNSk7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICB9XHJcblxyXG4gICY6OmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiAnJztcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRvcDogNTAlO1xyXG4gICAgbGVmdDogNTAlO1xyXG4gICAgd2lkdGg6IDA7XHJcbiAgICBoZWlnaHQ6IDA7XHJcbiAgICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMyk7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAtNTAlKTtcclxuICAgIHRyYW5zaXRpb246IHdpZHRoIDAuNnMsIGhlaWdodCAwLjZzO1xyXG4gIH1cclxuXHJcbiAgJjpob3ZlciB7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTRweCk7XHJcbiAgICBib3gtc2hhZG93OiAwIDEycHggMzJweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjM1KTtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMyZDljMmQgMCUsICMxZjdhMWYgMTAwJSk7XHJcblxyXG4gICAgJjo6YmVmb3JlIHtcclxuICAgICAgd2lkdGg6IDMwMHB4O1xyXG4gICAgICBoZWlnaHQ6IDMwMHB4O1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgJjphY3RpdmUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xyXG4gICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjIpO1xyXG4gIH1cclxufVxyXG5cclxuLy8gUmVzdWx0IFNlY3Rpb25cclxuLnJlc3VsdC1zZWN0aW9uIHtcclxuICBhbmltYXRpb246IHNsaWRlSW5VcCAwLjVzIGN1YmljLWJlemllcigwLjM0LCAxLjU2LCAwLjY0LCAxKTtcclxufVxyXG5cclxuLnJlc3VsdC1jYXJkIHtcclxuICBiYWNrZ3JvdW5kOiB3aGl0ZTtcclxuICBib3JkZXItcmFkaXVzOiAyMHB4O1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgYm94LXNoYWRvdzogMCAxMnB4IDQwcHggcmdiYSgzMSwgMTIyLCAzMSwgMC4xNSk7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgzMSwgMTIyLCAzMSwgMC4wOCk7XHJcbiAgYW5pbWF0aW9uOiBzY2FsZUluIDAuNHMgY3ViaWMtYmV6aWVyKDAuMzQsIDEuNTYsIDAuNjQsIDEpO1xyXG59XHJcblxyXG4ucmVzdWx0LWhlYWRlciB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogMTJweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDMxLCAxMjIsIDMxLCAwLjA4KSAwJSwgcmdiYSg0NSwgMTU2LCA0NSwgMC4wOCkgMTAwJSk7XHJcbiAgcGFkZGluZzogMjBweCAyNHB4O1xyXG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCByZ2JhKDMxLCAxMjIsIDMxLCAwLjEpO1xyXG5cclxuICAucmVzdWx0LWljb24ge1xyXG4gICAgZm9udC1zaXplOiAyOHB4O1xyXG4gICAgY29sb3I6ICMxZjdhMWY7XHJcbiAgfVxyXG5cclxuICBoMyB7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgY29sb3I6ICMxZjdhMWY7XHJcbiAgICBsZXR0ZXItc3BhY2luZzogMC4zcHg7XHJcbiAgfVxyXG59XHJcblxyXG4ucmVzdWx0LWJveC1tYWluIHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmIDAlLCAjMmQ5YzJkIDEwMCUpO1xyXG4gIHBhZGRpbmc6IDMycHggMjRweDtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgY29sb3I6IHdoaXRlO1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG5cclxuICAmOjpiZWZvcmUge1xyXG4gICAgY29udGVudDogJyc7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6IC01MCU7XHJcbiAgICByaWdodDogLTUwJTtcclxuICAgIHdpZHRoOiAyMDBweDtcclxuICAgIGhlaWdodDogMjAwcHg7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gIH1cclxuXHJcbiAgJjo6YWZ0ZXIge1xyXG4gICAgY29udGVudDogJyc7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICBib3R0b206IC0zMCU7XHJcbiAgICBsZWZ0OiAtMzAlO1xyXG4gICAgd2lkdGg6IDE1MHB4O1xyXG4gICAgaGVpZ2h0OiAxNTBweDtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSk7XHJcbiAgICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgfVxyXG59XHJcblxyXG4ucmVzdWx0LWxhYmVsIHtcclxuICBmb250LXNpemU6IDE0cHg7XHJcbiAgb3BhY2l0eTogMC45O1xyXG4gIG1hcmdpbjogMCAwIDEycHggMDtcclxuICBmb250LXdlaWdodDogNTAwO1xyXG4gIGxldHRlci1zcGFjaW5nOiAwLjNweDtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgei1pbmRleDogMTtcclxufVxyXG5cclxuLnJlc3VsdC12YWx1ZSB7XHJcbiAgZm9udC1zaXplOiAzNnB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgbWFyZ2luOiAwIDAgOHB4IDA7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IC0xcHg7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIHotaW5kZXg6IDE7XHJcbn1cclxuXHJcbi5yZXN1bHQtaW5mbyB7XHJcbiAgZm9udC1zaXplOiAxM3B4O1xyXG4gIG9wYWNpdHk6IDAuODU7XHJcbiAgbWFyZ2luOiAwO1xyXG4gIGxpbmUtaGVpZ2h0OiAxLjU7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIHotaW5kZXg6IDE7XHJcbn1cclxuXHJcbi8vIEFuaW1hdGlvbnNcclxuQGtleWZyYW1lcyBzbGlkZUluRG93biB7XHJcbiAgZnJvbSB7XHJcbiAgICBvcGFjaXR5OiAwO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0zMHB4KTtcclxuICB9XHJcbiAgdG8ge1xyXG4gICAgb3BhY2l0eTogMTtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICB9XHJcbn1cclxuXHJcbkBrZXlmcmFtZXMgc2xpZGVJblVwIHtcclxuICBmcm9tIHtcclxuICAgIG9wYWNpdHk6IDA7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMzBweCk7XHJcbiAgfVxyXG4gIHRvIHtcclxuICAgIG9wYWNpdHk6IDE7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XHJcbiAgfVxyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIHNjYWxlSW4ge1xyXG4gIGZyb20ge1xyXG4gICAgb3BhY2l0eTogMDtcclxuICAgIHRyYW5zZm9ybTogc2NhbGUoMC45KTtcclxuICB9XHJcbiAgdG8ge1xyXG4gICAgb3BhY2l0eTogMTtcclxuICAgIHRyYW5zZm9ybTogc2NhbGUoMSk7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBSZXNwb25zaXZlIERlc2lnblxyXG5AbWVkaWEgKG1heC1oZWlnaHQ6IDcwMHB4KSB7XHJcbiAgLmhlYWRlci1zZWN0aW9uIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgfVxyXG5cclxuICAuZm9ybS1zZWN0aW9uIHtcclxuICAgIHBhZGRpbmc6IDIwcHg7XHJcbiAgfVxyXG59XHJcblxyXG5AbWVkaWEgKG1heC13aWR0aDogNDgwcHgpIHtcclxuICAuY29udGVudC1jb250YWluZXIge1xyXG4gICAgcGFkZGluZzogMTZweCAxMnB4IDMwcHg7XHJcbiAgfVxyXG5cclxuICAuZm9ybS1zZWN0aW9uIHtcclxuICAgIHBhZGRpbmc6IDIwcHg7XHJcbiAgfVxyXG5cclxuICAuaGVhZGVyLXNlY3Rpb24gaDIge1xyXG4gICAgZm9udC1zaXplOiAyNHB4O1xyXG4gIH1cclxuXHJcbiAgLnJlc3VsdC12YWx1ZSB7XHJcbiAgICBmb250LXNpemU6IDI4cHg7XHJcbiAgfVxyXG59XHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_zakat-perdagangan_zakat-perdagangan_module_ts.js.map