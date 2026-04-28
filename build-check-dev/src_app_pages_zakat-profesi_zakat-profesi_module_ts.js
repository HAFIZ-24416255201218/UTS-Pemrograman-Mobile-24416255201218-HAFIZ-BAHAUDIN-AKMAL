"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_zakat-profesi_zakat-profesi_module_ts"],{

/***/ 1171
/*!*********************************************************************!*\
  !*** ./src/app/pages/zakat-profesi/zakat-profesi-routing.module.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatProfesiPageRoutingModule: () => (/* binding */ ZakatProfesiPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _zakat_profesi_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zakat-profesi.page */ 821);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _zakat_profesi_page__WEBPACK_IMPORTED_MODULE_1__.ZakatProfesiPage
}];
class ZakatProfesiPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatProfesiPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatProfesiPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: ZakatProfesiPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](ZakatProfesiPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 8066
/*!*************************************************************!*\
  !*** ./src/app/pages/zakat-profesi/zakat-profesi.module.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatProfesiPageModule: () => (/* binding */ ZakatProfesiPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _zakat_profesi_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./zakat-profesi-routing.module */ 1171);
/* harmony import */ var _zakat_profesi_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./zakat-profesi.page */ 821);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;






class ZakatProfesiPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatProfesiPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatProfesiPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: ZakatProfesiPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _zakat_profesi_routing_module__WEBPACK_IMPORTED_MODULE_3__.ZakatProfesiPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](ZakatProfesiPageModule, {
    declarations: [_zakat_profesi_page__WEBPACK_IMPORTED_MODULE_4__.ZakatProfesiPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _zakat_profesi_routing_module__WEBPACK_IMPORTED_MODULE_3__.ZakatProfesiPageRoutingModule]
  });
})();

/***/ },

/***/ 821
/*!***********************************************************!*\
  !*** ./src/app/pages/zakat-profesi/zakat-profesi.page.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatProfesiPage: () => (/* binding */ ZakatProfesiPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;





