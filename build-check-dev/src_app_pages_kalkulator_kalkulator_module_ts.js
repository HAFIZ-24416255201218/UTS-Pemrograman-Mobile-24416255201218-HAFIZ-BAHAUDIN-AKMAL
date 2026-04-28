"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_kalkulator_kalkulator_module_ts"],{

/***/ 7689
/*!***************************************************************!*\
  !*** ./src/app/pages/kalkulator/kalkulator-routing.module.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KalkulatorPageRoutingModule: () => (/* binding */ KalkulatorPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _kalkulator_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./kalkulator.page */ 7867);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _kalkulator_page__WEBPACK_IMPORTED_MODULE_1__.KalkulatorPage
}];
class KalkulatorPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function KalkulatorPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || KalkulatorPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: KalkulatorPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](KalkulatorPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 2224
/*!*******************************************************!*\
  !*** ./src/app/pages/kalkulator/kalkulator.module.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KalkulatorPageModule: () => (/* binding */ KalkulatorPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _kalkulator_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./kalkulator-routing.module */ 7689);
/* harmony import */ var _kalkulator_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./kalkulator.page */ 7867);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;






class KalkulatorPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function KalkulatorPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || KalkulatorPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: KalkulatorPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _kalkulator_routing_module__WEBPACK_IMPORTED_MODULE_3__.KalkulatorPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](KalkulatorPageModule, {
    declarations: [_kalkulator_page__WEBPACK_IMPORTED_MODULE_4__.KalkulatorPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _kalkulator_routing_module__WEBPACK_IMPORTED_MODULE_3__.KalkulatorPageRoutingModule]
  });
})();

/***/ },

/***/ 7867
/*!*****************************************************!*\
  !*** ./src/app/pages/kalkulator/kalkulator.page.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KalkulatorPage: () => (/* binding */ KalkulatorPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;




