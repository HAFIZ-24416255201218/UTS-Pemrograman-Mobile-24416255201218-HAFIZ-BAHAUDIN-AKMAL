"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_home_home_module_ts"],{

/***/ 630
/*!*********************************************!*\
  !*** ./src/app/home/home-routing.module.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HomePageRoutingModule: () => (/* binding */ HomePageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _home_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home.page */ 1624);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _home_page__WEBPACK_IMPORTED_MODULE_1__.HomePage
}];
class HomePageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function HomePageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || HomePageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: HomePageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](HomePageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 5055
/*!*************************************!*\
  !*** ./src/app/home/home.module.ts ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HomePageModule: () => (/* binding */ HomePageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _home_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./home.page */ 1624);
/* harmony import */ var _home_routing_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./home-routing.module */ 630);
/* harmony import */ var _shared_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../shared/shared.module */ 3887);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;







class HomePageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function HomePageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || HomePageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineNgModule"]({
    type: HomePageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_1__.IonicModule, _home_routing_module__WEBPACK_IMPORTED_MODULE_4__.HomePageRoutingModule, _shared_shared_module__WEBPACK_IMPORTED_MODULE_5__.SharedModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsetNgModuleScope"](HomePageModule, {
    declarations: [_home_page__WEBPACK_IMPORTED_MODULE_3__.HomePage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_1__.IonicModule, _home_routing_module__WEBPACK_IMPORTED_MODULE_4__.HomePageRoutingModule, _shared_shared_module__WEBPACK_IMPORTED_MODULE_5__.SharedModule]
  });
})();

/***/ },

/***/ 1624
/*!***********************************!*\
  !*** ./src/app/home/home.page.ts ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HomePage: () => (/* binding */ HomePage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;