function ZakatProfesiPage_div_52_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 30)(1, "div", 31)(2, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "ion-icon", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Hasil Perhitungan");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 34)(7, "p", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Zakat Profesi Anda");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "p", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "Besaran zakat yang harus Anda keluarkan");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Rp ", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind2"](11, 1, ctx_r0.hasilZakat, "1.0-0"));
  }
}
class ZakatProfesiPage {
  constructor(router) {
    this.router = router;
    this.pendapatanPerbulan = 0;
    this.kebutuhanPokok = 0;
    this.hasilZakat = 0;
  }
  ngOnInit() {}
  hitungZakat() {
    const sisahPenghasilan = this.pendapatanPerbulan - this.kebutuhanPokok;
    if (sisahPenghasilan > 0) {
      this.hasilZakat = sisahPenghasilan * 2.5 / 100;
    } else {
      this.hasilZakat = 0;
    }
  }
  goBack() {
    this.router.navigate(['/kalkulator']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatProfesiPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatProfesiPage)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: ZakatProfesiPage,
    selectors: [["app-zakat-profesi"]],
    standalone: false,
    decls: 53,
    vars: 5,
    consts: [[3, "translucent"], ["color", "success", 1, "premium-header-toolbar"], ["slot", "start"], ["defaultHref", "/kalkulator", "text", "", 1, "back-btn"], [1, "ion-text-center", "toolbar-title"], [1, "zakat-content", 3, "fullscreen"], [1, "content-container"], [1, "header-section"], [1, "header-icon-wrapper"], ["name", "briefcase-outline", 1, "header-icon"], [1, "form-section"], [1, "form-group"], [1, "form-label"], ["name", "cash-outline", 1, "input-icon"], [1, "input-wrapper"], [1, "currency-prefix"], ["type", "number", "placeholder", "0", "inputmode", "numeric", 1, "input-field", 3, "ngModelChange", "ngModel"], ["name", "home-outline", 1, "input-icon"], [1, "formula-box"], [1, "formula-header"], ["name", "calculator-outline"], [1, "formula-content"], [1, "formula-text"], [1, "formula-breakdown"], [1, "breakdown-item"], [1, "breakdown-label"], [1, "breakdown-value"], [1, "hitung-btn", 3, "click"], ["name", "calculator"], ["class", "result-section", 4, "ngIf"], [1, "result-section"], [1, "result-card"], [1, "result-header"], ["name", "checkmark-circle-outline", 1, "result-icon"], [1, "result-box-main"], [1, "result-label"], [1, "result-value"], [1, "result-info"]],
    template: function ZakatProfesiPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Zakat Profesi");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "ion-content", 5)(7, "div", 6)(8, "div", 7)(9, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](10, "ion-icon", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "Hitung Zakat Profesi");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "Penghasilan dari pekerjaan profesional");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 10)(16, "div", 11)(17, "label", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](18, "ion-icon", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "Pendapatan Perbulan (Rp)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "div", 14)(22, "span", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, "Rp");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "ion-input", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function ZakatProfesiPage_Template_ion_input_ngModelChange_24_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.pendapatanPerbulan, $event) || (ctx.pendapatanPerbulan = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "div", 11)(26, "label", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](27, "ion-icon", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "Kebutuhan Pokok Perbulan (Rp)");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "div", 14)(31, "span", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32, "Rp");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "ion-input", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function ZakatProfesiPage_Template_ion_input_ngModelChange_33_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.kebutuhanPokok, $event) || (ctx.kebutuhanPokok = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "div", 18)(35, "div", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](36, "ion-icon", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38, "Rumus Perhitungan");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](39, "div", 21)(40, "p", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](41, "(Pendapatan - Kebutuhan Pokok) \u00D7 2.5%");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](42, "div", 23)(43, "div", 24)(44, "span", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](45, "Nisab Zakat Profesi");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](46, "span", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](47, "2.5%");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](48, "button", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ZakatProfesiPage_Template_button_click_48_listener() {
          return ctx.hitungZakat();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](49, "ion-icon", 28);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](50, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](51, "HITUNG ZAKAT");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](52, ZakatProfesiPage_div_52_Template, 14, 4, "div", 29);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.pendapatanPerbulan);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.kebutuhanPokok);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.hasilZakat > 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.NumericValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonBackButton, _angular_common__WEBPACK_IMPORTED_MODULE_2__.DecimalPipe],
    styles: [".zakat-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #f5f9f5 0%, #e8f5e9 100%);\n  --padding: 0;\n  --ion-font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;\n}\n\n.premium-header-toolbar[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #1f7a1f 0%, #157a15 100%);\n  box-shadow: 0 6px 16px rgba(31, 122, 31, 0.25);\n  --padding-start: 0;\n  --padding-end: 0;\n}\n\n.toolbar-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  letter-spacing: 0.5px;\n}\n\n.back-btn[_ngcontent-%COMP%] {\n  --color: white;\n  --icon-font-size: 24px;\n  padding: 0 12px;\n}\n\n.content-container[_ngcontent-%COMP%] {\n  padding: 24px 16px 40px;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 32px;\n  animation: _ngcontent-%COMP%_slideInDown 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n\n.header-icon-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 80px;\n  height: 80px;\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  border-radius: 20px;\n  margin: 0 auto 16px;\n  box-shadow: 0 8px 24px rgba(31, 122, 31, 0.25);\n  animation: _ngcontent-%COMP%_scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both;\n}\n.header-icon-wrapper[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  font-size: 42px;\n  color: white;\n}\n\n.header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 800;\n  color: #1f7a1f;\n  margin: 0 0 8px 0;\n  letter-spacing: -0.5px;\n}\n\n.header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #666;\n  margin: 0;\n  opacity: 0.85;\n  line-height: 1.5;\n}\n\n.form-section[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 20px;\n  padding: 28px;\n  box-shadow: 0 8px 32px rgba(31, 122, 31, 0.08);\n  margin-bottom: 24px;\n  animation: _ngcontent-%COMP%_slideInUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both;\n  border: 1px solid rgba(31, 122, 31, 0.05);\n}\n\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n}\n.form-group[_ngcontent-%COMP%]:last-of-type {\n  margin-bottom: 28px;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 14px;\n  font-weight: 600;\n  color: #222;\n  margin-bottom: 10px;\n  cursor: pointer;\n  transition: color 0.3s ease;\n}\n.form-label[_ngcontent-%COMP%]   .input-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #1f7a1f;\n  transition: color 0.3s ease;\n}\n.form-label[_ngcontent-%COMP%]:hover   .input-icon[_ngcontent-%COMP%] {\n  color: #2d9c2d;\n}\n\n.input-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  background: #f8faf8;\n  border: 2px solid #e8ede8;\n  border-radius: 12px;\n  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);\n  overflow: hidden;\n}\n.input-wrapper[_ngcontent-%COMP%]   .currency-prefix[_ngcontent-%COMP%] {\n  padding: 0 14px;\n  font-weight: 600;\n  color: #1f7a1f;\n  font-size: 14px;\n  background: rgba(31, 122, 31, 0.03);\n  border-right: 2px solid #e8ede8;\n  -webkit-user-select: none;\n          user-select: none;\n}\n.input-wrapper[_ngcontent-%COMP%]:focus-within {\n  border-color: #1f7a1f;\n  background: #fff;\n  box-shadow: 0 0 0 3px rgba(31, 122, 31, 0.08);\n}\n.input-wrapper[_ngcontent-%COMP%]:hover {\n  border-color: #d0d5d0;\n}\n\n.input-field[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 14px 14px;\n  border: none !important;\n  background: transparent !important;\n  --color: #333 !important;\n  --placeholder-color: #aaa !important;\n  font-size: 16px;\n  font-weight: 500;\n}\n.input-field[_ngcontent-%COMP%]::placeholder {\n  opacity: 0.6;\n}\n\n.formula-box[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(31, 122, 31, 0.06) 0%, rgba(45, 156, 45, 0.06) 100%);\n  border: 2px solid rgba(31, 122, 31, 0.15);\n  border-radius: 12px;\n  padding: 18px 16px;\n  margin-bottom: 24px;\n  transition: all 0.3s ease;\n}\n.formula-box[_ngcontent-%COMP%]:hover {\n  border-color: rgba(31, 122, 31, 0.25);\n  box-shadow: 0 4px 12px rgba(31, 122, 31, 0.12);\n}\n\n.formula-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #1f7a1f;\n  margin-bottom: 12px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.formula-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n\n.formula-content[_ngcontent-%COMP%]   .formula-text[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: #333;\n  margin: 0 0 12px 0;\n  font-family: \"Monaco\", \"Courier New\", monospace;\n  letter-spacing: 0.3px;\n}\n.formula-content[_ngcontent-%COMP%]   .formula-breakdown[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.formula-content[_ngcontent-%COMP%]   .breakdown-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.formula-content[_ngcontent-%COMP%]   .breakdown-item[_ngcontent-%COMP%]   .breakdown-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #888;\n  opacity: 0.8;\n}\n.formula-content[_ngcontent-%COMP%]   .breakdown-item[_ngcontent-%COMP%]   .breakdown-value[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: #1f7a1f;\n}\n\n.hitung-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 16px 24px;\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  color: white;\n  border: none;\n  border-radius: 12px;\n  font-size: 15px;\n  font-weight: 700;\n  letter-spacing: 0.8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);\n  box-shadow: 0 6px 20px rgba(31, 122, 31, 0.25);\n  position: relative;\n  overflow: hidden;\n}\n.hitung-btn[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.hitung-btn[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 0;\n  height: 0;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.3);\n  transform: translate(-50%, -50%);\n  transition: width 0.6s, height 0.6s;\n}\n.hitung-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 12px 32px rgba(31, 122, 31, 0.35);\n  background: linear-gradient(135deg, #2d9c2d 0%, #1f7a1f 100%);\n}\n.hitung-btn[_ngcontent-%COMP%]:hover::before {\n  width: 300px;\n  height: 300px;\n}\n.hitung-btn[_ngcontent-%COMP%]:active {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(31, 122, 31, 0.2);\n}\n\n.result-section[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideInUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n\n.result-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 20px;\n  overflow: hidden;\n  box-shadow: 0 12px 40px rgba(31, 122, 31, 0.15);\n  border: 1px solid rgba(31, 122, 31, 0.08);\n  animation: _ngcontent-%COMP%_scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n\n.result-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: linear-gradient(135deg, rgba(31, 122, 31, 0.08) 0%, rgba(45, 156, 45, 0.08) 100%);\n  padding: 20px 24px;\n  border-bottom: 2px solid rgba(31, 122, 31, 0.1);\n}\n.result-header[_ngcontent-%COMP%]   .result-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: #1f7a1f;\n}\n.result-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: #1f7a1f;\n  letter-spacing: 0.3px;\n}\n\n.result-box-main[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  padding: 32px 24px;\n  text-align: center;\n  color: white;\n  position: relative;\n  overflow: hidden;\n}\n.result-box-main[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50%;\n  right: -50%;\n  width: 200px;\n  height: 200px;\n  background: rgba(255, 255, 255, 0.05);\n  border-radius: 50%;\n}\n.result-box-main[_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  bottom: -30%;\n  left: -30%;\n  width: 150px;\n  height: 150px;\n  background: rgba(255, 255, 255, 0.05);\n  border-radius: 50%;\n}\n\n.result-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.9;\n  margin: 0 0 12px 0;\n  font-weight: 500;\n  letter-spacing: 0.3px;\n  position: relative;\n  z-index: 1;\n}\n\n.result-value[_ngcontent-%COMP%] {\n  font-size: 36px;\n  font-weight: 800;\n  margin: 0 0 8px 0;\n  letter-spacing: -1px;\n  position: relative;\n  z-index: 1;\n}\n\n.result-info[_ngcontent-%COMP%] {\n  font-size: 13px;\n  opacity: 0.85;\n  margin: 0;\n  line-height: 1.5;\n  position: relative;\n  z-index: 1;\n}\n\n@keyframes _ngcontent-%COMP%_slideInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_slideInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_scaleIn {\n  from {\n    opacity: 0;\n    transform: scale(0.9);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@media (max-height: 700px) {\n  .header-section[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n  }\n  .form-section[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n}\n@media (max-width: 480px) {\n  .content-container[_ngcontent-%COMP%] {\n    padding: 16px 12px 30px;\n  }\n  .form-section[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n  .header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .result-value[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvemFrYXQtcHJvZmVzaS96YWthdC1wcm9mZXNpLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLCtEQUFBO0VBQ0EsWUFBQTtFQUNBLCtHQUFBO0FBQ0Y7O0FBRUE7RUFDRSwrREFBQTtFQUNBLDhDQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtBQUNGOztBQUVBO0VBQ0UsZ0JBQUE7RUFDQSxxQkFBQTtBQUNGOztBQUVBO0VBQ0UsY0FBQTtFQUNBLHNCQUFBO0VBQ0EsZUFBQTtBQUNGOztBQUVBO0VBQ0UsdUJBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7QUFDRjs7QUFHQTtFQUNFLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSw2REFBQTtBQUFGOztBQUdBO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsbUJBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLDZEQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLDhDQUFBO0VBQ0EsbUVBQUE7QUFBRjtBQUVFO0VBQ0UsZUFBQTtFQUNBLFlBQUE7QUFBSjs7QUFJQTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSxpQkFBQTtFQUNBLHNCQUFBO0FBREY7O0FBSUE7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFNBQUE7RUFDQSxhQUFBO0VBQ0EsZ0JBQUE7QUFERjs7QUFLQTtFQUNFLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EsOENBQUE7RUFDQSxtQkFBQTtFQUNBLHFFQUFBO0VBQ0EseUNBQUE7QUFGRjs7QUFLQTtFQUNFLG1CQUFBO0FBRkY7QUFJRTtFQUNFLG1CQUFBO0FBRko7O0FBTUE7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxTQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsV0FBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtFQUNBLDJCQUFBO0FBSEY7QUFLRTtFQUNFLGVBQUE7RUFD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QThCRTtFQUNFLFdBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxVQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSxxQ0FBQTtFQUNBLGtCQUFBO0FBNUJKOztBQWdDQTtFQUNFLGVBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0FBN0JGOztBQWdDQTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtFQUNBLGlCQUFBO0VBQ0Esb0JBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUE3QkY7O0FBZ0NBO0VBQ0UsZUFBQTtFQUNBLGFBQUE7RUFDQSxTQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUE3QkY7O0FBaUNBO0VBQ0U7SUFDRSxVQUFBO0lBQ0EsNEJBQUE7RUE5QkY7RUFnQ0E7SUFDRSxVQUFBO0lBQ0Esd0JBQUE7RUE5QkY7QUFDRjtBQWlDQTtFQUNFO0lBQ0UsVUFBQTtJQUNBLDJCQUFBO0VBL0JGO0VBaUNBO0lBQ0UsVUFBQTtJQUNBLHdCQUFBO0VBL0JGO0FBQ0Y7QUFrQ0E7RUFDRTtJQUNFLFVBQUE7SUFDQSxxQkFBQTtFQWhDRjtFQWtDQTtJQUNFLFVBQUE7SUFDQSxtQkFBQTtFQWhDRjtBQUNGO0FBb0NBO0VBQ0U7SUFDRSxtQkFBQTtFQWxDRjtFQXFDQTtJQUNFLGFBQUE7RUFuQ0Y7QUFDRjtBQXNDQTtFQUNFO0lBQ0UsdUJBQUE7RUFwQ0Y7RUF1Q0E7SUFDRSxhQUFBO0VBckNGO0VBd0NBO0lBQ0UsZUFBQTtFQXRDRjtFQXlDQTtJQUNFLGVBQUE7RUF2Q0Y7QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIi56YWthdC1jb250ZW50IHtcclxuICAtLWJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmNWY5ZjUgMCUsICNlOGY1ZTkgMTAwJSk7XHJcbiAgLS1wYWRkaW5nOiAwO1xyXG4gIC0taW9uLWZvbnQtZmFtaWx5OiAtYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIFJvYm90bywgT3h5Z2VuLCBVYnVudHUsIENhbnRhcmVsbCwgc2Fucy1zZXJpZjtcclxufVxyXG5cclxuLnByZW1pdW0taGVhZGVyLXRvb2xiYXIge1xyXG4gIC0tYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzFmN2ExZiAwJSwgIzE1N2ExNSAxMDAlKTtcclxuICBib3gtc2hhZG93OiAwIDZweCAxNnB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMjUpO1xyXG4gIC0tcGFkZGluZy1zdGFydDogMDtcclxuICAtLXBhZGRpbmctZW5kOiAwO1xyXG59XHJcblxyXG4udG9vbGJhci10aXRsZSB7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBsZXR0ZXItc3BhY2luZzogMC41cHg7XHJcbn1cclxuXHJcbi5iYWNrLWJ0biB7XHJcbiAgLS1jb2xvcjogd2hpdGU7XHJcbiAgLS1pY29uLWZvbnQtc2l6ZTogMjRweDtcclxuICBwYWRkaW5nOiAwIDEycHg7XHJcbn1cclxuXHJcbi5jb250ZW50LWNvbnRhaW5lciB7XHJcbiAgcGFkZGluZzogMjRweCAxNnB4IDQwcHg7XHJcbiAgbWF4LXdpZHRoOiA2MDBweDtcclxuICBtYXJnaW46IDAgYXV0bztcclxufVxyXG5cclxuLy8gSGVhZGVyIFNlY3Rpb24gd2l0aCBJY29uXHJcbi5oZWFkZXItc2VjdGlvbiB7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIG1hcmdpbi1ib3R0b206IDMycHg7XHJcbiAgYW5pbWF0aW9uOiBzbGlkZUluRG93biAwLjZzIGN1YmljLWJlemllcigwLjM0LCAxLjU2LCAwLjY0LCAxKTtcclxufVxyXG5cclxuLmhlYWRlci1pY29uLXdyYXBwZXIge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICB3aWR0aDogODBweDtcclxuICBoZWlnaHQ6IDgwcHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzFmN2ExZiAwJSwgIzJkOWMyZCAxMDAlKTtcclxuICBib3JkZXItcmFkaXVzOiAyMHB4O1xyXG4gIG1hcmdpbjogMCBhdXRvIDE2cHg7XHJcbiAgYm94LXNoYWRvdzogMCA4cHggMjRweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjI1KTtcclxuICBhbmltYXRpb246IHNjYWxlSW4gMC41cyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSkgMC4xcyBib3RoO1xyXG5cclxuICAuaGVhZGVyLWljb24ge1xyXG4gICAgZm9udC1zaXplOiA0MnB4O1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gIH1cclxufVxyXG5cclxuLmhlYWRlci1zZWN0aW9uIGgyIHtcclxuICBmb250LXNpemU6IDI4cHg7XHJcbiAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICBjb2xvcjogIzFmN2ExZjtcclxuICBtYXJnaW46IDAgMCA4cHggMDtcclxuICBsZXR0ZXItc3BhY2luZzogLTAuNXB4O1xyXG59XHJcblxyXG4uaGVhZGVyLXNlY3Rpb24gcCB7XHJcbiAgZm9udC1zaXplOiAxNXB4O1xyXG4gIGNvbG9yOiAjNjY2O1xyXG4gIG1hcmdpbjogMDtcclxuICBvcGFjaXR5OiAwLjg1O1xyXG4gIGxpbmUtaGVpZ2h0OiAxLjU7XHJcbn1cclxuXHJcbi8vIEZvcm0gU2VjdGlvblxyXG4uZm9ybS1zZWN0aW9uIHtcclxuICBiYWNrZ3JvdW5kOiB3aGl0ZTtcclxuICBib3JkZXItcmFkaXVzOiAyMHB4O1xyXG4gIHBhZGRpbmc6IDI4cHg7XHJcbiAgYm94LXNoYWRvdzogMCA4cHggMzJweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjA4KTtcclxuICBtYXJnaW4tYm90dG9tOiAyNHB4O1xyXG4gIGFuaW1hdGlvbjogc2xpZGVJblVwIDAuNnMgY3ViaWMtYmV6aWVyKDAuMzQsIDEuNTYsIDAuNjQsIDEpIDAuMXMgYm90aDtcclxuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDMxLCAxMjIsIDMxLCAwLjA1KTtcclxufVxyXG5cclxuLmZvcm0tZ3JvdXAge1xyXG4gIG1hcmdpbi1ib3R0b206IDI0cHg7XHJcblxyXG4gICY6bGFzdC1vZi10eXBlIHtcclxuICAgIG1hcmdpbi1ib3R0b206IDI4cHg7XHJcbiAgfVxyXG59XHJcblxyXG4uZm9ybS1sYWJlbCB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogMTBweDtcclxuICBmb250LXNpemU6IDE0cHg7XHJcbiAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICBjb2xvcjogIzIyMjtcclxuICBtYXJnaW4tYm90dG9tOiAxMHB4O1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICB0cmFuc2l0aW9uOiBjb2xvciAwLjNzIGVhc2U7XHJcblxyXG4gIC5pbnB1dC1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgdHJhbnNpdGlvbjogY29sb3IgMC4zcyBlYXNlO1xyXG4gIH1cclxuXHJcbiAgJjpob3ZlciAuaW5wdXQtaWNvbiB7XHJcbiAgICBjb2xvcjogIzJkOWMyZDtcclxuICB9XHJcbn1cclxuXHJcbi5pbnB1dC13cmFwcGVyIHtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGJhY2tncm91bmQ6ICNmOGZhZjg7XHJcbiAgYm9yZGVyOiAycHggc29saWQgI2U4ZWRlODtcclxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGN1YmljLWJlemllcigwLjI1LCAwLjQ2LCAwLjQ1LCAwLjk0KTtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG5cclxuICAuY3VycmVuY3ktcHJlZml4IHtcclxuICAgIHBhZGRpbmc6IDAgMTRweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMzEsIDEyMiwgMzEsIDAuMDMpO1xyXG4gICAgYm9yZGVyLXJpZ2h0OiAycHggc29saWQgI2U4ZWRlODtcclxuICAgIHVzZXItc2VsZWN0OiBub25lO1xyXG4gIH1cclxuXHJcbiAgJjpmb2N1cy13aXRoaW4ge1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjMWY3YTFmO1xyXG4gICAgYmFja2dyb3VuZDogI2ZmZjtcclxuICAgIGJveC1zaGFkb3c6IDAgMCAwIDNweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjA4KTtcclxuICB9XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjZDBkNWQwO1xyXG4gIH1cclxufVxyXG5cclxuLmlucHV0LWZpZWxkIHtcclxuICBmbGV4OiAxO1xyXG4gIHBhZGRpbmc6IDE0cHggMTRweDtcclxuICBib3JkZXI6IG5vbmUgIWltcG9ydGFudDtcclxuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudCAhaW1wb3J0YW50O1xyXG4gIC0tY29sb3I6ICMzMzMgIWltcG9ydGFudDtcclxuICAtLXBsYWNlaG9sZGVyLWNvbG9yOiAjYWFhICFpbXBvcnRhbnQ7XHJcbiAgZm9udC1zaXplOiAxNnB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA1MDA7XHJcblxyXG4gICY6OnBsYWNlaG9sZGVyIHtcclxuICAgIG9wYWNpdHk6IDAuNjtcclxuICB9XHJcbn1cclxuXHJcbi8vIEZvcm11bGEgQm94XHJcbi5mb3JtdWxhLWJveCB7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgcmdiYSgzMSwgMTIyLCAzMSwgMC4wNikgMCUsIHJnYmEoNDUsIDE1NiwgNDUsIDAuMDYpIDEwMCUpO1xyXG4gIGJvcmRlcjogMnB4IHNvbGlkIHJnYmEoMzEsIDEyMiwgMzEsIDAuMTUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgcGFkZGluZzogMThweCAxNnB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDI0cHg7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxuXHJcbiAgJjpob3ZlciB7XHJcbiAgICBib3JkZXItY29sb3I6IHJnYmEoMzEsIDEyMiwgMzEsIDAuMjUpO1xyXG4gICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjEyKTtcclxuICB9XHJcbn1cclxuXHJcbi5mb3JtdWxhLWhlYWRlciB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogOHB4O1xyXG4gIGZvbnQtc2l6ZTogMTNweDtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIGNvbG9yOiAjMWY3YTFmO1xyXG4gIG1hcmdpbi1ib3R0b206IDEycHg7XHJcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcclxuICBsZXR0ZXItc3BhY2luZzogMC41cHg7XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMThweDtcclxuICB9XHJcbn1cclxuXHJcbi5mb3JtdWxhLWNvbnRlbnQge1xyXG4gIC5mb3JtdWxhLXRleHQge1xyXG4gICAgZm9udC1zaXplOiAxNXB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgIGNvbG9yOiAjMzMzO1xyXG4gICAgbWFyZ2luOiAwIDAgMTJweCAwO1xyXG4gICAgZm9udC1mYW1pbHk6ICdNb25hY28nLCAnQ291cmllciBOZXcnLCBtb25vc3BhY2U7XHJcbiAgICBsZXR0ZXItc3BhY2luZzogMC4zcHg7XHJcbiAgfVxyXG5cclxuICAuZm9ybXVsYS1icmVha2Rvd24ge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBnYXA6IDE2cHg7XHJcbiAgfVxyXG5cclxuICAuYnJlYWtkb3duLWl0ZW0ge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICBnYXA6IDJweDtcclxuXHJcbiAgICAuYnJlYWtkb3duLWxhYmVsIHtcclxuICAgICAgZm9udC1zaXplOiAxMnB4O1xyXG4gICAgICBjb2xvcjogIzg4ODtcclxuICAgICAgb3BhY2l0eTogMC44O1xyXG4gICAgfVxyXG5cclxuICAgIC5icmVha2Rvd24tdmFsdWUge1xyXG4gICAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLy8gQnV0dG9uXHJcbi5oaXR1bmctYnRuIHtcclxuICB3aWR0aDogMTAwJTtcclxuICBwYWRkaW5nOiAxNnB4IDI0cHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzFmN2ExZiAwJSwgIzJkOWMyZCAxMDAlKTtcclxuICBjb2xvcjogd2hpdGU7XHJcbiAgYm9yZGVyOiBub25lO1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgZm9udC1zaXplOiAxNXB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IDAuOHB4O1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgZ2FwOiAxMHB4O1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGN1YmljLWJlemllcigwLjI1LCAwLjQ2LCAwLjQ1LCAwLjk0KTtcclxuICBib3gtc2hhZG93OiAwIDZweCAyMHB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMjUpO1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG5cclxuICBpb24taWNvbiB7XHJcbiAgICBmb250LXNpemU6IDIwcHg7XHJcbiAgfVxyXG5cclxuICAmOjpiZWZvcmUge1xyXG4gICAgY29udGVudDogJyc7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6IDUwJTtcclxuICAgIGxlZnQ6IDUwJTtcclxuICAgIHdpZHRoOiAwO1xyXG4gICAgaGVpZ2h0OiAwO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjMpO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XHJcbiAgICB0cmFuc2l0aW9uOiB3aWR0aCAwLjZzLCBoZWlnaHQgMC42cztcclxuICB9XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC00cHgpO1xyXG4gICAgYm94LXNoYWRvdzogMCAxMnB4IDMycHggcmdiYSgzMSwgMTIyLCAzMSwgMC4zNSk7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMmQ5YzJkIDAlLCAjMWY3YTFmIDEwMCUpO1xyXG5cclxuICAgICY6OmJlZm9yZSB7XHJcbiAgICAgIHdpZHRoOiAzMDBweDtcclxuICAgICAgaGVpZ2h0OiAzMDBweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gICY6YWN0aXZlIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICAgIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgzMSwgMTIyLCAzMSwgMC4yKTtcclxuICB9XHJcbn1cclxuXHJcbi8vIFJlc3VsdCBTZWN0aW9uXHJcbi5yZXN1bHQtc2VjdGlvbiB7XHJcbiAgYW5pbWF0aW9uOiBzbGlkZUluVXAgMC41cyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSk7XHJcbn1cclxuXHJcbi5yZXN1bHQtY2FyZCB7XHJcbiAgYmFja2dyb3VuZDogd2hpdGU7XHJcbiAgYm9yZGVyLXJhZGl1czogMjBweDtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gIGJveC1zaGFkb3c6IDAgMTJweCA0MHB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMTUpO1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMzEsIDEyMiwgMzEsIDAuMDgpO1xyXG4gIGFuaW1hdGlvbjogc2NhbGVJbiAwLjRzIGN1YmljLWJlemllcigwLjM0LCAxLjU2LCAwLjY0LCAxKTtcclxufVxyXG5cclxuLnJlc3VsdC1oZWFkZXIge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBnYXA6IDEycHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgcmdiYSgzMSwgMTIyLCAzMSwgMC4wOCkgMCUsIHJnYmEoNDUsIDE1NiwgNDUsIDAuMDgpIDEwMCUpO1xyXG4gIHBhZGRpbmc6IDIwcHggMjRweDtcclxuICBib3JkZXItYm90dG9tOiAycHggc29saWQgcmdiYSgzMSwgMTIyLCAzMSwgMC4xKTtcclxuXHJcbiAgLnJlc3VsdC1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMjhweDtcclxuICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gIH1cclxuXHJcbiAgaDMge1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gICAgZm9udC1zaXplOiAxNnB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xyXG4gIH1cclxufVxyXG5cclxuLnJlc3VsdC1ib3gtbWFpbiB7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzFmN2ExZiAwJSwgIzJkOWMyZCAxMDAlKTtcclxuICBwYWRkaW5nOiAzMnB4IDI0cHg7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIGNvbG9yOiB3aGl0ZTtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuXHJcbiAgJjo6YmVmb3JlIHtcclxuICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgdG9wOiAtNTAlO1xyXG4gICAgcmlnaHQ6IC01MCU7XHJcbiAgICB3aWR0aDogMjAwcHg7XHJcbiAgICBoZWlnaHQ6IDIwMHB4O1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA1KTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICB9XHJcblxyXG4gICY6OmFmdGVyIHtcclxuICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgYm90dG9tOiAtMzAlO1xyXG4gICAgbGVmdDogLTMwJTtcclxuICAgIHdpZHRoOiAxNTBweDtcclxuICAgIGhlaWdodDogMTUwcHg7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDUpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gIH1cclxufVxyXG5cclxuLnJlc3VsdC1sYWJlbCB7XHJcbiAgZm9udC1zaXplOiAxNHB4O1xyXG4gIG9wYWNpdHk6IDAuOTtcclxuICBtYXJnaW46IDAgMCAxMnB4IDA7XHJcbiAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICBsZXR0ZXItc3BhY2luZzogMC4zcHg7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIHotaW5kZXg6IDE7XHJcbn1cclxuXHJcbi5yZXN1bHQtdmFsdWUge1xyXG4gIGZvbnQtc2l6ZTogMzZweDtcclxuICBmb250LXdlaWdodDogODAwO1xyXG4gIG1hcmdpbjogMCAwIDhweCAwO1xyXG4gIGxldHRlci1zcGFjaW5nOiAtMXB4O1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICB6LWluZGV4OiAxO1xyXG59XHJcblxyXG4ucmVzdWx0LWluZm8ge1xyXG4gIGZvbnQtc2l6ZTogMTNweDtcclxuICBvcGFjaXR5OiAwLjg1O1xyXG4gIG1hcmdpbjogMDtcclxuICBsaW5lLWhlaWdodDogMS41O1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICB6LWluZGV4OiAxO1xyXG59XHJcblxyXG4vLyBBbmltYXRpb25zXHJcbkBrZXlmcmFtZXMgc2xpZGVJbkRvd24ge1xyXG4gIGZyb20ge1xyXG4gICAgb3BhY2l0eTogMDtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMzBweCk7XHJcbiAgfVxyXG4gIHRvIHtcclxuICAgIG9wYWNpdHk6IDE7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XHJcbiAgfVxyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIHNsaWRlSW5VcCB7XHJcbiAgZnJvbSB7XHJcbiAgICBvcGFjaXR5OiAwO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDMwcHgpO1xyXG4gIH1cclxuICB0byB7XHJcbiAgICBvcGFjaXR5OiAxO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gIH1cclxufVxyXG5cclxuQGtleWZyYW1lcyBzY2FsZUluIHtcclxuICBmcm9tIHtcclxuICAgIG9wYWNpdHk6IDA7XHJcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDAuOSk7XHJcbiAgfVxyXG4gIHRvIHtcclxuICAgIG9wYWNpdHk6IDE7XHJcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDEpO1xyXG4gIH1cclxufVxyXG5cclxuLy8gUmVzcG9uc2l2ZSBEZXNpZ25cclxuQG1lZGlhIChtYXgtaGVpZ2h0OiA3MDBweCkge1xyXG4gIC5oZWFkZXItc2VjdGlvbiB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG4gIH1cclxuXHJcbiAgLmZvcm0tc2VjdGlvbiB7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gIH1cclxufVxyXG5cclxuQG1lZGlhIChtYXgtd2lkdGg6IDQ4MHB4KSB7XHJcbiAgLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICAgIHBhZGRpbmc6IDE2cHggMTJweCAzMHB4O1xyXG4gIH1cclxuXHJcbiAgLmZvcm0tc2VjdGlvbiB7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gIH1cclxuXHJcbiAgLmhlYWRlci1zZWN0aW9uIGgyIHtcclxuICAgIGZvbnQtc2l6ZTogMjRweDtcclxuICB9XHJcblxyXG4gIC5yZXN1bHQtdmFsdWUge1xyXG4gICAgZm9udC1zaXplOiAyOHB4O1xyXG4gIH1cclxufVxyXG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_zakat-profesi_zakat-profesi_module_ts.js.map