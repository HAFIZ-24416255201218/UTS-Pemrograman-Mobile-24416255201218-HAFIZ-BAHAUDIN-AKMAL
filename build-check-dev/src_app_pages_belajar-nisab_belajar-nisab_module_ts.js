"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_belajar-nisab_belajar-nisab_module_ts"],{

/***/ 7639
/*!*********************************************************************!*\
  !*** ./src/app/pages/belajar-nisab/belajar-nisab-routing.module.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarNisabPageRoutingModule: () => (/* binding */ BelajarNisabPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _belajar_nisab_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./belajar-nisab.page */ 4025);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _belajar_nisab_page__WEBPACK_IMPORTED_MODULE_1__.BelajarNisabPage
}];
class BelajarNisabPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarNisabPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarNisabPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: BelajarNisabPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](BelajarNisabPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 1574
/*!*************************************************************!*\
  !*** ./src/app/pages/belajar-nisab/belajar-nisab.module.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarNisabPageModule: () => (/* binding */ BelajarNisabPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _belajar_nisab_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./belajar-nisab-routing.module */ 7639);
/* harmony import */ var _belajar_nisab_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./belajar-nisab.page */ 4025);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;






class BelajarNisabPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarNisabPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarNisabPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: BelajarNisabPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _belajar_nisab_routing_module__WEBPACK_IMPORTED_MODULE_3__.BelajarNisabPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](BelajarNisabPageModule, {
    declarations: [_belajar_nisab_page__WEBPACK_IMPORTED_MODULE_4__.BelajarNisabPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _belajar_nisab_routing_module__WEBPACK_IMPORTED_MODULE_3__.BelajarNisabPageRoutingModule]
  });
})();

/***/ },

/***/ 4025
/*!***********************************************************!*\
  !*** ./src/app/pages/belajar-nisab/belajar-nisab.page.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarNisabPage: () => (/* binding */ BelajarNisabPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;