function HomePage_ion_col_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-col", 29)(1, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function HomePage_ion_col_29_Template_div_click_1_listener() {
      const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.goTo(item_r2.route));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "div", 31)(3, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](4, "img", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 34)(6, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](11, "ion-icon", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const i_r4 = ctx.index;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵstyleProp"]("animation-delay", i_r4 * 0.08 + "s");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("src", item_r2.icon, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeUrl"])("alt", item_r2.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](item_r2.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](item_r2.subtitle);
  }
}
class HomePage {
  constructor(router) {
    this.router = router;
    // 🔥 DATA MENU
    this.menu = [{
      title: 'ZAKAT',
      subtitle: 'Hitung zakat.',
      icon: 'assets/zakat.png',
      route: '/kalkulator'
    }, {
      title: 'BELAJAR',
      subtitle: 'Ilmu zakat.',
      icon: 'assets/Belajar.png',
      route: '/belajar'
    }, {
      title: 'TATA CARA',
      subtitle: 'Melakukan zakat.',
      icon: 'assets/TATACARA.png',
      route: '/tata-cara'
    }, {
      title: 'DALIL',
      subtitle: 'Zakat',
      icon: 'assets/dalil.png',
      route: '/dalil'
    }, {
      title: 'CATATAN',
      subtitle: 'Daftar transaksi.',
      icon: 'assets/Laporan.png',
      route: '/laporan'
    }, {
      title: 'Pengaturan',
      subtitle: 'Aplikasi.',
      icon: 'assets/Pengaturan.png',
      route: '/settings'
    }];
  } // inject router
  // 🔥 FUNCTION NAVIGASI
  goTo(path) {
    this.router.navigate([path]);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function HomePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || HomePage)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: HomePage,
    selectors: [["app-home"]],
    standalone: false,
    decls: 49,
    vars: 3,
    consts: [[3, "translucent"], ["color", "success", 1, "premium-toolbar"], [1, "ion-text-center", "toolbar-title"], [1, "header-content"], [1, "home-content", 3, "fullscreen"], [1, "greeting-banner"], [1, "banner-content"], [1, "logo-greeting"], ["viewBox", "0 0 100 100", 1, "greeting-logo"], ["d", "M 20 50 Q 25 30 40 30 Q 35 50 40 70 Q 25 70 20 50", "fill", "#1a9a4d", "opacity", "0.8"], ["d", "M 45 35 L 55 35 Q 58 35 58 38 L 58 62 Q 58 65 55 65 L 45 65 Q 42 65 42 62 L 42 38 Q 42 35 45 35", "fill", "#0f7938", "stroke", "#063418", "stroke-width", "1.5"], ["x1", "50", "y1", "35", "x2", "50", "y2", "65", "stroke", "#063418", "stroke-width", "1"], ["cx", "58", "cy", "32", "r", "3", "fill", "#1a9a4d"], ["cx", "65", "cy", "28", "r", "2.5", "fill", "#0f7938", "opacity", "0.7"], ["cx", "62", "cy", "22", "r", "2", "fill", "#1a9a4d", "opacity", "0.6"], ["d", "M 70 50 Q 75 45 78 50 Q 75 55 70 55 Q 72 52.5 70 50", "fill", "#1a9a4d"], ["d", "M 68 58 Q 72 52 76 58 Q 72 62 68 60", "fill", "#0f7938", "opacity", "0.8"], [1, "greeting-text"], [1, "menu-wrapper"], [1, "menu-grid"], ["size", "12", "sizeSm", "6", "sizeMd", "6", "sizeLg", "4", 4, "ngFor", "ngForOf"], [1, "app-footer"], [1, "footer-content"], [1, "footer-section"], [1, "footer-divider"], [1, "footer-link"], ["name", "mail-outline"], ["name", "globe-outline"], [1, "footer-bottom"], ["size", "12", "sizeSm", "6", "sizeMd", "6", "sizeLg", "4"], [1, "menu-card", 3, "click"], [1, "card-header"], [1, "icon-wrapper"], [1, "menu-icon", 3, "src", "alt"], [1, "card-body"], [1, "card-footer"], ["name", "arrow-forward-outline"]],
    template: function HomePage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-title", 2)(3, "div", 3)(4, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "ZAKAT PINTAR");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "small");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "www.zakatpintar.com");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "ion-content", 4)(9, "div", 5)(10, "div", 6)(11, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnamespaceSVG"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "svg", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](13, "path", 9)(14, "path", 10)(15, "line", 11)(16, "circle", 12)(17, "circle", 13)(18, "circle", 14)(19, "path", 15)(20, "path", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnamespaceHTML"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "div", 17)(22, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](23, "Assalamu'alaikum");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](24, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](25, "Selamat datang di ZakatPintar");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](26, "div", 18)(27, "ion-grid", 19)(28, "ion-row");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](29, HomePage_ion_col_29_Template, 12, 6, "ion-col", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](30, "div", 21)(31, "div", 22)(32, "div", 23)(33, "h3");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](34, "ZakatPintar");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](35, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](36, "Aplikasi Kalkulator Zakat Terpercaya");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](37, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](38, "div", 23)(39, "p", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](40, "ion-icon", 26);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](41, " www.rawrudin1@gmail.com ");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](42, "p", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](43, "ion-icon", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](44, " www.zakatpintar.com ");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](45, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](46, "div", 28)(47, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](48, "\u00A9 2026 ZakatPintar. All rights reserved.");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](21);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.menu);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonGrid, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonToolbar],
    styles: ["[_nghost-%COMP%] {\n  --ion-safe-area-bottom: 0;\n}\n\nion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #070707 0%, #00ddff 50%, #111312 100%) !important;\n  --padding-top: 16px;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\nion-content[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background: radial-gradient(circle, rgba(237, 160, 160, 0.1) 1px, transparent 1px);\n  background-size: 50px 50px;\n  animation: _ngcontent-%COMP%_moveBackground 20s linear infinite;\n  z-index: 0;\n}\n\n@keyframes _ngcontent-%COMP%_moveBackground {\n  0% {\n    transform: translate(0, 0);\n  }\n  100% {\n    transform: translate(50px, 50px);\n  }\n}\n.premium-toolbar[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #0c311a 0%, #0d3d20 100%);\n  box-shadow: 0 6px 16px rgba(15, 121, 56, 0.3);\n}\n\n.toolbar-title[_ngcontent-%COMP%] {\n  padding: 8px 0;\n}\n\n.header-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 2px;\n}\n.header-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 24px;\n  font-weight: 800;\n  letter-spacing: 1.5px;\n  color: white;\n}\n.header-content[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  opacity: 0.95;\n  letter-spacing: 0.5px;\n  color: rgba(255, 255, 255, 0.9);\n}\n\n.greeting-banner[_ngcontent-%COMP%] {\n  padding: calc(78px + env(safe-area-inset-top)) 20px 20px;\n  background: transparent;\n  position: relative;\n  z-index: 1;\n  box-sizing: border-box;\n}\n\n.banner-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  background: rgba(255, 255, 255, 0.96);\n  padding: 18px 20px;\n  border-radius: 16px;\n  border-left: 5px solid #063418;\n  box-shadow: 0 12px 32px rgba(15, 121, 56, 0.25);\n  animation: _ngcontent-%COMP%_slideInDown 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n\n.logo-greeting[_ngcontent-%COMP%] {\n  min-width: 65px;\n  width: 65px;\n  height: 65px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(15, 121, 56, 0.08);\n  border-radius: 14px;\n  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  box-shadow: 0 4px 12px rgba(15, 121, 56, 0.1);\n}\n\n.greeting-logo[_ngcontent-%COMP%] {\n  width: 55px;\n  height: 55px;\n  flex-shrink: 0;\n  transition: all 0.3s ease;\n}\n\n.banner-content[_ngcontent-%COMP%]:hover   .logo-greeting[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(15, 121, 56, 0.15), rgba(26, 154, 77, 0.12));\n  transform: scale(1.08);\n  box-shadow: 0 6px 16px rgba(15, 121, 56, 0.2);\n}\n\n.banner-content[_ngcontent-%COMP%]:hover   .greeting-logo[_ngcontent-%COMP%] {\n  transform: scale(1.05);\n}\n\n.greeting-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.greeting-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 4px 0;\n  font-size: 18px;\n  font-weight: 700;\n  color: #072814;\n  letter-spacing: 0.3px;\n}\n.greeting-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: #666;\n  opacity: 0.85;\n  line-height: 1.5;\n}\n\n.menu-wrapper[_ngcontent-%COMP%] {\n  padding: 0 8px calc(20px + env(safe-area-inset-bottom));\n  position: relative;\n  z-index: 1;\n  box-sizing: border-box;\n}\n\n.menu-grid[_ngcontent-%COMP%] {\n  padding: 0;\n}\n\n.menu-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin: 12px 5px;\n  overflow: hidden;\n  border-radius: 22px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(247, 252, 253, 0.96));\n  cursor: pointer;\n  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n  box-shadow: 0 12px 24px rgba(2, 73, 95, 0.14);\n  animation: _ngcontent-%COMP%_fadeInUp 0.6s ease-out backwards;\n  position: relative;\n  min-height: 250px;\n  border: 1px solid rgba(181, 234, 242, 0.7);\n}\n.menu-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-12px) scale(1.02);\n  box-shadow: 0 18px 34px rgba(2, 102, 135, 0.2);\n}\n.menu-card[_ngcontent-%COMP%]:hover   .card-header[_ngcontent-%COMP%] {\n  background: linear-gradient(180deg, #f4fbf6 0%, #edf8f1 100%);\n}\n.menu-card[_ngcontent-%COMP%]:hover   .menu-icon[_ngcontent-%COMP%] {\n  transform: scale(1.06);\n}\n.menu-card[_ngcontent-%COMP%]:hover   .card-footer[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: translateX(0);\n}\n.menu-card[_ngcontent-%COMP%]:hover   h2[_ngcontent-%COMP%] {\n  color: #0f7938;\n}\n.menu-card[_ngcontent-%COMP%]:active {\n  transform: translateY(-6px);\n}\n\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 28px 18px 20px;\n  min-height: 132px;\n  background: linear-gradient(180deg, #fbfefb 0%, #f2f8f3 100%);\n  transition: all 0.3s ease;\n  position: relative;\n}\n.card-header[_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 1px;\n  background: linear-gradient(90deg, transparent, rgba(15, 121, 56, 0.08), transparent);\n}\n\n.icon-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 102px;\n  height: 102px;\n  padding: 14px;\n  background: linear-gradient(180deg, rgba(223, 244, 229, 0.96), rgba(214, 238, 221, 0.82));\n  border-radius: 18px;\n  transition: all 0.3s ease;\n  position: relative;\n  box-shadow: 0 10px 20px rgba(31, 143, 53, 0.16);\n  border: 1px solid rgba(31, 143, 53, 0.08);\n  overflow: hidden;\n}\n.icon-wrapper[_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  border-radius: 16px;\n  background: radial-gradient(circle at top-left, rgba(255, 255, 255, 0.4), transparent);\n}\n\n.menu-icon[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  max-width: 72px;\n  max-height: 72px;\n  object-fit: contain;\n  object-position: center;\n  transition: all 0.3s ease;\n  z-index: 1;\n  margin: auto;\n  display: block;\n  filter: none;\n}\n\n.card-body[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  padding: 15px 18px;\n  text-align: center;\n  min-width: 0;\n  gap: 4px;\n}\n.card-body[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 800;\n  margin: 0;\n  color: #243139;\n  letter-spacing: 0.2px;\n  line-height: 1.3;\n  transition: color 0.3s ease;\n}\n.card-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #77878d;\n  margin: 0;\n  line-height: 1.5;\n  font-weight: 600;\n}\n\n.card-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 12px 0 12px 0;\n  background: rgba(15, 121, 56, 0.03);\n  color: #27a34a;\n  font-size: 20px;\n  opacity: 0.75;\n  transform: translateX(-10px);\n  transition: all 0.3s ease;\n  border-top: 1px solid rgba(15, 121, 56, 0.1);\n}\n\n.app-footer[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #0f7938 0%, #1a9a4d 100%);\n  color: white;\n  padding: 30px 20px 20px;\n  margin-top: 30px;\n  box-shadow: 0 -4px 16px rgba(15, 121, 56, 0.25);\n  position: relative;\n  z-index: 1;\n}\n\n.footer-content[_ngcontent-%COMP%] {\n  max-width: 500px;\n  margin: 0 auto;\n}\n\n.footer-section[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 10px 0;\n}\n.footer-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px 0;\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n}\n.footer-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  opacity: 0.9;\n  line-height: 1.6;\n}\n\n.footer-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background: rgba(255, 255, 255, 0.2);\n  margin: 12px 0;\n}\n\n.footer-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  font-size: 12px;\n  margin: 6px 0;\n  opacity: 0.9;\n  transition: opacity 0.3s ease;\n  flex-wrap: wrap;\n  text-align: center;\n  line-height: 1.5;\n}\n.footer-link[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.footer-link[_ngcontent-%COMP%]:hover {\n  opacity: 1;\n}\n\n.footer-bottom[_ngcontent-%COMP%] {\n  text-align: center;\n  padding-top: 8px;\n  border-top: 1px solid rgba(255, 255, 255, 0.2);\n}\n.footer-bottom[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 8px 0 0 0;\n  font-size: 11px;\n  opacity: 0.75;\n}\n\n@keyframes _ngcontent-%COMP%_slideInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (max-width: 1024px) {\n  .menu-card[_ngcontent-%COMP%] {\n    min-height: 228px;\n  }\n  .icon-wrapper[_ngcontent-%COMP%] {\n    width: 92px;\n    height: 92px;\n  }\n  .menu-icon[_ngcontent-%COMP%] {\n    max-width: 62px;\n    max-height: 62px;\n  }\n}\n@media (max-width: 768px) {\n  .greeting-banner[_ngcontent-%COMP%] {\n    padding: calc(24px + env(safe-area-inset-top)) 12px 12px;\n  }\n  .banner-content[_ngcontent-%COMP%] {\n    padding: 16px 18px;\n    gap: 14px;\n  }\n  .greeting-icon[_ngcontent-%COMP%] {\n    font-size: 38px;\n    min-width: 45px;\n  }\n  .greeting-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n  .greeting-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n}\n@media (max-width: 576px) {\n  .header-content[_ngcontent-%COMP%] {\n    gap: 0;\n  }\n  .header-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 20px;\n    letter-spacing: 1px;\n  }\n  .header-content[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n    font-size: 10px;\n  }\n  .greeting-banner[_ngcontent-%COMP%] {\n    padding: calc(22px + env(safe-area-inset-top)) 10px 10px;\n  }\n  .banner-content[_ngcontent-%COMP%] {\n    padding: 14px 16px;\n    gap: 12px;\n    align-items: flex-start;\n  }\n  .greeting-icon[_ngcontent-%COMP%] {\n    font-size: 34px;\n    min-width: 40px;\n  }\n  .greeting-text[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 15px;\n    margin-bottom: 2px;\n  }\n  .greeting-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n  .menu-wrapper[_ngcontent-%COMP%] {\n    padding: 0 4px 15px;\n  }\n  .menu-card[_ngcontent-%COMP%] {\n    margin: 8px 0;\n    min-height: 208px;\n  }\n  .menu-card[_ngcontent-%COMP%]:hover {\n    transform: translateY(-8px) scale(1.01);\n  }\n  .card-header[_ngcontent-%COMP%] {\n    padding: 20px 12px 16px;\n    min-height: 118px;\n  }\n  .icon-wrapper[_ngcontent-%COMP%] {\n    width: 84px;\n    height: 84px;\n    padding: 12px;\n    border-radius: 16px;\n  }\n  .menu-icon[_ngcontent-%COMP%] {\n    max-width: 56px;\n    max-height: 56px;\n  }\n  .card-body[_ngcontent-%COMP%] {\n    padding: 12px 16px;\n  }\n  .card-body[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n  .card-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n  .card-footer[_ngcontent-%COMP%] {\n    padding: 10px 0;\n    font-size: 18px;\n  }\n  .app-footer[_ngcontent-%COMP%] {\n    padding: 24px 16px 16px;\n    margin-top: 20px;\n  }\n  .footer-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n  .footer-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .footer-link[_ngcontent-%COMP%] {\n    font-size: 11px;\n    justify-content: center;\n  }\n  .footer-bottom[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 10px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvaG9tZS9ob21lLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLHlCQUFBO0FBQ0Y7O0FBRUE7RUFDRSx1RkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0FBQ0Y7QUFFRTtFQUNFLFdBQUE7RUFDQSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxVQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxrRkFBQTtFQUNBLDBCQUFBO0VBQ0EsNkNBQUE7RUFDQSxVQUFBO0FBQUo7O0FBSUE7RUFDRTtJQUNFLDBCQUFBO0VBREY7RUFHQTtJQUNFLGdDQUFBO0VBREY7QUFDRjtBQUlBO0VBQ0UsK0RBQUE7RUFDQSw2Q0FBQTtBQUZGOztBQUtBO0VBQ0UsY0FBQTtBQUZGOztBQUtBO0VBQ0UsYUFBQTtFQUNBLHNCQUFBO0VBQ0EsbUJBQUE7RUFDQSxRQUFBO0FBRkY7QUFJRTtFQUNFLFNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtFQUNBLFlBQUE7QUFGSjtBQUtFO0VBQ0UsZUFBQTtFQUNBLGFBQUE7RUFDQSxxQkFBQTtFQUNBLCtCQUFBO0FBSEo7O0FBUUE7RUFDRSx3REFBQTtFQUNBLHVCQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0Esc0JBQUE7QUFMRjs7QUFRQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxxQ0FBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSw4QkFBQTtFQUNBLCtDQUFBO0VBQ0EsNkRBQUE7RUFDQSxtQ0FBQTtVQUFBLDJCQUFBO0VBQ0EsMENBQUE7QUFMRjs7QUFRQTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsbUNBQUE7RUFDQSxtQkFBQTtFQUNBLHNEQUFBO0VBQ0EsNkNBQUE7QUFMRjs7QUFRQTtFQUNFLFdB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QUFBO0lBQ0EsZUFBQTtFQTFDRjtFQTZDQTtJQUNFLGVBQUE7SUFDQSxrQkFBQTtFQTNDRjtFQThDQTtJQUNFLGVBQUE7RUE1Q0Y7RUErQ0E7SUFDRSxtQkFBQTtFQTdDRjtFQWdEQTtJQUNFLGFBQUE7SUFDQSxpQkFBQTtFQTlDRjtFQWdERTtJQUNFLHVDQUFBO0VBOUNKO0VBa0RBO0lBQ0UsdUJBQUE7SUFDQSxpQkFBQTtFQWhERjtFQW1EQTtJQUNFLFdBQUE7SUFDQSxZQUFBO0lBQ0EsYUFBQTtJQUNBLG1CQUFBO0VBakRGO0VBb0RBO0lBQ0UsZUFBQTtJQUNBLGdCQUFBO0VBbERGO0VBcURBO0lBQ0Usa0JBQUE7RUFuREY7RUFzREE7SUFDRSxlQUFBO0VBcERGO0VBdURBO0lBQ0UsZUFBQTtFQXJERjtFQXdEQTtJQUNFLGVBQUE7SUFDQSxlQUFBO0VBdERGO0VBeURBO0lBQ0UsdUJBQUE7SUFDQSxnQkFBQTtFQXZERjtFQTBEQTtJQUNFLGVBQUE7RUF4REY7RUEyREE7SUFDRSxlQUFBO0VBekRGO0VBNERBO0lBQ0UsZUFBQTtJQUNBLHVCQUFBO0VBMURGO0VBNkRBO0lBQ0UsZUFBQTtFQTNERjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICAtLWlvbi1zYWZlLWFyZWEtYm90dG9tOiAwO1xufVxuXG5pb24tY29udGVudCB7XG4gIC0tYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzA3MDcwNyAwJSwgIzAwZGRmZiA1MCUsICMxMTEzMTIgMTAwJSkgIWltcG9ydGFudDtcbiAgLS1wYWRkaW5nLXRvcDogMTZweDtcbiAgLS1wYWRkaW5nLWJvdHRvbTogMDtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBvdmVyZmxvdzogaGlkZGVuO1xuXG4gIC8vIEFuaW1hdGVkIGJhY2tncm91bmRcbiAgJjo6YmVmb3JlIHtcbiAgICBjb250ZW50OiAnJztcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiAtNTAlO1xuICAgIGxlZnQ6IC01MCU7XG4gICAgd2lkdGg6IDIwMCU7XG4gICAgaGVpZ2h0OiAyMDAlO1xuICAgIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudChjaXJjbGUsIHJnYmEoMjM3LCAxNjAsIDE2MCwgMC4xKSAxcHgsIHRyYW5zcGFyZW50IDFweCk7XG4gICAgYmFja2dyb3VuZC1zaXplOiA1MHB4IDUwcHg7XG4gICAgYW5pbWF0aW9uOiBtb3ZlQmFja2dyb3VuZCAyMHMgbGluZWFyIGluZmluaXRlO1xuICAgIHotaW5kZXg6IDA7XG4gIH1cbn1cblxuQGtleWZyYW1lcyBtb3ZlQmFja2dyb3VuZCB7XG4gIDAlIHtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAwKTtcbiAgfVxuICAxMDAlIHtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSg1MHB4LCA1MHB4KTtcbiAgfVxufVxuXG4ucHJlbWl1bS10b29sYmFyIHtcbiAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMGMzMTFhIDAlLCAjMGQzZDIwIDEwMCUpO1xuICBib3gtc2hhZG93OiAwIDZweCAxNnB4IHJnYmEoMTUsIDEyMSwgNTYsIDAuMyk7XG59XG5cbi50b29sYmFyLXRpdGxlIHtcbiAgcGFkZGluZzogOHB4IDA7XG59XG5cbi5oZWFkZXItY29udGVudCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogMnB4O1xuXG4gIGgxIHtcbiAgICBtYXJnaW46IDA7XG4gICAgZm9udC1zaXplOiAyNHB4O1xuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDEuNXB4O1xuICAgIGNvbG9yOiB3aGl0ZTtcbiAgfVxuXG4gIHNtYWxsIHtcbiAgICBmb250LXNpemU6IDExcHg7XG4gICAgb3BhY2l0eTogMC45NTtcbiAgICBsZXR0ZXItc3BhY2luZzogMC41cHg7XG4gICAgY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC45KTtcbiAgfVxufVxuXG4vLyBHcmVldGluZyBCYW5uZXJcbi5ncmVldGluZy1iYW5uZXIge1xuICBwYWRkaW5nOiBjYWxjKDc4cHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LXRvcCkpIDIwcHggMjBweDtcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgei1pbmRleDogMTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbn1cblxuLmJhbm5lci1jb250ZW50IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiAxNnB4O1xuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTYpO1xuICBwYWRkaW5nOiAxOHB4IDIwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XG4gIGJvcmRlci1sZWZ0OiA1cHggc29saWQgIzA2MzQxODtcbiAgYm94LXNoYWRvdzogMCAxMnB4IDMycHggcmdiYSgxNSwgMTIxLCA1NiwgMC4yNSk7XG4gIGFuaW1hdGlvbjogc2xpZGVJbkRvd24gMC42cyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSk7XG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMHB4KTtcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjMpO1xufVxuXG4ubG9nby1ncmVldGluZyB7XG4gIG1pbi13aWR0aDogNjVweDtcbiAgd2lkdGg6IDY1cHg7XG4gIGhlaWdodDogNjVweDtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGJhY2tncm91bmQ6IHJnYmEoMTUsIDEyMSwgNTYsIDAuMDgpO1xuICBib3JkZXItcmFkaXVzOiAxNHB4O1xuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSk7XG4gIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgxNSwgMTIxLCA1NiwgMC4xKTtcbn1cblxuLmdyZWV0aW5nLWxvZ28ge1xuICB3aWR0aDogNTVweDtcbiAgaGVpZ2h0OiA1NXB4O1xuICBmbGV4LXNocmluazogMDtcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcbn1cblxuLmJhbm5lci1jb250ZW50OmhvdmVyIC5sb2dvLWdyZWV0aW5nIHtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgcmdiYSgxNSwgMTIxLCA1NiwgMC4xNSksIHJnYmEoMjYsIDE1NCwgNzcsIDAuMTIpKTtcbiAgdHJhbnNmb3JtOiBzY2FsZSgxLjA4KTtcbiAgYm94LXNoYWRvdzogMCA2cHggMTZweCByZ2JhKDE1LCAxMjEsIDU2LCAwLjIpO1xufVxuXG4uYmFubmVyLWNvbnRlbnQ6aG92ZXIgLmdyZWV0aW5nLWxvZ28ge1xuICB0cmFuc2Zvcm06IHNjYWxlKDEuMDUpO1xufVxuXG4uZ3JlZXRpbmctdGV4dCB7XG4gIGZsZXg6IDE7XG4gIG1pbi13aWR0aDogMDtcblxuICBoMiB7XG4gICAgbWFyZ2luOiAwIDAgNHB4IDA7XG4gICAgZm9udC1zaXplOiAxOHB4O1xuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XG4gICAgY29sb3I6ICMwNzI4MTQ7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xuICB9XG5cbiAgcCB7XG4gICAgbWFyZ2luOiAwO1xuICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICBjb2xvcjogIzY2NjtcbiAgICBvcGFjaXR5OiAwLjg1O1xuICAgIGxpbmUtaGVpZ2h0OiAxLjU7XG4gIH1cbn1cblxuLy8gTWVudSBXcmFwcGVyXG4ubWVudS13cmFwcGVyIHtcbiAgcGFkZGluZzogMCA4cHggY2FsYygyMHB4ICsgZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pKTtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICB6LWluZGV4OiAxO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xufVxuXG4ubWVudS1ncmlkIHtcbiAgcGFkZGluZzogMDtcbn1cblxuLy8gTWVudSBDYXJkcyAtIFByZW1pdW0gRGVzaWduXG4ubWVudS1jYXJkIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgbWFyZ2luOiAxMnB4IDVweDtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgYm9yZGVyLXJhZGl1czogMjJweDtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjk4KSwgcmdiYSgyNDcsIDI1MiwgMjUzLCAwLjk2KSk7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdHJhbnNpdGlvbjogYWxsIDAuNHMgY3ViaWMtYmV6aWVyKDAuMzQsIDEuNTYsIDAuNjQsIDEpO1xuICBib3gtc2hhZG93OiAwIDEycHggMjRweCByZ2JhKDIsIDczLCA5NSwgMC4xNCk7XG4gIGFuaW1hdGlvbjogZmFkZUluVXAgMC42cyBlYXNlLW91dCBiYWNrd2FyZHM7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgbWluLWhlaWdodDogMjUwcHg7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMTgxLCAyMzQsIDI0MiwgMC43KTtcblxuICAmOmhvdmVyIHtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTEycHgpIHNjYWxlKDEuMDIpO1xuICAgIGJveC1zaGFkb3c6IDAgMThweCAzNHB4IHJnYmEoMiwgMTAyLCAxMzUsIDAuMik7XG5cbiAgICAuY2FyZC1oZWFkZXIge1xuICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgI2Y0ZmJmNiAwJSwgI2VkZjhmMSAxMDAlKTtcbiAgICB9XG5cbiAgICAubWVudS1pY29uIHtcbiAgICAgIHRyYW5zZm9ybTogc2NhbGUoMS4wNik7XG4gICAgfVxuXG4gICAgLmNhcmQtZm9vdGVyIHtcbiAgICAgIG9wYWNpdHk6IDE7XG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoMCk7XG4gICAgfVxuXG4gICAgaDIge1xuICAgICAgY29sb3I6ICMwZjc5Mzg7XG4gICAgfVxuICB9XG5cbiAgJjphY3RpdmUge1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtNnB4KTtcbiAgfVxufVxuXG4uY2FyZC1oZWFkZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgcGFkZGluZzogMjhweCAxOHB4IDIwcHg7XG4gIG1pbi1oZWlnaHQ6IDEzMnB4O1xuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCAjZmJmZWZiIDAlLCAjZjJmOGYzIDEwMCUpO1xuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG5cbiAgJjo6YWZ0ZXIge1xuICAgIGNvbnRlbnQ6ICcnO1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBsZWZ0OiAwO1xuICAgIHJpZ2h0OiAwO1xuICAgIGJvdHRvbTogMDtcbiAgICBoZWlnaHQ6IDFweDtcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHRyYW5zcGFyZW50LCByZ2JhKDE1LCAxMjEsIDU2LCAwLjA4KSwgdHJhbnNwYXJlbnQpO1xuICB9XG59XG5cbi5pY29uLXdyYXBwZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgd2lkdGg6IDEwMnB4O1xuICBoZWlnaHQ6IDEwMnB4O1xuICBwYWRkaW5nOiAxNHB4O1xuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCByZ2JhKDIyMywgMjQ0LCAyMjksIDAuOTYpLCByZ2JhKDIxNCwgMjM4LCAyMjEsIDAuODIpKTtcbiAgYm9yZGVyLXJhZGl1czogMThweDtcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBib3gtc2hhZG93OiAwIDEwcHggMjBweCByZ2JhKDMxLCAxNDMsIDUzLCAwLjE2KTtcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgzMSwgMTQzLCA1MywgMC4wOCk7XG4gIG92ZXJmbG93OiBoaWRkZW47XG5cbiAgJjo6YWZ0ZXIge1xuICAgIGNvbnRlbnQ6ICcnO1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB0b3A6IDA7XG4gICAgbGVmdDogMDtcbiAgICByaWdodDogMDtcbiAgICBib3R0b206IDA7XG4gICAgYm9yZGVyLXJhZGl1czogMTZweDtcbiAgICBiYWNrZ3JvdW5kOiByYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IHRvcC1sZWZ0LCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNCksIHRyYW5zcGFyZW50KTtcbiAgfVxufVxuXG4ubWVudS1pY29uIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgbWF4LXdpZHRoOiA3MnB4O1xuICBtYXgtaGVpZ2h0OiA3MnB4O1xuICBvYmplY3QtZml0OiBjb250YWluO1xuICBvYmplY3QtcG9zaXRpb246IGNlbnRlcjtcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcbiAgei1pbmRleDogMTtcbiAgbWFyZ2luOiBhdXRvO1xuICBkaXNwbGF5OiBibG9jaztcbiAgZmlsdGVyOiBub25lO1xufVxuXG4uY2FyZC1ib2R5IHtcbiAgZmxleDogMTtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIHBhZGRpbmc6IDE1cHggMThweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBtaW4td2lkdGg6IDA7XG4gIGdhcDogNHB4O1xuXG4gIGgyIHtcbiAgICBmb250LXNpemU6IDE3cHg7XG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcbiAgICBtYXJnaW46IDA7XG4gICAgY29sb3I6ICMyNDMxMzk7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMnB4O1xuICAgIGxpbmUtaGVpZ2h0OiAxLjM7XG4gICAgdHJhbnNpdGlvbjogY29sb3IgMC4zcyBlYXNlO1xuICB9XG5cbiAgcCB7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGNvbG9yOiAjNzc4NzhkO1xuICAgIG1hcmdpbjogMDtcbiAgICBsaW5lLWhlaWdodDogMS41O1xuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIH1cbn1cblxuLmNhcmQtZm9vdGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIHBhZGRpbmc6IDEycHggMCAxMnB4IDA7XG4gIGJhY2tncm91bmQ6IHJnYmEoMTUsIDEyMSwgNTYsIDAuMDMpO1xuICBjb2xvcjogIzI3YTM0YTtcbiAgZm9udC1zaXplOiAyMHB4O1xuICBvcGFjaXR5OiAwLjc1O1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTEwcHgpO1xuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xuICBib3JkZXItdG9wOiAxcHggc29saWQgcmdiYSgxNSwgMTIxLCA1NiwgMC4xKTtcbn1cblxuLy8gRm9vdGVyXG4uYXBwLWZvb3RlciB7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwZjc5MzggMCUsICMxYTlhNGQgMTAwJSk7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgcGFkZGluZzogMzBweCAyMHB4IDIwcHg7XG4gIG1hcmdpbi10b3A6IDMwcHg7XG4gIGJveC1zaGFkb3c6IDAgLTRweCAxNnB4IHJnYmEoMTUsIDEyMSwgNTYsIDAuMjUpO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIHotaW5kZXg6IDE7XG59XG5cbi5mb290ZXItY29udGVudCB7XG4gIG1heC13aWR0aDogNTAwcHg7XG4gIG1hcmdpbjogMCBhdXRvO1xufVxuXG4uZm9vdGVyLXNlY3Rpb24ge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIHBhZGRpbmc6IDEwcHggMDtcblxuICBoMyB7XG4gICAgbWFyZ2luOiAwIDAgNnB4IDA7XG4gICAgZm9udC1zaXplOiAxOHB4O1xuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuNXB4O1xuICB9XG5cbiAgcCB7XG4gICAgbWFyZ2luOiAwO1xuICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICBvcGFjaXR5OiAwLjk7XG4gICAgbGluZS1oZWlnaHQ6IDEuNjtcbiAgfVxufVxuXG4uZm9vdGVyLWRpdmlkZXIge1xuICBoZWlnaHQ6IDFweDtcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjIpO1xuICBtYXJnaW46IDEycHggMDtcbn1cblxuLmZvb3Rlci1saW5rIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGdhcDogOHB4O1xuICBmb250LXNpemU6IDEycHg7XG4gIG1hcmdpbjogNnB4IDA7XG4gIG9wYWNpdHk6IDAuOTtcbiAgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjNzIGVhc2U7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBsaW5lLWhlaWdodDogMS41O1xuXG4gIGlvbi1pY29uIHtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gICAgZmxleC1zaHJpbms6IDA7XG4gIH1cblxuICAmOmhvdmVyIHtcbiAgICBvcGFjaXR5OiAxO1xuICB9XG59XG5cbi5mb290ZXItYm90dG9tIHtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBwYWRkaW5nLXRvcDogOHB4O1xuICBib3JkZXItdG9wOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjIpO1xuXG4gIHAge1xuICAgIG1hcmdpbjogOHB4IDAgMCAwO1xuICAgIGZvbnQtc2l6ZTogMTFweDtcbiAgICBvcGFjaXR5OiAwLjc1O1xuICB9XG59XG5cbi8vIEFuaW1hdGlvbnNcbkBrZXlmcmFtZXMgc2xpZGVJbkRvd24ge1xuICBmcm9tIHtcbiAgICBvcGFjaXR5OiAwO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMzBweCk7XG4gIH1cbiAgdG8ge1xuICAgIG9wYWNpdHk6IDE7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xuICB9XG59XG5cbkBrZXlmcmFtZXMgZmFkZUluVXAge1xuICBmcm9tIHtcbiAgICBvcGFjaXR5OiAwO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgzMHB4KTtcbiAgfVxuICB0byB7XG4gICAgb3BhY2l0eTogMTtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XG4gIH1cbn1cblxuLy8gUmVzcG9uc2l2ZSBEZXNpZ25cbkBtZWRpYSAobWF4LXdpZHRoOiAxMDI0cHgpIHtcbiAgLm1lbnUtY2FyZCB7XG4gICAgbWluLWhlaWdodDogMjI4cHg7XG4gIH1cblxuICAuaWNvbi13cmFwcGVyIHtcbiAgICB3aWR0aDogOTJweDtcbiAgICBoZWlnaHQ6IDkycHg7XG4gIH1cblxuICAubWVudS1pY29uIHtcbiAgICBtYXgtd2lkdGg6IDYycHg7XG4gICAgbWF4LWhlaWdodDogNjJweDtcbiAgfVxufVxuXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcbiAgLmdyZWV0aW5nLWJhbm5lciB7XG4gICAgcGFkZGluZzogY2FsYygyNHB4ICsgZW52KHNhZmUtYXJlYS1pbnNldC10b3ApKSAxMnB4IDEycHg7XG4gIH1cblxuICAuYmFubmVyLWNvbnRlbnQge1xuICAgIHBhZGRpbmc6IDE2cHggMThweDtcbiAgICBnYXA6IDE0cHg7XG4gIH1cblxuICAuZ3JlZXRpbmctaWNvbiB7XG4gICAgZm9udC1zaXplOiAzOHB4O1xuICAgIG1pbi13aWR0aDogNDVweDtcbiAgfVxuXG4gIC5ncmVldGluZy10ZXh0IGgyIHtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gIH1cblxuICAuZ3JlZXRpbmctdGV4dCBwIHtcbiAgICBmb250LXNpemU6IDEycHg7XG4gIH1cbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6IDU3NnB4KSB7XG4gIC5oZWFkZXItY29udGVudCB7XG4gICAgZ2FwOiAwO1xuICB9XG5cbiAgLmhlYWRlci1jb250ZW50IGgxIHtcbiAgICBmb250LXNpemU6IDIwcHg7XG4gICAgbGV0dGVyLXNwYWNpbmc6IDFweDtcbiAgfVxuXG4gIC5oZWFkZXItY29udGVudCBzbWFsbCB7XG4gICAgZm9udC1zaXplOiAxMHB4O1xuICB9XG5cbiAgLmdyZWV0aW5nLWJhbm5lciB7XG4gICAgcGFkZGluZzogY2FsYygyMnB4ICsgZW52KHNhZmUtYXJlYS1pbnNldC10b3ApKSAxMHB4IDEwcHg7XG4gIH1cblxuICAuYmFubmVyLWNvbnRlbnQge1xuICAgIHBhZGRpbmc6IDE0cHggMTZweDtcbiAgICBnYXA6IDEycHg7XG4gICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XG4gIH1cblxuICAuZ3JlZXRpbmctaWNvbiB7XG4gICAgZm9udC1zaXplOiAzNHB4O1xuICAgIG1pbi13aWR0aDogNDBweDtcbiAgfVxuXG4gIC5ncmVldGluZy10ZXh0IGgyIHtcbiAgICBmb250LXNpemU6IDE1cHg7XG4gICAgbWFyZ2luLWJvdHRvbTogMnB4O1xuICB9XG5cbiAgLmdyZWV0aW5nLXRleHQgcCB7XG4gICAgZm9udC1zaXplOiAxMXB4O1xuICB9XG5cbiAgLm1lbnUtd3JhcHBlciB7XG4gICAgcGFkZGluZzogMCA0cHggMTVweDtcbiAgfVxuXG4gIC5tZW51LWNhcmQge1xuICAgIG1hcmdpbjogOHB4IDA7XG4gICAgbWluLWhlaWdodDogMjA4cHg7XG5cbiAgICAmOmhvdmVyIHtcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtOHB4KSBzY2FsZSgxLjAxKTtcbiAgICB9XG4gIH1cblxuICAuY2FyZC1oZWFkZXIge1xuICAgIHBhZGRpbmc6IDIwcHggMTJweCAxNnB4O1xuICAgIG1pbi1oZWlnaHQ6IDExOHB4O1xuICB9XG5cbiAgLmljb24td3JhcHBlciB7XG4gICAgd2lkdGg6IDg0cHg7XG4gICAgaGVpZ2h0OiA4NHB4O1xuICAgIHBhZGRpbmc6IDEycHg7XG4gICAgYm9yZGVyLXJhZGl1czogMTZweDtcbiAgfVxuXG4gIC5tZW51LWljb24ge1xuICAgIG1heC13aWR0aDogNTZweDtcbiAgICBtYXgtaGVpZ2h0OiA1NnB4O1xuICB9XG5cbiAgLmNhcmQtYm9keSB7XG4gICAgcGFkZGluZzogMTJweCAxNnB4O1xuICB9XG5cbiAgLmNhcmQtYm9keSBoMiB7XG4gICAgZm9udC1zaXplOiAxNXB4O1xuICB9XG5cbiAgLmNhcmQtYm9keSBwIHtcbiAgICBmb250LXNpemU6IDExcHg7XG4gIH1cblxuICAuY2FyZC1mb290ZXIge1xuICAgIHBhZGRpbmc6IDEwcHggMDtcbiAgICBmb250LXNpemU6IDE4cHg7XG4gIH1cblxuICAuYXBwLWZvb3RlciB7XG4gICAgcGFkZGluZzogMjRweCAxNnB4IDE2cHg7XG4gICAgbWFyZ2luLXRvcDogMjBweDtcbiAgfVxuXG4gIC5mb290ZXItc2VjdGlvbiBoMyB7XG4gICAgZm9udC1zaXplOiAxNnB4O1xuICB9XG5cbiAgLmZvb3Rlci1zZWN0aW9uIHAge1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgfVxuXG4gIC5mb290ZXItbGluayB7XG4gICAgZm9udC1zaXplOiAxMXB4O1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB9XG5cbiAgLmZvb3Rlci1ib3R0b20gcCB7XG4gICAgZm9udC1zaXplOiAxMHB4O1xuICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_home_home_module_ts.js.map