function KalkulatorPage_div_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 14)(1, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function KalkulatorPage_div_19_Template_div_click_1_listener() {
      const zakatType_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.goToZakatDetail(zakatType_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const zakatType_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("card-fitrah", zakatType_r2.category === "fitrah")("card-mal", zakatType_r2.category === "mal");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](zakatType_r2.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](zakatType_r2.title);
  }
}
class KalkulatorPage {
  constructor(router) {
    this.router = router;
    this.selectedCategory = 'all';
    this.zakatTypes = [{
      id: '1',
      title: 'Zakat Fitrah',
      label: 'Zakat',
      icon: 'heart-outline',
      color: 'primary',
      category: 'fitrah',
      route: '/zakat-fitrah'
    }, {
      id: '2',
      title: 'Zakat Tabungan',
      label: 'Zakat',
      icon: 'wallet-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-tabungan'
    }, {
      id: '3',
      title: 'Zakat Emas & Perak',
      label: 'Zakat',
      icon: 'sparkles-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-emas-perak'
    }, {
      id: '4',
      title: 'Zakat Ternak',
      label: 'Zakat',
      icon: 'paw-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-ternak'
    }, {
      id: '5',
      title: 'Zakat Perdagangan',
      label: 'Zakat',
      icon: 'storefront-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-perdagangan'
    }, {
      id: '6',
      title: 'Zakat Pertanian',
      label: 'Zakat',
      icon: 'leaf-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-pertanian'
    }, {
      id: '7',
      title: 'Zakat Profesi',
      label: 'Zakat',
      icon: 'briefcase-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-profesi'
    }, {
      id: '8',
      title: 'Zakat Investasi',
      label: 'Zakat',
      icon: 'trending-up-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-investasi'
    }, {
      id: '9',
      title: 'Zakat Rikaz',
      label: 'Zakat',
      icon: 'dig-outline',
      color: 'secondary',
      category: 'mal',
      route: '/zakat-rikaz'
    }];
  }
  ngOnInit() {}
  filterByCategory(category) {
    this.selectedCategory = category;
  }
  getFilteredZakat() {
    if (this.selectedCategory === 'all') {
      return this.zakatTypes;
    }
    return this.zakatTypes.filter(z => z.category === this.selectedCategory);
  }
  goToZakatDetail(zakatType) {
    this.router.navigate([zakatType.route]);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function KalkulatorPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || KalkulatorPage)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: KalkulatorPage,
    selectors: [["app-kalkulator"]],
    standalone: false,
    decls: 20,
    vars: 9,
    consts: [[3, "translucent"], ["color", "success"], ["slot", "start"], ["defaultHref", "/home", "text", ""], [1, "ion-text-center"], [1, "kalkulator-content", 3, "fullscreen"], [1, "filter-container"], [1, "filter-buttons"], [1, "filter-btn", 3, "click"], [1, "filter-badge", "fitrah"], [1, "filter-badge", "mal"], [1, "cards-container"], [1, "zakat-cards-grid"], ["class", "zakat-card-wrapper", 4, "ngFor", "ngForOf"], [1, "zakat-card-wrapper"], [1, "zakat-card", 3, "click"], [1, "card-label"], [1, "card-title"]],
    template: function KalkulatorPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Pilih zakat");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "ion-content", 5)(7, "div", 6)(8, "div", 7)(9, "button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function KalkulatorPage_Template_button_click_9_listener() {
          return ctx.filterByCategory("fitrah");
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](10, "span", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](11, " Zakat Fitrah ");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function KalkulatorPage_Template_button_click_12_listener() {
          return ctx.filterByCategory("mal");
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](13, "span", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, " Zakat Mal/ Harta ");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function KalkulatorPage_Template_button_click_15_listener() {
          return ctx.filterByCategory("all");
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](16, " Semua Zakat ");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](17, "div", 11)(18, "div", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](19, KalkulatorPage_div_19_Template, 6, 6, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("active", ctx.selectedCategory === "fitrah");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("active", ctx.selectedCategory === "mal");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("active", ctx.selectedCategory === "all");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.getFilteredZakat());
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonBackButton],
    styles: [".kalkulator-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #f0f9f7 0%, #e8f5e9 100%);\n  --padding: 0;\n}\n\n.filter-container[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #ffffff 0%, #f8fffe 100%);\n  padding: 16px 15px 20px 15px;\n  border-bottom: 2px solid #1f7a1f;\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  box-shadow: 0 2px 8px rgba(31, 122, 31, 0.1);\n  box-sizing: border-box;\n}\n\n.filter-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  overflow-x: auto;\n  padding: 0 5px;\n  -ms-overflow-style: none;\n  scrollbar-width: none;\n}\n.filter-buttons[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n\n.filter-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 18px;\n  border: 2px solid #ddd;\n  border-radius: 24px;\n  background: #ffffff;\n  color: #666;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  flex-shrink: 0;\n  transition: all 0.3s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);\n}\n.filter-btn[_ngcontent-%COMP%]:hover {\n  border-color: #1f7a1f;\n  background: rgba(31, 122, 31, 0.05);\n  transform: translateY(-1px);\n}\n.filter-btn.active[_ngcontent-%COMP%] {\n  background: #1f7a1f;\n  border-color: #1f7a1f;\n  color: #ffffff;\n  box-shadow: 0 4px 12px rgba(31, 122, 31, 0.3);\n}\n.filter-btn[_ngcontent-%COMP%]   .filter-badge[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 3px;\n  display: inline-block;\n  animation: _ngcontent-%COMP%_pulse 2s infinite;\n}\n.filter-btn[_ngcontent-%COMP%]   .filter-badge.fitrah[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #f44336 0%, #e91e63 100%);\n}\n.filter-btn[_ngcontent-%COMP%]   .filter-badge.mal[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #2196F3 0%, #1f7a1f 100%);\n}\n\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0.7;\n  }\n}\n.cards-container[_ngcontent-%COMP%] {\n  padding: 24px 15px calc(30px + env(safe-area-inset-bottom));\n  box-sizing: border-box;\n}\n\n.zakat-cards-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n  width: 100%;\n}\n\n.zakat-card-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  justify-content: center;\n}\n\n.zakat-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 130px;\n  aspect-ratio: 1;\n  background: linear-gradient(135deg, #ffffff 0%, #f9fffe 100%);\n  border-radius: 16px;\n  border: 2.5px solid #0d6efd;\n  padding: 20px 14px;\n  text-align: center;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);\n  position: relative;\n  overflow: hidden;\n}\n.zakat-card[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: radial-gradient(circle at top right, rgba(31, 122, 31, 0.05), transparent);\n  pointer-events: none;\n}\n.zakat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px) scale(1.02);\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);\n  border-color: #1f7a1f;\n}\n.zakat-card[_ngcontent-%COMP%]:hover   .card-title[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n}\n.zakat-card[_ngcontent-%COMP%]:active {\n  transform: translateY(-2px) scale(0.98);\n}\n.zakat-card.card-fitrah[_ngcontent-%COMP%] {\n  border-color: #f44336;\n  background: linear-gradient(135deg, #fff5f5 0%, #ffe0e0 100%);\n}\n.zakat-card.card-fitrah[_ngcontent-%COMP%]   .card-label[_ngcontent-%COMP%] {\n  color: #f44336;\n  background: rgba(244, 67, 54, 0.1);\n}\n.zakat-card.card-fitrah[_ngcontent-%COMP%]:hover {\n  border-color: #d32f2f;\n  box-shadow: 0 8px 24px rgba(244, 67, 54, 0.2);\n}\n.zakat-card.card-mal[_ngcontent-%COMP%] {\n  border-color: #2196F3;\n  background: linear-gradient(135deg, #f5f9ff 0%, #e3f2fd 100%);\n}\n.zakat-card.card-mal[_ngcontent-%COMP%]   .card-label[_ngcontent-%COMP%] {\n  color: #2196F3;\n  background: rgba(33, 150, 243, 0.1);\n}\n.zakat-card.card-mal[_ngcontent-%COMP%]:hover {\n  border-color: #1976D2;\n  box-shadow: 0 8px 24px rgba(33, 150, 243, 0.2);\n}\n\n.card-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  margin-bottom: 8px;\n  line-height: 1;\n  padding: 4px 8px;\n  border-radius: 8px;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  transition: all 0.3s ease;\n}\n\n.card-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  margin: 0;\n  line-height: 1.4;\n  word-break: break-word;\n  color: #333;\n  transition: color 0.3s ease;\n}\n\n@media (max-width: 992px) {\n  .zakat-cards-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n    gap: 14px;\n  }\n  .zakat-card[_ngcontent-%COMP%] {\n    max-width: 120px;\n    padding: 18px 12px;\n  }\n  .card-title[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n}\n@media (max-width: 768px) {\n  .cards-container[_ngcontent-%COMP%] {\n    padding: 18px 12px 24px;\n  }\n  .zakat-cards-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n    gap: 12px;\n  }\n  .zakat-card[_ngcontent-%COMP%] {\n    max-width: 100%;\n    padding: 16px 10px;\n  }\n  .zakat-card[_ngcontent-%COMP%]:hover {\n    transform: translateY(-4px) scale(1.01);\n  }\n  .card-title[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .card-label[_ngcontent-%COMP%] {\n    font-size: 10px;\n    padding: 3px 6px;\n  }\n  .filter-btn[_ngcontent-%COMP%] {\n    padding: 8px 15px;\n    font-size: 12px;\n  }\n}\n@media (max-width: 480px) {\n  .cards-container[_ngcontent-%COMP%] {\n    padding: 14px 10px calc(20px + env(safe-area-inset-bottom));\n  }\n  .zakat-cards-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 10px;\n  }\n  .zakat-card[_ngcontent-%COMP%] {\n    aspect-ratio: auto;\n    min-height: 120px;\n    padding: 14px 10px;\n    border-width: 2px;\n  }\n  .card-title[_ngcontent-%COMP%] {\n    font-size: 11px;\n    font-weight: 600;\n  }\n  .card-label[_ngcontent-%COMP%] {\n    font-size: 9px;\n    margin-bottom: 6px;\n    padding: 2px 4px;\n  }\n  .filter-btn[_ngcontent-%COMP%] {\n    padding: 7px 13px;\n    font-size: 11px;\n  }\n}\n@media (min-width: 1200px) {\n  .zakat-cards-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n    gap: 20px;\n    max-width: 900px;\n    margin: 0 auto;\n  }\n  .zakat-card[_ngcontent-%COMP%] {\n    max-width: 150px;\n    padding: 22px 16px;\n  }\n  .card-title[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n  .card-label[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMva2Fsa3VsYXRvci9rYWxrdWxhdG9yLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLCtEQUFBO0VBQ0EsWUFBQTtBQUNGOztBQUdBO0VBQ0UsNkRBQUE7RUFDQSw0QkFBQTtFQUNBLGdDQUFBO0VBQ0EsZ0JBQUE7RUFDQSxNQUFBO0VBQ0EsV0FBQTtFQUNBLDRDQUFBO0VBQ0Esc0JBQUE7QUFBRjs7QUFHQTtFQUNFLGFBQUE7RUFDQSxTQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBTUEsd0JBQUE7RUFDQSxxQkFBQTtBQUxGO0FBQ0U7RUFDRSxhQUFBO0FBQ0o7O0FBS0E7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxRQUFBO0VBQ0Esa0JBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxXQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLG1CQUFBO0VBQ0EsY0FBQTtFQUNBLHlCQUFBO0VBQ0EseUNBQUE7QUFGRjtBQUlFO0VBQ0UscUJBQUE7RUFDQSxtQ0FBQTtFQUNBLDJCQUFBO0FBRko7QUFLRTtFQUNFLG1CQUFBO0VBQ0EscUJBQUE7RUFDQSxjQUFBO0VBQ0EsNkNBQUE7QUFISjtBQU1FO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUNBLHFCQUFBO0VBQ0EsNEJBQUE7QUFKSjtBQU1JO0VBQ0UsNkRBQUE7QUFKTjtBQU9JO0VBQ0UsNkRBQUE7QUFMTjs7QUFVQTtFQUNFO0lBQVcsVUFBQTtFQU5YO0VBT0E7SUFBTSxZQUFBO0VBSk47QUFDRjtBQU9BO0VBQ0UsMkRBQUE7RUFDQSxzQkFBQTtBQUxGOztBQVFBO0VBQ0UsYUFBQTtFQUNBLHFDQUFBO0VBQ0EsU0FBQTtFQUNBLFdBQUE7QUFMRjs7QUFRQTtFQUNFLFdBQUE7RUFDQSxhQUFBO0VBQ0EsdUJBQUE7QUFMRjs7QUFRQTtFQUNFLFdBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7RUFDQSw2REFBQTtFQUNBLG1CQUFBO0VBQ0EsMkJBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLGlEQUFBO0VBQ0EsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLHlDQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtBQUxGO0FBT0U7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxNQUFBO0VBQ0EsT0FBQTtFQUNBLFFBQUE7RUFDQSxTQUFBO0VBQ0Esc0ZBQUE7RUFDQSxvQkFBQTtBQUxKO0FBUUU7RUFDRSx1Q0FBQTtFQUNBLDBDQUFBO0VBQ0EscUJBQUE7QUFOSjtBQVFJO0VBQ0UsY0FBQTtBQU5OO0FBVUU7RUFDRSx1Q0FBQTtBQVJKO0FBWUU7RUFDRSxxQkFBQTtFQUNBLDZEQUFBO0FBVko7QUFZSTtFQUNFLGNBQUE7RUFDQSxrQ0FBQTtBQVZOO0FBYUk7RUFDRSxxQkFBQTtFQUNBLDZDQUFBO0FBWE47QUFnQkU7RUFDRSxxQkFBQTtFQUNBLDZEQUFBO0FBZEo7QUFnQkk7RUFDRSxjQUFBO0VBQ0EsbUNBQUE7QUFkTjtBQWlCSTtFQUNFLHFCQUFBO0VBQ0EsOENBQUE7QUFmTjs7QUFvQkE7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtFQUNBLGNBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EseUJBQUE7RUFDQSxxQkFBQTtFQUNBLHlCQUFBO0FBakJGOztBQW9CQTtFQUNFLGVBQUE7RUFDQSxnQkFBQTtFQUNBLFNBQUE7RUFDQSxnQkFBQTtFQUNBLHNCQUFBO0VBQ0EsV0FBQTtFQUNBLDJCQUFBO0FBakJGOztBQXFCQTtFQUNFO0lBQ0UscUNBQUE7SUFDQSxTQUFBO0VBbEJGO0VBcUJBO0lBQ0UsZ0JBQUE7SUFDQSxrQkFBQTtFQW5CRjtFQXNCQTtJQUNFLGVBQUE7RUFwQkY7QUFDRjtBQXdCQTtFQUNFO0lBQ0UsdUJBQUE7RUF0QkY7RUF5QkE7SUFDRSxxQ0FBQTtJQUNBLFNBQUE7RUF2QkY7RUEwQkE7SUFDRSxlQUFBO0lBQ0Esa0JBQUE7RUF4QkY7RUEwQkU7SUFDRSx1Q0FBQTtFQXhCSjtFQTRCQTtJQUNFLGVBQUE7RUExQkY7RUE2QkE7SUFDRSxlQUFBO0lBQ0EsZ0JBQUE7RUEzQkY7RUE4QkE7SUFDRSxpQkFBQTtJQUNBLGVBQUE7RUE1QkY7QUFDRjtBQWdDQTtFQUNFO0lBQ0UsMkRBQUE7RUE5QkY7RUFpQ0E7SUFDRSxnREFBQTtJQUNBLFNBQUE7RUEvQkY7RUFrQ0E7SUFDRSxrQkFBQTtJQUNBLGlCQUFBO0lBQ0Esa0JBQUE7SUFDQSxpQkFBQTtFQWhDRjtFQW1DQTtJQUNFLGVBQUE7SUFDQSxnQkFBQTtFQWpDRjtFQW9DQTtJQUNFLGNBQUE7SUFDQSxrQkFBQTtJQUNBLGdCQUFBO0VBbENGO0VBcUNBO0lBQ0UsaUJBQUE7SUFDQSxlQUFBO0VBbkNGO0FBQ0Y7QUF1Q0E7RUFDRTtJQUNFLHFDQUFBO0lBQ0EsU0FBQTtJQUNBLGdCQUFBO0lBQ0EsY0FBQTtFQXJDRjtFQXdDQTtJQUNFLGdCQUFBO0lBQ0Esa0JBQUE7RUF0Q0Y7RUF5Q0E7SUFDRSxlQUFBO0VBdkNGO0VBMENBO0lBQ0UsZUFBQTtFQXhDRjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiLmthbGt1bGF0b3ItY29udGVudCB7XHJcbiAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZjBmOWY3IDAlLCAjZThmNWU5IDEwMCUpO1xyXG4gIC0tcGFkZGluZzogMDtcclxufVxyXG5cclxuLy8gRmlsdGVyIENvbnRhaW5lclxyXG4uZmlsdGVyLWNvbnRhaW5lciB7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmZmZmZmYgMCUsICNmOGZmZmUgMTAwJSk7XG4gIHBhZGRpbmc6IDE2cHggMTVweCAyMHB4IDE1cHg7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAjMWY3YTFmO1xyXG4gIHBvc2l0aW9uOiBzdGlja3k7XHJcbiAgdG9wOiAwO1xyXG4gIHotaW5kZXg6IDEwO1xyXG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjEpO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xufVxuXHJcbi5maWx0ZXItYnV0dG9ucyB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBnYXA6IDEycHg7XHJcbiAgb3ZlcmZsb3cteDogYXV0bztcclxuICBwYWRkaW5nOiAwIDVweDtcclxuXHJcbiAgLy8gSGlkZSBzY3JvbGxiYXJcclxuICAmOjotd2Via2l0LXNjcm9sbGJhciB7XHJcbiAgICBkaXNwbGF5OiBub25lO1xyXG4gIH1cclxuICAtbXMtb3ZlcmZsb3ctc3R5bGU6IG5vbmU7XHJcbiAgc2Nyb2xsYmFyLXdpZHRoOiBub25lO1xyXG59XHJcblxyXG4uZmlsdGVyLWJ0biB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogNnB4O1xyXG4gIHBhZGRpbmc6IDEwcHggMThweDtcclxuICBib3JkZXI6IDJweCBzb2xpZCAjZGRkO1xyXG4gIGJvcmRlci1yYWRpdXM6IDI0cHg7XHJcbiAgYmFja2dyb3VuZDogI2ZmZmZmZjtcclxuICBjb2xvcjogIzY2NjtcclxuICBmb250LXNpemU6IDEzcHg7XHJcbiAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcclxuICBmbGV4LXNocmluazogMDtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xyXG4gIGJveC1zaGFkb3c6IDAgMXB4IDNweCByZ2JhKDAsIDAsIDAsIDAuMDYpO1xyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIGJvcmRlci1jb2xvcjogIzFmN2ExZjtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMzEsIDEyMiwgMzEsIDAuMDUpO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xcHgpO1xyXG4gIH1cclxuXHJcbiAgJi5hY3RpdmUge1xyXG4gICAgYmFja2dyb3VuZDogIzFmN2ExZjtcclxuICAgIGJvcmRlci1jb2xvcjogIzFmN2ExZjtcclxuICAgIGNvbG9yOiAjZmZmZmZmO1xyXG4gICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjMpO1xyXG4gIH1cclxuXHJcbiAgLmZpbHRlci1iYWRnZSB7XHJcbiAgICB3aWR0aDogMTBweDtcclxuICAgIGhlaWdodDogMTBweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDNweDtcclxuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcclxuICAgIGFuaW1hdGlvbjogcHVsc2UgMnMgaW5maW5pdGU7XHJcblxyXG4gICAgJi5maXRyYWgge1xyXG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZjQ0MzM2IDAlLCAjZTkxZTYzIDEwMCUpO1xyXG4gICAgfVxyXG5cclxuICAgICYubWFsIHtcclxuICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzIxOTZGMyAwJSwgIzFmN2ExZiAxMDAlKTtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbkBrZXlmcmFtZXMgcHVsc2Uge1xyXG4gIDAlLCAxMDAlIHsgb3BhY2l0eTogMTsgfVxyXG4gIDUwJSB7IG9wYWNpdHk6IDAuNzsgfVxyXG59XHJcblxyXG4vLyBDYXJkcyBDb250YWluZXJcclxuLmNhcmRzLWNvbnRhaW5lciB7XG4gIHBhZGRpbmc6IDI0cHggMTVweCBjYWxjKDMwcHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xufVxuXHJcbi56YWthdC1jYXJkcy1ncmlkIHtcclxuICBkaXNwbGF5OiBncmlkO1xyXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDMsIDFmcik7XHJcbiAgZ2FwOiAxNnB4O1xyXG4gIHdpZHRoOiAxMDAlO1xyXG59XHJcblxyXG4uemFrYXQtY2FyZC13cmFwcGVyIHtcclxuICB3aWR0aDogMTAwJTtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG59XHJcblxyXG4uemFrYXQtY2FyZCB7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbiAgbWF4LXdpZHRoOiAxMzBweDtcclxuICBhc3BlY3QtcmF0aW86IDE7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2ZmZmZmZiAwJSwgI2Y5ZmZmZSAxMDAlKTtcclxuICBib3JkZXItcmFkaXVzOiAxNnB4O1xyXG4gIGJvcmRlcjogMi41cHggc29saWQgIzBkNmVmZDtcclxuICBwYWRkaW5nOiAyMHB4IDE0cHg7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBjdWJpYy1iZXppZXIoMC40LCAwLCAwLjIsIDEpO1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDAsIDAsIDAsIDAuMDgpO1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG5cclxuICAmOjpiZWZvcmUge1xyXG4gICAgY29udGVudDogJyc7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6IDA7XHJcbiAgICBsZWZ0OiAwO1xyXG4gICAgcmlnaHQ6IDA7XHJcbiAgICBib3R0b206IDA7XHJcbiAgICBiYWNrZ3JvdW5kOiByYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IHRvcCByaWdodCwgcmdiYSgzMSwgMTIyLCAzMSwgMC4wNSksIHRyYW5zcGFyZW50KTtcclxuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xyXG4gIH1cclxuXHJcbiAgJjpob3ZlciB7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTZweCkgc2NhbGUoMS4wMik7XHJcbiAgICBib3gtc2hhZG93OiAwIDhweCAyNHB4IHJnYmEoMCwgMCwgMCwgMC4xNSk7XHJcbiAgICBib3JkZXItY29sb3I6ICMxZjdhMWY7XHJcblxyXG4gICAgLmNhcmQtdGl0bGUge1xyXG4gICAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgIH1cclxuICB9XHJcblxyXG4gICY6YWN0aXZlIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KSBzY2FsZSgwLjk4KTtcclxuICB9XHJcblxyXG4gIC8vIEZpdHJhaCBDYXJkXHJcbiAgJi5jYXJkLWZpdHJhaCB7XHJcbiAgICBib3JkZXItY29sb3I6ICNmNDQzMzY7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmZmNWY1IDAlLCAjZmZlMGUwIDEwMCUpO1xyXG5cclxuICAgIC5jYXJkLWxhYmVsIHtcclxuICAgICAgY29sb3I6ICNmNDQzMzY7XHJcbiAgICAgIGJhY2tncm91bmQ6IHJnYmEoMjQ0LCA2NywgNTQsIDAuMSk7XHJcbiAgICB9XHJcblxyXG4gICAgJjpob3ZlciB7XHJcbiAgICAgIGJvcmRlci1jb2xvcjogI2QzMmYyZjtcclxuICAgICAgYm94LXNoYWRvdzogMCA4cHggMjRweCByZ2JhKDI0NCwgNjcsIDU0LCAwLjIpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLy8gTWFsIENhcmRcclxuICAmLmNhcmQtbWFsIHtcclxuICAgIGJvcmRlci1jb2xvcjogIzIxOTZGMztcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmNWY5ZmYgMCUsICNlM2YyZmQgMTAwJSk7XHJcblxyXG4gICAgLmNhcmQtbGFiZWwge1xyXG4gICAgICBjb2xvcjogIzIxOTZGMztcclxuICAgICAgYmFja2dyb3VuZDogcmdiYSgzMywgMTUwLCAyNDMsIDAuMSk7XHJcbiAgICB9XHJcblxyXG4gICAgJjpob3ZlciB7XHJcbiAgICAgIGJvcmRlci1jb2xvcjogIzE5NzZEMjtcclxuICAgICAgYm94LXNoYWRvdzogMCA4cHggMjRweCByZ2JhKDMzLCAxNTAsIDI0MywgMC4yKTtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbi5jYXJkLWxhYmVsIHtcclxuICBmb250LXNpemU6IDExcHg7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBtYXJnaW4tYm90dG9tOiA4cHg7XHJcbiAgbGluZS1oZWlnaHQ6IDE7XHJcbiAgcGFkZGluZzogNHB4IDhweDtcclxuICBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcclxuICBsZXR0ZXItc3BhY2luZzogMC41cHg7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxufVxyXG5cclxuLmNhcmQtdGl0bGUge1xyXG4gIGZvbnQtc2l6ZTogMTRweDtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIG1hcmdpbjogMDtcclxuICBsaW5lLWhlaWdodDogMS40O1xyXG4gIHdvcmQtYnJlYWs6IGJyZWFrLXdvcmQ7XHJcbiAgY29sb3I6ICMzMzM7XHJcbiAgdHJhbnNpdGlvbjogY29sb3IgMC4zcyBlYXNlO1xyXG59XHJcblxyXG4vLyBUYWJsZXQgUmVzcG9uc2l2ZVxyXG5AbWVkaWEgKG1heC13aWR0aDogOTkycHgpIHtcclxuICAuemFrYXQtY2FyZHMtZ3JpZCB7XHJcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgzLCAxZnIpO1xyXG4gICAgZ2FwOiAxNHB4O1xyXG4gIH1cclxuXHJcbiAgLnpha2F0LWNhcmQge1xyXG4gICAgbWF4LXdpZHRoOiAxMjBweDtcclxuICAgIHBhZGRpbmc6IDE4cHggMTJweDtcclxuICB9XHJcblxyXG4gIC5jYXJkLXRpdGxlIHtcclxuICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICB9XHJcbn1cclxuXHJcbi8vIE1vYmlsZSBSZXNwb25zaXZlXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xyXG4gIC5jYXJkcy1jb250YWluZXIge1xyXG4gICAgcGFkZGluZzogMThweCAxMnB4IDI0cHg7XHJcbiAgfVxyXG5cclxuICAuemFrYXQtY2FyZHMtZ3JpZCB7XHJcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgzLCAxZnIpO1xyXG4gICAgZ2FwOiAxMnB4O1xyXG4gIH1cclxuXHJcbiAgLnpha2F0LWNhcmQge1xyXG4gICAgbWF4LXdpZHRoOiAxMDAlO1xyXG4gICAgcGFkZGluZzogMTZweCAxMHB4O1xyXG5cclxuICAgICY6aG92ZXIge1xyXG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTRweCkgc2NhbGUoMS4wMSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuY2FyZC10aXRsZSB7XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbiAgfVxyXG5cclxuICAuY2FyZC1sYWJlbCB7XHJcbiAgICBmb250LXNpemU6IDEwcHg7XHJcbiAgICBwYWRkaW5nOiAzcHggNnB4O1xyXG4gIH1cclxuXHJcbiAgLmZpbHRlci1idG4ge1xyXG4gICAgcGFkZGluZzogOHB4IDE1cHg7XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBTbWFsbCBNb2JpbGVcclxuQG1lZGlhIChtYXgtd2lkdGg6IDQ4MHB4KSB7XG4gIC5jYXJkcy1jb250YWluZXIge1xuICAgIHBhZGRpbmc6IDE0cHggMTBweCBjYWxjKDIwcHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpO1xuICB9XG5cbiAgLnpha2F0LWNhcmRzLWdyaWQge1xuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDIsIG1pbm1heCgwLCAxZnIpKTtcbiAgICBnYXA6IDEwcHg7XG4gIH1cblxuICAuemFrYXQtY2FyZCB7XG4gICAgYXNwZWN0LXJhdGlvOiBhdXRvO1xuICAgIG1pbi1oZWlnaHQ6IDEyMHB4O1xuICAgIHBhZGRpbmc6IDE0cHggMTBweDtcbiAgICBib3JkZXItd2lkdGg6IDJweDtcbiAgfVxuXHJcbiAgLmNhcmQtdGl0bGUge1xyXG4gICAgZm9udC1zaXplOiAxMXB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICB9XHJcblxyXG4gIC5jYXJkLWxhYmVsIHtcclxuICAgIGZvbnQtc2l6ZTogOXB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogNnB4O1xyXG4gICAgcGFkZGluZzogMnB4IDRweDtcclxuICB9XHJcblxyXG4gIC5maWx0ZXItYnRuIHtcbiAgICBwYWRkaW5nOiA3cHggMTNweDtcbiAgICBmb250LXNpemU6IDExcHg7XG4gIH1cbn1cblxyXG4vLyBMYXJnZSBEZXNrdG9wXHJcbkBtZWRpYSAobWluLXdpZHRoOiAxMjAwcHgpIHtcclxuICAuemFrYXQtY2FyZHMtZ3JpZCB7XHJcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgzLCAxZnIpO1xyXG4gICAgZ2FwOiAyMHB4O1xyXG4gICAgbWF4LXdpZHRoOiA5MDBweDtcclxuICAgIG1hcmdpbjogMCBhdXRvO1xyXG4gIH1cclxuXHJcbiAgLnpha2F0LWNhcmQge1xyXG4gICAgbWF4LXdpZHRoOiAxNTBweDtcclxuICAgIHBhZGRpbmc6IDIycHggMTZweDtcclxuICB9XHJcblxyXG4gIC5jYXJkLXRpdGxlIHtcclxuICAgIGZvbnQtc2l6ZTogMTVweDtcclxuICB9XHJcblxyXG4gIC5jYXJkLWxhYmVsIHtcclxuICAgIGZvbnQtc2l6ZTogMTJweDtcclxuICB9XHJcbn1cclxuXHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_kalkulator_kalkulator_module_ts.js.map