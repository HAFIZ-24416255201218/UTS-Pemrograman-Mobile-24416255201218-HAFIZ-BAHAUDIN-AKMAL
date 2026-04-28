"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_belajar_belajar_module_ts"],{

/***/ 4775
/*!*********************************************************!*\
  !*** ./src/app/pages/belajar/belajar-routing.module.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarPageRoutingModule: () => (/* binding */ BelajarPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _belajar_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./belajar.page */ 649);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _belajar_page__WEBPACK_IMPORTED_MODULE_1__.BelajarPage
}];
class BelajarPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: BelajarPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](BelajarPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 8694
/*!*************************************************!*\
  !*** ./src/app/pages/belajar/belajar.module.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarPageModule: () => (/* binding */ BelajarPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _belajar_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./belajar-routing.module */ 4775);
/* harmony import */ var _belajar_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./belajar.page */ 649);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;






class BelajarPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: BelajarPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _belajar_routing_module__WEBPACK_IMPORTED_MODULE_3__.BelajarPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](BelajarPageModule, {
    declarations: [_belajar_page__WEBPACK_IMPORTED_MODULE_4__.BelajarPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _belajar_routing_module__WEBPACK_IMPORTED_MODULE_3__.BelajarPageRoutingModule]
  });
})();

/***/ },

/***/ 649
/*!***********************************************!*\
  !*** ./src/app/pages/belajar/belajar.page.ts ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarPage: () => (/* binding */ BelajarPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;