function BelajarNisabPage_div_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 20)(1, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 22)(4, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](item_r1.jenis);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](item_r1.nisab);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](item_r1.nilai);
  }
}
class BelajarNisabPage {
  constructor(router) {
    this.router = router;
    this.topik = {
      title: 'Nisab dan Haul',
      icon: 'calculator-outline',
      description: 'Memahami jumlah minimum dan waktu dalam zakat'
    };
    this.nisabList = [{
      jenis: 'Emas',
      nisab: '85 gram',
      nilai: '≈ Rp 62 - 85 juta (tergantung harga pasar)'
    }, {
      jenis: 'Perak',
      nisab: '595 gram',
      nilai: '≈ Rp 8 - 10 juta'
    }, {
      jenis: 'Uang/Aset Lain',
      nisab: 'Setara 85g emas',
      nilai: 'Disesuaikan dengan harga emas'
    }, {
      jenis: 'Padi & Gandum',
      nisab: '5 wasaq',
      nilai: '≈ 750 kg'
    }, {
      jenis: 'Kurma & Kismis',
      nisab: '5 wasaq',
      nilai: '≈ 750 kg'
    }];
    this.haulInfo = {
      pengertian: 'Haul adalah waktu berlalunya satu tahun (365 hari) sejak seseorang memiliki harta yang mencapai nisab.',
      penghitungan: 'Haul dihitung dari tanggal pemilikan harta, bukan dari tahun kalender Islamic atau Masehi.',
      khusus: 'Untuk zakat hasil pertanian, tidak perlu mencapai haul, tetapi langsung pada saat panen.'
    };
  }
  goBack() {
    this.router.navigate(['/belajar']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarNisabPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarNisabPage)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: BelajarNisabPage,
    selectors: [["app-belajar-nisab"]],
    standalone: false,
    decls: 43,
    vars: 10,
    consts: [[3, "translucent"], ["slot", "start"], ["defaultHref", "/belajar"], [3, "fullscreen"], [1, "detail-container"], [1, "header-card"], [1, "header-icon"], [3, "name"], [1, "subtitle"], [1, "nisab-section"], [1, "nisab-table"], ["class", "nisab-row", 4, "ngFor", "ngForOf"], [1, "haul-section"], [1, "haul-card"], ["name", "time-outline"], ["name", "calculator-outline"], ["name", "alert-circle-outline"], [1, "button-section"], ["expand", "block", "fill", "solid", "color", "success", 3, "click"], ["name", "arrow-back-outline", "slot", "start"], [1, "nisab-row"], [1, "nisab-jenis"], [1, "nisab-data"], [1, "nisab-amount"], [1, "nisab-nilai"]],
    template: function BelajarNisabPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "ion-content", 3)(7, "div", 4)(8, "div", 5)(9, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](10, "ion-icon", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "p", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 9)(16, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "Tabel Nisab Zakat");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](18, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](19, BelajarNisabPage_div_19_Template, 8, 3, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "div", 12)(21, "div", 13)(22, "h3");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](23, "ion-icon", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24, " Pengertian Haul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "div", 13)(28, "h3");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](29, "ion-icon", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](30, " Penghitungan Haul");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](31, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "div", 13)(34, "h3");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](35, "ion-icon", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, " Catatan Khusus");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](39, "div", 17)(40, "ion-button", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function BelajarNisabPage_Template_ion_button_click_40_listener() {
          return ctx.goBack();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](41, "ion-icon", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](42, " Kembali ke Menu Belajar ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.topik.title);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("name", ctx.topik.icon);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.topik.title);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.topik.description);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.nisabList);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.haulInfo.pengertian);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.haulInfo.penghitungan);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.haulInfo.khusus);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonBackButton],
    styles: ["ion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #070707 0%, #00ddff 50%, #111312 100%) !important;\n  --padding-top: 16px;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1f7a1f 0%, #2e9e4e 100%);\n  color: white;\n  border-radius: 20px;\n  padding: 30px 20px;\n  text-align: center;\n  margin-bottom: 30px;\n  box-shadow: 0 8px 20px rgba(31, 122, 31, 0.3);\n  position: relative;\n  overflow: hidden;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50px;\n  right: -50px;\n  width: 150px;\n  height: 150px;\n  background: rgba(255, 255, 255, 0.1);\n  border-radius: 50%;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  margin-bottom: 15px;\n  animation: _ngcontent-%COMP%_bounce 2s infinite;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: bold;\n  margin: 0 0 10px 0;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.9;\n  margin: 0;\n}\nion-content[_ngcontent-%COMP%]   .nisab-section[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 15px;\n  padding: 20px;\n  margin-bottom: 30px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n}\nion-content[_ngcontent-%COMP%]   .nisab-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n  font-size: 18px;\n  margin: 0 0 20px 0;\n  border-bottom: 3px solid #c8e6c9;\n  padding-bottom: 10px;\n}\nion-content[_ngcontent-%COMP%]   .nisab-section[_ngcontent-%COMP%]   .nisab-table[_ngcontent-%COMP%]   .nisab-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 120px 1fr;\n  gap: 15px;\n  padding: 15px;\n  border-radius: 10px;\n  margin-bottom: 10px;\n  background: #f9f9f9;\n  border-left: 4px solid #1f7a1f;\n}\nion-content[_ngcontent-%COMP%]   .nisab-section[_ngcontent-%COMP%]   .nisab-table[_ngcontent-%COMP%]   .nisab-row[_ngcontent-%COMP%]:hover {\n  background: #f0f9f0;\n}\nion-content[_ngcontent-%COMP%]   .nisab-section[_ngcontent-%COMP%]   .nisab-table[_ngcontent-%COMP%]   .nisab-row[_ngcontent-%COMP%]   .nisab-jenis[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #1f7a1f;\n  font-size: 14px;\n}\nion-content[_ngcontent-%COMP%]   .nisab-section[_ngcontent-%COMP%]   .nisab-table[_ngcontent-%COMP%]   .nisab-row[_ngcontent-%COMP%]   .nisab-data[_ngcontent-%COMP%]   .nisab-amount[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 14px;\n  color: #333;\n  margin-bottom: 5px;\n}\nion-content[_ngcontent-%COMP%]   .nisab-section[_ngcontent-%COMP%]   .nisab-table[_ngcontent-%COMP%]   .nisab-row[_ngcontent-%COMP%]   .nisab-data[_ngcontent-%COMP%]   .nisab-nilai[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #999;\n}\nion-content[_ngcontent-%COMP%]   .haul-section[_ngcontent-%COMP%] {\n  margin-bottom: 30px;\n}\nion-content[_ngcontent-%COMP%]   .haul-section[_ngcontent-%COMP%]   .haul-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 15px;\n  padding: 20px;\n  margin-bottom: 15px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n  border-left: 5px solid #2196f3;\n}\nion-content[_ngcontent-%COMP%]   .haul-section[_ngcontent-%COMP%]   .haul-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: #1f7a1f;\n  font-size: 16px;\n  margin: 0 0 10px 0;\n}\nion-content[_ngcontent-%COMP%]   .haul-section[_ngcontent-%COMP%]   .haul-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: #2196f3;\n  font-size: 20px;\n}\nion-content[_ngcontent-%COMP%]   .haul-section[_ngcontent-%COMP%]   .haul-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #666;\n  line-height: 1.6;\n  margin: 0;\n}\nion-content[_ngcontent-%COMP%]   .button-section[_ngcontent-%COMP%] {\n  margin: 30px 0 20px 0;\n}\nion-content[_ngcontent-%COMP%]   .button-section[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #1f7a1f 0%, #2e9e4e 100%);\n  font-weight: 600;\n  height: 50px;\n}\n\n@keyframes _ngcontent-%COMP%_bounce {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-10px);\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvYmVsYWphci1uaXNhYi9iZWxhamFyLW5pc2FiLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLHVGQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFDRjtBQUNFO0VBQ0UsNkRBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSw2Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFDSjtBQUNJO0VBQ0UsV0FBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtFQUNBLFlBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLG9DQUFBO0VBQ0Esa0JBQUE7QUFDTjtBQUVJO0VBQ0UsZUFBQTtFQUNBLG1CQUFBO0VBQ0EsNkJBQUE7QUFBTjtBQUdJO0VBQUssZUFBQTtFQUFpQixpQkFBQTtFQUFtQixrQkFBQTtBQUU3QztBQURJO0VBQVksZUFBQTtFQUFpQixZQUFBO0VBQWMsU0FBQTtBQU0vQztBQUhFO0VBQ0UsaUJBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLDBDQUFBO0FBS0o7QUFISTtFQUNFLGNBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQ0FBQTtFQUNBLG9CQUFBO0FBS047QUFETTtFQUNFLGFBQUE7RUFDQSxnQ0FBQTtFQUNBLFNBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBO0VBQ0EsOEJBQUE7QUFHUjtBQURRO0VBQ0UsbUJBQUE7QUFHVjtBQUFRO0VBQ0UsZ0JBQUE7RUFDQSxjQUFBO0VBQ0EsZUFBQTtBQUVWO0FBRVU7RUFDRSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxXQUFBO0VBQ0Esa0JBQUE7QUFBWjtBQUdVO0VBQ0UsZUFBQTtFQUNBLFdBQUE7QUFEWjtBQVFFO0VBQ0UsbUJBQUE7QUFOSjtBQVFJO0VBQ0UsaUJBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLDBDQUFBO0VBQ0EsOEJBQUE7QUFOTjtBQVFNO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLGNBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7QUFOUjtBQVFRO0VBQ0UsY0FBQTtFQUNBLGVBQUE7QUFOVjtBQVVNO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtFQUNBLFNBQUE7QUFSUjtBQWFFO0VBQ0UscUJBQUE7QUFYSjtBQVlJO0VBQ0UsK0RBQUE7RUFDQSxnQkFBQTtFQUNBLFlBQUE7QUFWTjs7QUFlQTtFQUNFO0lBQVcsd0JBQUE7RUFYWDtFQVlBO0lBQU0sNEJBQUE7RUFUTjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiaW9uLWNvbnRlbnQge1xyXG4gIC0tYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzA3MDcwNyAwJSwgIzAwZGRmZiA1MCUsICMxMTEzMTIgMTAwJSkgIWltcG9ydGFudDtcclxuICAtLXBhZGRpbmctdG9wOiAxNnB4O1xyXG4gIC0tcGFkZGluZy1ib3R0b206IDA7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcblxyXG4gIC5oZWFkZXItY2FyZCB7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmIDAlLCAjMmU5ZTRlIDEwMCUpO1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMjBweDtcclxuICAgIHBhZGRpbmc6IDMwcHggMjBweDtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgIG1hcmdpbi1ib3R0b206IDMwcHg7XHJcbiAgICBib3gtc2hhZG93OiAwIDhweCAyMHB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMyk7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xyXG5cclxuICAgICY6OmJlZm9yZSB7XHJcbiAgICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgIHRvcDogLTUwcHg7XHJcbiAgICAgIHJpZ2h0OiAtNTBweDtcclxuICAgICAgd2lkdGg6IDE1MHB4O1xyXG4gICAgICBoZWlnaHQ6IDE1MHB4O1xyXG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSk7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICAgIH1cclxuXHJcbiAgICAuaGVhZGVyLWljb24ge1xyXG4gICAgICBmb250LXNpemU6IDY0cHg7XHJcbiAgICAgIG1hcmdpbi1ib3R0b206IDE1cHg7XHJcbiAgICAgIGFuaW1hdGlvbjogYm91bmNlIDJzIGluZmluaXRlO1xyXG4gICAgfVxyXG5cclxuICAgIGgxIHsgZm9udC1zaXplOiAyOHB4OyBmb250LXdlaWdodDogYm9sZDsgbWFyZ2luOiAwIDAgMTBweCAwOyB9XHJcbiAgICAuc3VidGl0bGUgeyBmb250LXNpemU6IDE0cHg7IG9wYWNpdHk6IDAuOTsgbWFyZ2luOiAwOyB9XHJcbiAgfVxyXG5cclxuICAubmlzYWItc2VjdGlvbiB7XHJcbiAgICBiYWNrZ3JvdW5kOiB3aGl0ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDE1cHg7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMzBweDtcclxuICAgIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgwLCAwLCAwLCAwLjA4KTtcclxuXHJcbiAgICBoMiB7XHJcbiAgICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgICBmb250LXNpemU6IDE4cHg7XHJcbiAgICAgIG1hcmdpbjogMCAwIDIwcHggMDtcclxuICAgICAgYm9yZGVyLWJvdHRvbTogM3B4IHNvbGlkICNjOGU2Yzk7XHJcbiAgICAgIHBhZGRpbmctYm90dG9tOiAxMHB4O1xyXG4gICAgfVxyXG5cclxuICAgIC5uaXNhYi10YWJsZSB7XHJcbiAgICAgIC5uaXNhYi1yb3cge1xyXG4gICAgICAgIGRpc3BsYXk6IGdyaWQ7XHJcbiAgICAgICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxMjBweCAxZnI7XHJcbiAgICAgICAgZ2FwOiAxNXB4O1xyXG4gICAgICAgIHBhZGRpbmc6IDE1cHg7XHJcbiAgICAgICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgICAgICBtYXJnaW4tYm90dG9tOiAxMHB4O1xyXG4gICAgICAgIGJhY2tncm91bmQ6ICNmOWY5Zjk7XHJcbiAgICAgICAgYm9yZGVyLWxlZnQ6IDRweCBzb2xpZCAjMWY3YTFmO1xyXG5cclxuICAgICAgICAmOmhvdmVyIHtcclxuICAgICAgICAgIGJhY2tncm91bmQ6ICNmMGY5ZjA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAubmlzYWItamVuaXMge1xyXG4gICAgICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgICAgICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgICAgICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLm5pc2FiLWRhdGEge1xyXG4gICAgICAgICAgLm5pc2FiLWFtb3VudCB7XHJcbiAgICAgICAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgICAgICAgICAgY29sb3I6ICMzMzM7XHJcbiAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDVweDtcclxuICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAubmlzYWItbmlsYWkge1xyXG4gICAgICAgICAgICBmb250LXNpemU6IDEycHg7XHJcbiAgICAgICAgICAgIGNvbG9yOiAjOTk5O1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLmhhdWwtc2VjdGlvbiB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAzMHB4O1xyXG5cclxuICAgIC5oYXVsLWNhcmQge1xyXG4gICAgICBiYWNrZ3JvdW5kOiB3aGl0ZTtcclxuICAgICAgYm9yZGVyLXJhZGl1czogMTVweDtcclxuICAgICAgcGFkZGluZzogMjBweDtcclxuICAgICAgbWFyZ2luLWJvdHRvbTogMTVweDtcclxuICAgICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDAsIDAsIDAsIDAuMDgpO1xyXG4gICAgICBib3JkZXItbGVmdDogNXB4IHNvbGlkICMyMTk2ZjM7XHJcblxyXG4gICAgICBoMyB7XHJcbiAgICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgICAgIGdhcDogMTBweDtcclxuICAgICAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgICAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICAgICAgbWFyZ2luOiAwIDAgMTBweCAwO1xyXG5cclxuICAgICAgICBpb24taWNvbiB7XHJcbiAgICAgICAgICBjb2xvcjogIzIxOTZmMztcclxuICAgICAgICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIHAge1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgICAgICBjb2xvcjogIzY2NjtcclxuICAgICAgICBsaW5lLWhlaWdodDogMS42O1xyXG4gICAgICAgIG1hcmdpbjogMDtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLmJ1dHRvbi1zZWN0aW9uIHtcclxuICAgIG1hcmdpbjogMzBweCAwIDIwcHggMDtcclxuICAgIGlvbi1idXR0b24ge1xyXG4gICAgICAtLWJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxZjdhMWYgMCUsICMyZTllNGUgMTAwJSk7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICAgIGhlaWdodDogNTBweDtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbkBrZXlmcmFtZXMgYm91bmNlIHtcclxuICAwJSwgMTAwJSB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTsgfVxyXG4gIDUwJSB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMTBweCk7IH1cclxufVxyXG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_belajar-nisab_belajar-nisab_module_ts.js.map