function BelajarPage_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BelajarPage_div_16_Template_div_click_0_listener() {
      const topik_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.openTopik(topik_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 13)(2, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 16)(5, "h3", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](10, "ion-icon", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const topik_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("name", topik_r2.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](topik_r2.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](topik_r2.description);
  }
}
class BelajarPage {
  constructor(router) {
    this.router = router;
    this.topikBelajar = [{
      id: 1,
      title: 'Pengertian Zakat',
      description: 'Memahami definisi dan makna zakat dalam Islam',
      icon: 'book-outline',
      content: 'Zakat adalah salah satu rukun Islam yang berarti memberikan sebagian harta kepada mereka yang berhak...'
    }, {
      id: 2,
      title: 'Jenis-jenis Zakat',
      description: 'Belajar tentang macam-macam zakat yang wajib dikeluarkan',
      icon: 'apps-outline',
      content: 'Zakat dibagi menjadi zakat fitrah dan zakat maal dengan ketentuan berbeda...'
    }, {
      id: 3,
      title: 'Syarat-syarat Zakat',
      description: 'Kondisi yang harus dipenuhi agar zakat menjadi sah',
      icon: 'checkmark-circle-outline',
      content: 'Zakat memiliki beberapa syarat yang harus terpenuhi untuk berlaku sah menurut hukum Islam...'
    }, {
      id: 4,
      title: 'Nisab dan Haul',
      description: 'Memahami jumlah minimum dan waktu dalam zakat',
      icon: 'calculator-outline',
      content: 'Nisab adalah jumlah minimum harta yang wajib dizakati, sedangkan haul adalah jangka waktu...'
    }, {
      id: 5,
      title: 'Mustahik Zakat',
      description: 'Siapa saja yang berhak menerima zakat',
      icon: 'people-outline',
      content: 'Mustahik adalah pihak-pihak yang berhak menerima zakat sesuai dengan Al-Quran Surah At-Taubah ayat 60...'
    }, {
      id: 6,
      title: 'Hikmah Zakat',
      description: 'Manfaat dan tujuan zakat dalam kehidupan',
      icon: 'heart-outline',
      content: 'Zakat memiliki hikmah dan manfaat yang besar baik dari sisi spiritual maupun sosial...'
    }];
  }
  ngOnInit() {}
  goBack() {
    this.router.navigate(['/home']);
  }
  openTopik(topik) {
    const routes = {
      1: '/belajar-pengertian',
      2: '/belajar-jenis',
      3: '/belajar-syarat',
      4: '/belajar-nisab',
      5: '/belajar-mustahik',
      6: '/belajar-hikmah'
    };
    const route = routes[topik.id];
    if (route) {
      this.router.navigate([route]);
    }
  }
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarPage)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: BelajarPage,
    selectors: [["app-belajar"]],
    standalone: false,
    decls: 17,
    vars: 3,
    consts: [[3, "translucent"], ["color", "success"], ["slot", "start"], ["defaultHref", "/home", "text", ""], [1, "ion-text-center"], [1, "belajar-content", 3, "fullscreen"], [1, "content-container"], [1, "header-image"], ["src", "assets/Belajar.png", "alt", "Belajar"], [1, "header-section"], [1, "topik-list"], ["class", "topik-card", 3, "click", 4, "ngFor", "ngForOf"], [1, "topik-card", 3, "click"], [1, "card-content"], [1, "card-icon"], [3, "name"], [1, "card-text"], [1, "card-title"], [1, "card-description"], [1, "card-arrow"], ["name", "chevron-forward"]],
    template: function BelajarPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Belajar");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "ion-content", 5)(7, "div", 6)(8, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](9, "img", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "div", 9)(11, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12, "Ilmu Tentang Zakat");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "Pelajari berbagai topik seputar zakat dalam Islam");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](16, BelajarPage_div_16_Template, 11, 3, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.topikBelajar);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonBackButton],
    styles: [".content-container[_ngcontent-%COMP%] {\n  padding: 20px 15px calc(40px + env(safe-area-inset-bottom));\n  max-width: 900px;\n  margin: 0 auto;\n  position: relative;\n  z-index: 1;\n  box-sizing: border-box;\n}\n\nion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #070707 0%, #00ddff 50%, #111312 100%) !important;\n  --padding-top: 16px;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\nion-content[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background: radial-gradient(circle, rgba(255, 255, 255, 0.08) 1px, transparent 1px);\n  background-size: 50px 50px;\n  animation: _ngcontent-%COMP%_moveBackground 20s linear infinite;\n  z-index: 0;\n}\n\n@keyframes _ngcontent-%COMP%_moveBackground {\n  0% {\n    transform: translate(0, 0);\n  }\n  100% {\n    transform: translate(50px, 50px);\n  }\n}\n.header-image[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin: 0 auto 22px auto;\n  padding: 14px 12px;\n  animation: _ngcontent-%COMP%_fadeInDown 0.6s ease-out;\n  position: relative;\n  z-index: 1;\n  border-radius: 26px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.08));\n  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.14);\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n  max-width: 260px;\n  width: 100%;\n  left: 50%;\n  transform: translateX(-50%);\n  box-sizing: border-box;\n}\n.header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: min(100%, 240px);\n  height: auto;\n  max-height: 180px;\n  object-fit: contain;\n  object-position: center;\n  margin: 0 auto;\n  padding: 10px;\n  border-radius: 24px;\n  background: linear-gradient(180deg, #ffffff 0%, #f5fcff 100%);\n  box-shadow: 0 14px 32px rgba(0, 221, 255, 0.18);\n  border: 1px solid rgba(0, 221, 255, 0.22);\n  transition: all 0.3s ease;\n}\n.header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:hover {\n  transform: scale(1.015) translateY(-2px);\n  box-shadow: 0 18px 38px rgba(0, 221, 255, 0.24);\n}\n\n@keyframes _ngcontent-%COMP%_fadeInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 32px;\n  padding: 24px 22px;\n  background: linear-gradient(135deg, rgba(10, 108, 141, 0.92), rgba(8, 151, 193, 0.88));\n  border-radius: 24px;\n  border: 1px solid rgba(160, 240, 255, 0.35);\n  animation: _ngcontent-%COMP%_fadeInUp 0.6s ease-out 0.2s both;\n  -webkit-backdrop-filter: blur(18px);\n          backdrop-filter: blur(18px);\n  box-shadow: 0 18px 36px rgba(0, 76, 109, 0.28);\n  position: relative;\n  overflow: hidden;\n  z-index: 1;\n}\n.header-section[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  inset: auto -30px -40px auto;\n  width: 160px;\n  height: 160px;\n  background: radial-gradient(circle, rgba(255, 255, 255, 0.22), transparent 68%);\n  border-radius: 50%;\n}\n.header-section[_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), transparent 55%);\n  pointer-events: none;\n}\n@keyframes _ngcontent-%COMP%_fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 30px;\n  font-weight: 900;\n  color: #ffffff;\n  margin: 0 0 10px 0;\n  letter-spacing: 0.2px;\n  text-shadow: 0 3px 12px rgba(0, 0, 0, 0.28);\n  position: relative;\n  z-index: 1;\n  line-height: 1.25;\n}\n.header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: rgba(245, 252, 255, 0.96);\n  margin: 0;\n  font-weight: 600;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);\n  position: relative;\n  z-index: 1;\n  line-height: 1.6;\n  max-width: 420px;\n  margin-inline: auto;\n}\n\n.topik-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.topik-card[_ngcontent-%COMP%] {\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.97), rgba(247, 252, 253, 0.95));\n  border-radius: 20px;\n  padding: 18px 20px;\n  cursor: pointer;\n  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n  border: 1px solid rgba(181, 234, 242, 0.7);\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  box-shadow: 0 12px 24px rgba(2, 73, 95, 0.14);\n  position: relative;\n  overflow: hidden;\n  animation: _ngcontent-%COMP%_slideInUp 0.5s ease-out forwards;\n  opacity: 0;\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n  z-index: 1;\n}\n.topik-card[_ngcontent-%COMP%]:nth-child(1) {\n  animation-delay: 0.05s;\n}\n.topik-card[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.1s;\n}\n.topik-card[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.15s;\n}\n.topik-card[_ngcontent-%COMP%]:nth-child(4) {\n  animation-delay: 0.2s;\n}\n.topik-card[_ngcontent-%COMP%]:nth-child(5) {\n  animation-delay: 0.25s;\n}\n.topik-card[_ngcontent-%COMP%]:nth-child(6) {\n  animation-delay: 0.3s;\n}\n.topik-card[_ngcontent-%COMP%]:nth-child(7) {\n  animation-delay: 0.35s;\n}\n.topik-card[_ngcontent-%COMP%]:nth-child(8) {\n  animation-delay: 0.4s;\n}\n.topik-card[_ngcontent-%COMP%]:nth-child(9) {\n  animation-delay: 0.45s;\n}\n.topik-card[_ngcontent-%COMP%]:nth-child(10) {\n  animation-delay: 0.5s;\n}\n@keyframes _ngcontent-%COMP%_slideInUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.topik-card[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: -100%;\n  width: 100%;\n  height: 100%;\n  background: linear-gradient(90deg, transparent, rgba(15, 121, 56, 0.08), transparent);\n  transition: left 0.6s ease;\n}\n.topik-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 16px 30px rgba(2, 102, 135, 0.2);\n  border-color: rgba(0, 187, 212, 0.35);\n  background: rgba(255, 255, 255, 0.99);\n}\n.topik-card[_ngcontent-%COMP%]:hover::before {\n  left: 100%;\n}\n.topik-card[_ngcontent-%COMP%]:hover   .card-icon[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #0f7938, #1a9a4d);\n  color: white;\n  transform: scale(1.08);\n}\n.topik-card[_ngcontent-%COMP%]:hover   .card-arrow[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  transform: translateX(6px);\n  color: #0f7938;\n}\n.topik-card[_ngcontent-%COMP%]:active {\n  transform: translateY(-2px);\n}\n.topik-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex: 1;\n  position: relative;\n  z-index: 1;\n  min-width: 0;\n}\n.topik-card[_ngcontent-%COMP%]   .card-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n\n.card-icon[_ngcontent-%COMP%] {\n  min-width: 52px;\n  width: 52px;\n  height: 52px;\n  background: linear-gradient(135deg, #1f8f35 0%, #2fb64c 100%);\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  box-shadow: 0 8px 16px rgba(31, 143, 53, 0.22);\n}\n.card-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: #ffffff;\n}\n\n.card-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: #0d5a2f;\n  margin: 0 0 5px 0;\n  letter-spacing: 0.2px;\n  line-height: 1.35;\n}\n\n.card-description[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #5d6f75;\n  margin: 0;\n  line-height: 1.5;\n  font-weight: 600;\n  letter-spacing: 0.1px;\n}\n\n.card-arrow[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 28px;\n  color: #1f8f35;\n  flex-shrink: 0;\n  transition: all 0.3s ease;\n}\n.card-arrow[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  transition: transform 0.3s ease;\n}\n\n@media (max-width: 576px) {\n  .content-container[_ngcontent-%COMP%] {\n    padding: 15px 12px calc(25px + env(safe-area-inset-bottom));\n  }\n  .header-image[_ngcontent-%COMP%] {\n    margin: 0 0 16px 0;\n    padding: 16px 12px;\n  }\n  .header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: min(100%, 250px);\n    padding: 8px;\n  }\n  .header-section[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n    padding: 20px 16px;\n  }\n  .header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n  .topik-card[_ngcontent-%COMP%] {\n    padding: 15px 14px;\n    gap: 12px;\n    align-items: flex-start;\n    border-radius: 18px;\n  }\n  .topik-card[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%] {\n    gap: 12px;\n    align-items: flex-start;\n  }\n  .card-icon[_ngcontent-%COMP%] {\n    min-width: 44px;\n    width: 44px;\n    height: 44px;\n    border-radius: 12px;\n  }\n  .card-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .card-title[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .card-description[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .card-arrow[_ngcontent-%COMP%] {\n    min-width: 22px;\n    padding-top: 2px;\n  }\n}\n@media (min-width: 577px) and (max-width: 768px) {\n  .topik-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (min-width: 769px) {\n  .content-container[_ngcontent-%COMP%] {\n    max-width: 800px;\n    margin: 0 auto;\n  }\n  .topik-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n  .topik-card[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvYmVsYWphci9iZWxhamFyLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQTtFQUNFLDJEQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0Esc0JBQUE7QUFBRjs7QUFHQTtFQUNFLHVGQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFBRjtBQUdFO0VBQ0UsV0FBQTtFQUNBLGtCQUFBO0VBQ0EsU0FBQTtFQUNBLFVBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLG1GQUFBO0VBQ0EsMEJBQUE7RUFDQSw2Q0FBQTtFQUNBLFVBQUE7QUFESjs7QUFLQTtFQUNFO0lBQ0UsMEJBQUE7RUFGRjtFQUlBO0lBQ0UsZ0NBQUE7RUFGRjtBQUNGO0FBS0E7RUFDRSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSxtQkFBQTtFQUNBLHdCQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQ0FBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtFQUNBLG1CQUFBO0VBQ0Esd0ZBQUE7RUFDQSwyQ0FBQTtFQUNBLG1DQUFBO1VBQUEsMkJBQUE7RUFDQSxnQkFBQTtFQUNBLFdBQUE7RUFDQSxTQUFBO0VBQ0EsMkJBQUE7RUFDQSxzQkFBQTtBQUhGO0FBS0U7RUFDRSx1QkFBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxjQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsNkRBQUE7RUFDQSwrQ0FBQTtFQUNBLHlDQUFBO0VBQ0EseUJBQUE7QUFISjtBQUtJO0VBQ0Usd0NBQUE7RUFDQSwrQ0FBQTtBQUhOOztBQVFBO0VBQ0U7SUFDRSxVQUFBO0lBQ0EsNEJBQUE7RUFMRjtFQU9BO0lBQ0UsVUFBQTtJQUNBLHdCQUFBO0VBTEY7QUFDRjtBQVFBO0VBQ0Usa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0Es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QUFBO0VBQ0EseUJBQUE7QUFHRjtBQURFO0VBQ0UsZUFBQTtFQUNBLCtCQUFBO0FBR0o7O0FBQ0E7RUFDRTtJQUNFLDJEQUFBO0VBRUY7RUFDQTtJQUNFLGtCQUFBO0lBQ0Esa0JBQUE7RUFDRjtFQUNFO0lBQ0UsdUJBQUE7SUFDQSxZQUFBO0VBQ0o7RUFHQTtJQUNFLG1CQUFBO0lBQ0Esa0JBQUE7RUFERjtFQUdFO0lBQ0UsZUFBQTtFQURKO0VBSUU7SUFDRSxlQUFBO0VBRko7RUFNQTtJQUNFLGtCQUFBO0lBQ0EsU0FBQTtJQUNBLHVCQUFBO0lBQ0EsbUJBQUE7RUFKRjtFQU9BO0lBQ0UsU0FBQTtJQUNBLHVCQUFBO0VBTEY7RUFRQTtJQUNFLGVBQUE7SUFDQSxXQUFBO0lBQ0EsWUFBQTtJQUNBLG1CQUFBO0VBTkY7RUFRRTtJQUNFLGVBQUE7RUFOSjtFQVVBO0lBQ0UsZUFBQTtFQVJGO0VBV0E7SUFDRSxlQUFBO0VBVEY7RUFZQTtJQUNFLGVBQUE7SUFDQSxnQkFBQTtFQVZGO0FBQ0Y7QUFhQTtFQUNFO0lBQ0UsMEJBQUE7RUFYRjtBQUNGO0FBY0E7RUFDRTtJQUNFLGdCQUFBO0lBQ0EsY0FBQTtFQVpGO0VBZUE7SUFDRSwwQkFBQTtJQUNBLFNBQUE7RUFiRjtFQWdCQTtJQUNFLGFBQUE7RUFkRjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiXG4uY29udGVudC1jb250YWluZXIge1xuICBwYWRkaW5nOiAyMHB4IDE1cHggY2FsYyg0MHB4ICsgZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pKTtcbiAgbWF4LXdpZHRoOiA5MDBweDtcbiAgbWFyZ2luOiAwIGF1dG87XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgei1pbmRleDogMTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbn1cblxuaW9uLWNvbnRlbnQge1xuICAtLWJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwNzA3MDcgMCUsICMwMGRkZmYgNTAlLCAjMTExMzEyIDEwMCUpICFpbXBvcnRhbnQ7XG4gIC0tcGFkZGluZy10b3A6IDE2cHg7XG4gIC0tcGFkZGluZy1ib3R0b206IDA7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcblxuICAvLyBBbmltYXRlZCBiYWNrZ3JvdW5kXG4gICY6OmJlZm9yZSB7XG4gICAgY29udGVudDogJyc7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogLTUwJTtcbiAgICBsZWZ0OiAtNTAlO1xuICAgIHdpZHRoOiAyMDAlO1xuICAgIGhlaWdodDogMjAwJTtcbiAgICBiYWNrZ3JvdW5kOiByYWRpYWwtZ3JhZGllbnQoY2lyY2xlLCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpIDFweCwgdHJhbnNwYXJlbnQgMXB4KTtcbiAgICBiYWNrZ3JvdW5kLXNpemU6IDUwcHggNTBweDtcbiAgICBhbmltYXRpb246IG1vdmVCYWNrZ3JvdW5kIDIwcyBsaW5lYXIgaW5maW5pdGU7XG4gICAgei1pbmRleDogMDtcbiAgfVxufVxuXG5Aa2V5ZnJhbWVzIG1vdmVCYWNrZ3JvdW5kIHtcbiAgMCUge1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIDApO1xuICB9XG4gIDEwMCUge1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDUwcHgsIDUwcHgpO1xuICB9XG59XG5cbi5oZWFkZXItaW1hZ2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWFyZ2luOiAwIGF1dG8gMjJweCBhdXRvO1xuICBwYWRkaW5nOiAxNHB4IDEycHg7XG4gIGFuaW1hdGlvbjogZmFkZUluRG93biAwLjZzIGVhc2Utb3V0O1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIHotaW5kZXg6IDE7XG4gIGJvcmRlci1yYWRpdXM6IDI2cHg7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4yKSwgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KSk7XG4gIGJveC1zaGFkb3c6IDAgMThweCA0MHB4IHJnYmEoMCwgMCwgMCwgMC4xNCk7XG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMHB4KTtcbiAgbWF4LXdpZHRoOiAyNjBweDtcbiAgd2lkdGg6IDEwMCU7XG4gIGxlZnQ6IDUwJTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKC01MCUpO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBcbiAgaW1nIHtcbiAgICB3aWR0aDogbWluKDEwMCUsIDI0MHB4KTtcbiAgICBoZWlnaHQ6IGF1dG87XG4gICAgbWF4LWhlaWdodDogMTgwcHg7XG4gICAgb2JqZWN0LWZpdDogY29udGFpbjtcbiAgICBvYmplY3QtcG9zaXRpb246IGNlbnRlcjtcbiAgICBtYXJnaW46IDAgYXV0bztcbiAgICBwYWRkaW5nOiAxMHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDI0cHg7XG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgI2ZmZmZmZiAwJSwgI2Y1ZmNmZiAxMDAlKTtcbiAgICBib3gtc2hhZG93OiAwIDE0cHggMzJweCByZ2JhKDAsIDIyMSwgMjU1LCAwLjE4KTtcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDAsIDIyMSwgMjU1LCAwLjIyKTtcbiAgICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xuXG4gICAgJjpob3ZlciB7XG4gICAgICB0cmFuc2Zvcm06IHNjYWxlKDEuMDE1KSB0cmFuc2xhdGVZKC0ycHgpO1xuICAgICAgYm94LXNoYWRvdzogMCAxOHB4IDM4cHggcmdiYSgwLCAyMjEsIDI1NSwgMC4yNCk7XG4gICAgfVxuICB9XG59XG5cbkBrZXlmcmFtZXMgZmFkZUluRG93biB7XG4gIGZyb20ge1xuICAgIG9wYWNpdHk6IDA7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0yMHB4KTtcbiAgfVxuICB0byB7XG4gICAgb3BhY2l0eTogMTtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XG4gIH1cbn1cblxuLmhlYWRlci1zZWN0aW9uIHtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBtYXJnaW4tYm90dG9tOiAzMnB4O1xuICBwYWRkaW5nOiAyNHB4IDIycHg7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMTAsIDEwOCwgMTQxLCAwLjkyKSwgcmdiYSg4LCAxNTEsIDE5MywgMC44OCkpO1xuICBib3JkZXItcmFkaXVzOiAyNHB4O1xuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDE2MCwgMjQwLCAyNTUsIDAuMzUpO1xuICBhbmltYXRpb246IGZhZGVJblVwIDAuNnMgZWFzZS1vdXQgMC4ycyBib3RoO1xuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMThweCk7XG4gIGJveC1zaGFkb3c6IDAgMThweCAzNnB4IHJnYmEoMCwgNzYsIDEwOSwgMC4yOCk7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgei1pbmRleDogMTtcblxuICAmOjpiZWZvcmUge1xuICAgIGNvbnRlbnQ6ICcnO1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBpbnNldDogYXV0byAtMzBweCAtNDBweCBhdXRvO1xuICAgIHdpZHRoOiAxNjBweDtcbiAgICBoZWlnaHQ6IDE2MHB4O1xuICAgIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudChjaXJjbGUsIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4yMiksIHRyYW5zcGFyZW50IDY4JSk7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICB9XG5cbiAgJjo6YWZ0ZXIge1xuICAgIGNvbnRlbnQ6ICcnO1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBpbnNldDogMDtcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpLCB0cmFuc3BhcmVudCA1NSUpO1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICB9XG5cbiAgQGtleWZyYW1lcyBmYWRlSW5VcCB7XG4gICAgZnJvbSB7XG4gICAgICBvcGFjaXR5OiAwO1xuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDIwcHgpO1xuICAgIH1cbiAgICB0byB7XG4gICAgICBvcGFjaXR5OiAxO1xuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xuICAgIH1cbiAgfVxuXG4gIGgyIHtcbiAgICBmb250LXNpemU6IDMwcHg7XG4gICAgZm9udC13ZWlnaHQ6IDkwMDtcbiAgICBjb2xvcjogI2ZmZmZmZjtcbiAgICBtYXJnaW46IDAgMCAxMHB4IDA7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMnB4O1xuICAgIHRleHQtc2hhZG93OiAwIDNweCAxMnB4IHJnYmEoMCwgMCwgMCwgMC4yOCk7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIHotaW5kZXg6IDE7XG4gICAgbGluZS1oZWlnaHQ6IDEuMjU7XG4gIH1cblxuICBwIHtcbiAgICBmb250LXNpemU6IDE1cHg7XG4gICAgY29sb3I6IHJnYmEoMjQ1LCAyNTIsIDI1NSwgMC45Nik7XG4gICAgbWFyZ2luOiAwO1xuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgdGV4dC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDAsIDAsIDAsIDAuMjIpO1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICB6LWluZGV4OiAxO1xuICAgIGxpbmUtaGVpZ2h0OiAxLjY7XG4gICAgbWF4LXdpZHRoOiA0MjBweDtcbiAgICBtYXJnaW4taW5saW5lOiBhdXRvO1xuICB9XG59XG5cbi50b3Bpay1saXN0IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZ2FwOiAxNnB4O1xufVxuXG4udG9waWstY2FyZCB7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC45NyksIHJnYmEoMjQ3LCAyNTIsIDI1MywgMC45NSkpO1xuICBib3JkZXItcmFkaXVzOiAyMHB4O1xuICBwYWRkaW5nOiAxOHB4IDIwcHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdHJhbnNpdGlvbjogYWxsIDAuNHMgY3ViaWMtYmV6aWVyKDAuMzQsIDEuNTYsIDAuNjQsIDEpO1xuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDE4MSwgMjM0LCAyNDIsIDAuNyk7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogMTZweDtcbiAgYm94LXNoYWRvdzogMCAxMnB4IDI0cHggcmdiYSgyLCA3MywgOTUsIDAuMTQpO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIGFuaW1hdGlvbjogc2xpZGVJblVwIDAuNXMgZWFzZS1vdXQgZm9yd2FyZHM7XG4gIG9wYWNpdHk6IDA7XG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMHB4KTtcbiAgei1pbmRleDogMTtcblxuICBAZm9yICRpIGZyb20gMSB0aHJvdWdoIDEwIHtcbiAgICAmOm50aC1jaGlsZCgjeyRpfSkge1xuICAgICAgYW5pbWF0aW9uLWRlbGF5OiAkaSAqIDAuMDVzO1xuICAgIH1cbiAgfVxuXG4gIEBrZXlmcmFtZXMgc2xpZGVJblVwIHtcbiAgICBmcm9tIHtcbiAgICAgIG9wYWNpdHk6IDA7XG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMjBweCk7XG4gICAgfVxuICAgIHRvIHtcbiAgICAgIG9wYWNpdHk6IDE7XG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XG4gICAgfVxuICB9XG5cbiAgJjo6YmVmb3JlIHtcbiAgICBjb250ZW50OiAnJztcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAwO1xuICAgIGxlZnQ6IC0xMDAlO1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGhlaWdodDogMTAwJTtcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHRyYW5zcGFyZW50LCByZ2JhKDE1LCAxMjEsIDU2LCAwLjA4KSwgdHJhbnNwYXJlbnQpO1xuICAgIHRyYW5zaXRpb246IGxlZnQgMC42cyBlYXNlO1xuICB9XG5cbiAgJjpob3ZlciB7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC00cHgpO1xuICAgIGJveC1zaGFkb3c6IDAgMTZweCAzMHB4IHJnYmEoMiwgMTAyLCAxMzUsIDAuMik7XG4gICAgYm9yZGVyLWNvbG9yOiByZ2JhKDAsIDE4NywgMjEyLCAwLjM1KTtcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTkpO1xuXG4gICAgJjo6YmVmb3JlIHtcbiAgICAgIGxlZnQ6IDEwMCU7XG4gICAgfVxuXG4gICAgLmNhcmQtaWNvbiB7XG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMGY3OTM4LCAjMWE5YTRkKTtcbiAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgIHRyYW5zZm9ybTogc2NhbGUoMS4wOCk7XG4gICAgfVxuXG4gICAgLmNhcmQtYXJyb3cgaW9uLWljb24ge1xuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDZweCk7XG4gICAgICBjb2xvcjogIzBmNzkzODtcbiAgICB9XG4gIH1cblxuICAmOmFjdGl2ZSB7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xuICB9XG5cbiAgLmNhcmQtY29udGVudCB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGdhcDogMTZweDtcbiAgICBmbGV4OiAxO1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICB6LWluZGV4OiAxO1xuICAgIG1pbi13aWR0aDogMDtcbiAgfVxuXG4gIC5jYXJkLXRleHQge1xuICAgIGZsZXg6IDE7XG4gICAgbWluLXdpZHRoOiAwO1xuICB9XG59XG5cbi5jYXJkLWljb24ge1xuICBtaW4td2lkdGg6IDUycHg7XG4gIHdpZHRoOiA1MnB4O1xuICBoZWlnaHQ6IDUycHg7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxZjhmMzUgMCUsICMyZmI2NGMgMTAwJSk7XG4gIGJvcmRlci1yYWRpdXM6IDE0cHg7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBmbGV4LXNocmluazogMDtcbiAgYm94LXNoYWRvdzogMCA4cHggMTZweCByZ2JhKDMxLCAxNDMsIDUzLCAwLjIyKTtcblxuICBpb24taWNvbiB7XG4gICAgZm9udC1zaXplOiAyOHB4O1xuICAgIGNvbG9yOiAjZmZmZmZmO1xuICB9XG59XG5cbi5jYXJkLXRpdGxlIHtcbiAgZm9udC1zaXplOiAxNnB4O1xuICBmb250LXdlaWdodDogODAwO1xuICBjb2xvcjogIzBkNWEyZjtcbiAgbWFyZ2luOiAwIDAgNXB4IDA7XG4gIGxldHRlci1zcGFjaW5nOiAwLjJweDtcbiAgbGluZS1oZWlnaHQ6IDEuMzU7XG59XG5cbi5jYXJkLWRlc2NyaXB0aW9uIHtcbiAgZm9udC1zaXplOiAxM3B4O1xuICBjb2xvcjogIzVkNmY3NTtcbiAgbWFyZ2luOiAwO1xuICBsaW5lLWhlaWdodDogMS41O1xuICBmb250LXdlaWdodDogNjAwO1xuICBsZXR0ZXItc3BhY2luZzogMC4xcHg7XG59XG5cbi5jYXJkLWFycm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIG1pbi13aWR0aDogMjhweDtcbiAgY29sb3I6ICMxZjhmMzU7XG4gIGZsZXgtc2hyaW5rOiAwO1xuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xuXG4gIGlvbi1pY29uIHtcbiAgICBmb250LXNpemU6IDIycHg7XG4gICAgdHJhbnNpdGlvbjogdHJhbnNmb3JtIDAuM3MgZWFzZTtcbiAgfVxufVxuXG5AbWVkaWEgKG1heC13aWR0aDogNTc2cHgpIHtcbiAgLmNvbnRlbnQtY29udGFpbmVyIHtcbiAgICBwYWRkaW5nOiAxNXB4IDEycHggY2FsYygyNXB4ICsgZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pKTtcbiAgfVxuXG4gIC5oZWFkZXItaW1hZ2Uge1xuICAgIG1hcmdpbjogMCAwIDE2cHggMDtcbiAgICBwYWRkaW5nOiAxNnB4IDEycHg7XG5cbiAgICBpbWcge1xuICAgICAgd2lkdGg6IG1pbigxMDAlLCAyNTBweCk7XG4gICAgICBwYWRkaW5nOiA4cHg7XG4gICAgfVxuICB9XG5cbiAgLmhlYWRlci1zZWN0aW9uIHtcbiAgICBtYXJnaW4tYm90dG9tOiAyMHB4O1xuICAgIHBhZGRpbmc6IDIwcHggMTZweDtcblxuICAgIGgyIHtcbiAgICAgIGZvbnQtc2l6ZTogMjRweDtcbiAgICB9XG5cbiAgICBwIHtcbiAgICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICB9XG4gIH1cblxuICAudG9waWstY2FyZCB7XG4gICAgcGFkZGluZzogMTVweCAxNHB4O1xuICAgIGdhcDogMTJweDtcbiAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgICBib3JkZXItcmFkaXVzOiAxOHB4O1xuICB9XG5cbiAgLnRvcGlrLWNhcmQgLmNhcmQtY29udGVudCB7XG4gICAgZ2FwOiAxMnB4O1xuICAgIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xuICB9XG5cbiAgLmNhcmQtaWNvbiB7XG4gICAgbWluLXdpZHRoOiA0NHB4O1xuICAgIHdpZHRoOiA0NHB4O1xuICAgIGhlaWdodDogNDRweDtcbiAgICBib3JkZXItcmFkaXVzOiAxMnB4O1xuXG4gICAgaW9uLWljb24ge1xuICAgICAgZm9udC1zaXplOiAyNHB4O1xuICAgIH1cbiAgfVxuXG4gIC5jYXJkLXRpdGxlIHtcbiAgICBmb250LXNpemU6IDE0cHg7XG4gIH1cblxuICAuY2FyZC1kZXNjcmlwdGlvbiB7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICB9XG5cbiAgLmNhcmQtYXJyb3cge1xuICAgIG1pbi13aWR0aDogMjJweDtcbiAgICBwYWRkaW5nLXRvcDogMnB4O1xuICB9XG59XG5cbkBtZWRpYSAobWluLXdpZHRoOiA1NzdweCkgYW5kIChtYXgtd2lkdGg6IDc2OHB4KSB7XG4gIC50b3Bpay1ncmlkIHtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjtcbiAgfVxufVxuXG5AbWVkaWEgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgLmNvbnRlbnQtY29udGFpbmVyIHtcbiAgICBtYXgtd2lkdGg6IDgwMHB4O1xuICAgIG1hcmdpbjogMCBhdXRvO1xuICB9XG5cbiAgLnRvcGlrLWdyaWQge1xuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyO1xuICAgIGdhcDogMTZweDtcbiAgfVxuXG4gIC50b3Bpay1jYXJkIHtcbiAgICBwYWRkaW5nOiAyMHB4O1xuICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_belajar_belajar_module_ts.js.map