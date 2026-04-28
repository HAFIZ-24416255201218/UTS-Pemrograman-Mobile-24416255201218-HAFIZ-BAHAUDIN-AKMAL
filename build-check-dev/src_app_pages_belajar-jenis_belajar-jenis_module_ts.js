"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_belajar-jenis_belajar-jenis_module_ts"],{

/***/ 2855
/*!*********************************************************************!*\
  !*** ./src/app/pages/belajar-jenis/belajar-jenis-routing.module.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarJenisPageRoutingModule: () => (/* binding */ BelajarJenisPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _belajar_jenis_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./belajar-jenis.page */ 2921);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _belajar_jenis_page__WEBPACK_IMPORTED_MODULE_1__.BelajarJenisPage
}];
class BelajarJenisPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarJenisPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarJenisPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: BelajarJenisPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](BelajarJenisPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 7462
/*!*************************************************************!*\
  !*** ./src/app/pages/belajar-jenis/belajar-jenis.module.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarJenisPageModule: () => (/* binding */ BelajarJenisPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _belajar_jenis_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./belajar-jenis-routing.module */ 2855);
/* harmony import */ var _belajar_jenis_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./belajar-jenis.page */ 2921);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;






class BelajarJenisPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarJenisPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarJenisPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: BelajarJenisPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _belajar_jenis_routing_module__WEBPACK_IMPORTED_MODULE_3__.BelajarJenisPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](BelajarJenisPageModule, {
    declarations: [_belajar_jenis_page__WEBPACK_IMPORTED_MODULE_4__.BelajarJenisPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _belajar_jenis_routing_module__WEBPACK_IMPORTED_MODULE_3__.BelajarJenisPageRoutingModule]
  });
})();

/***/ },

/***/ 2921
/*!***********************************************************!*\
  !*** ./src/app/pages/belajar-jenis/belajar-jenis.page.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarJenisPage: () => (/* binding */ BelajarJenisPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;




function BelajarJenisPage_div_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 14)(1, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 16)(6, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](7, "ion-icon", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](11, "ion-icon", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const jenis_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](jenis_r1.nama);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](jenis_r1.deskripsi);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](jenis_r1.nisab);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](jenis_r1.waktu);
  }
}
class BelajarJenisPage {
  constructor(router) {
    this.router = router;
    this.topik = {
      title: 'Jenis-jenis Zakat',
      icon: 'apps-outline',
      description: 'Belajar tentang macam-macam zakat yang wajib dikeluarkan'
    };
    this.jenisList = [{
      nama: 'Zakat Fitrah',
      deskripsi: 'Zakat yang wajib dikeluarkan pada akhir bulan Ramadan sebelum shalat Ied Fitri.',
      nisab: 'Minimal 2.5 kg beras atau gandum per jiwa',
      waktu: 'Sebelum shalat Ied Fitri'
    }, {
      nama: 'Zakat Maal (Harta)',
      deskripsi: 'Zakat yang dikeluarkan dari harta kekayaan yang telah mencapai nisab dan haul.',
      nisab: '85 gram emas atau setaranya',
      waktu: 'Sesudah satu tahun kepemilikan (haul)'
    }, {
      nama: 'Zakat Emas & Perak',
      deskripsi: 'Zakat khusus untuk emas dan perak yang merupakan bagian dari zakat maal.',
      nisab: 'Emas: 85g, Perak: 595g',
      waktu: 'Setelah haul (setahun)'
    }, {
      nama: 'Zakat Pertanian',
      deskripsi: 'Zakat hasil panen dari pertanian atau perkebunan yang telah mencapai nisab.',
      nisab: '5 wasaq (±750 kg)',
      waktu: 'Saat panen'
    }, {
      nama: 'Zakat Ternak',
      deskripsi: 'Zakat untuk ternak yang mencakup kambing, sapi, kuda, dan unta.',
      nisab: 'Berbeda untuk setiap jenis ternak',
      waktu: 'Setelah haul'
    }, {
      nama: 'Zakat Profesi',
      deskripsi: 'Zakat dari penghasilan profesional yang telah mencapai nisab selama setahun.',
      nisab: 'Setara dengan nisab emas',
      waktu: 'Setelah satu tahun'
    }];
  }
  goBack() {
    this.router.navigate(['/belajar']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarJenisPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarJenisPage)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: BelajarJenisPage,
    selectors: [["app-belajar-jenis"]],
    standalone: false,
    decls: 21,
    vars: 7,
    consts: [[3, "translucent"], ["slot", "start"], ["defaultHref", "/belajar"], [3, "fullscreen"], [1, "detail-container"], [1, "header-card"], [1, "header-icon"], [3, "name"], [1, "subtitle"], [1, "jenis-list"], ["class", "jenis-item-card", 4, "ngFor", "ngForOf"], [1, "button-section"], ["expand", "block", "fill", "solid", "color", "success", 3, "click"], ["name", "arrow-back-outline", "slot", "start"], [1, "jenis-item-card"], [1, "deskripsi"], [1, "info-badge"], [1, "badge-item"], ["name", "calculator-outline"], ["name", "calendar-outline"]],
    template: function BelajarJenisPage_Template(rf, ctx) {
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
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](16, BelajarJenisPage_div_16_Template, 14, 4, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "div", 11)(18, "ion-button", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function BelajarJenisPage_Template_ion_button_click_18_listener() {
          return ctx.goBack();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](19, "ion-icon", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, " Kembali ke Menu Belajar ");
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
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.jenisList);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonBackButton],
    styles: ["ion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #070707 0%, #00ddff 50%, #111312 100%) !important;\n  --padding-top: 16px;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1f7a1f 0%, #2e9e4e 100%);\n  color: white;\n  border-radius: 20px;\n  padding: 30px 20px;\n  text-align: center;\n  margin-bottom: 30px;\n  box-shadow: 0 8px 20px rgba(31, 122, 31, 0.3);\n  position: relative;\n  overflow: hidden;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50px;\n  right: -50px;\n  width: 150px;\n  height: 150px;\n  background: rgba(255, 255, 255, 0.1);\n  border-radius: 50%;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  margin-bottom: 15px;\n  animation: _ngcontent-%COMP%_bounce 2s infinite;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: #c8e6c9;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: bold;\n  margin: 0 0 10px 0;\n  letter-spacing: 0.5px;\n}\nion-content[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.9;\n  margin: 0;\n  line-height: 1.5;\n}\nion-content[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%] {\n  margin-bottom: 30px;\n}\nion-content[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 15px;\n  padding: 20px;\n  margin-bottom: 20px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n  border-left: 5px solid #1f7a1f;\n  transition: all 0.3s ease;\n}\nion-content[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-5px);\n  box-shadow: 0 8px 20px rgba(31, 122, 31, 0.15);\n}\nion-content[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  color: #1f7a1f;\n  margin: 0 0 10px 0;\n}\nion-content[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%]   .deskripsi[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #666;\n  line-height: 1.6;\n  margin: 0 0 15px 0;\n}\nion-content[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%]   .info-badge[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\nion-content[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%]   .info-badge[_ngcontent-%COMP%]   .badge-item[_ngcontent-%COMP%] {\n  background: #f0f9f0;\n  border-left: 3px solid #1f7a1f;\n  border-radius: 8px;\n  padding: 10px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\nion-content[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%]   .info-badge[_ngcontent-%COMP%]   .badge-item[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n  font-size: 18px;\n  flex-shrink: 0;\n}\nion-content[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%]   .info-badge[_ngcontent-%COMP%]   .badge-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #555;\n  line-height: 1.4;\n}\nion-content[_ngcontent-%COMP%]   .button-section[_ngcontent-%COMP%] {\n  margin: 30px 0 20px 0;\n}\nion-content[_ngcontent-%COMP%]   .button-section[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #1f7a1f 0%, #2e9e4e 100%);\n  --box-shadow: 0 4px 12px rgba(31, 122, 31, 0.3);\n  font-weight: 600;\n  height: 50px;\n}\nion-content[_ngcontent-%COMP%]   .button-section[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%]:active {\n  --box-shadow: 0 2px 6px rgba(31, 122, 31, 0.3);\n  transform: scale(0.98);\n}\n\n@keyframes _ngcontent-%COMP%_bounce {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-10px);\n  }\n}\n\n\n@media (max-width: 480px) {\n  .detail-container[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%] {\n    padding: 25px 15px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n    font-size: 48px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .jenis-list[_ngcontent-%COMP%]   .jenis-item-card[_ngcontent-%COMP%]   .info-badge[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (min-width: 768px) {\n  .detail-container[_ngcontent-%COMP%] {\n    max-width: 800px;\n    margin: 0 auto;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvYmVsYWphci1qZW5pcy9iZWxhamFyLWplbmlzLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLHVGQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFDRjtBQUNFO0VBQ0UsNkRBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSw2Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7QUFDSjtBQUNJO0VBQ0UsV0FBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtFQUNBLFlBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLG9DQUFBO0VBQ0Esa0JBQUE7QUFDTjtBQUVJO0VBQ0UsZUFBQTtFQUNBLG1CQUFBO0VBQ0EsNkJBQUE7QUFBTjtBQUVNO0VBQ0UsY0FBQTtBQUFSO0FBSUk7RUFDRSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLHFCQUFBO0FBRk47QUFLSTtFQUNFLGVBQUE7RUFDQSxZQUFBO0VBQ0EsU0FBQTtFQUNBLGdCQUFBO0FBSE47QUFPRTtFQUNFLG1CQUFBO0FBTEo7QUFPSTtFQUNFLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSwwQ0FBQTtFQUNBLDhCQUFBO0VBQ0EseUJBQUE7QUFMTjtBQU9NO0VBQ0UsMkJBQUE7RUFDQSw4Q0FBQTtBQUxSO0FBUU07RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7QUFOUjtBQVNNO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0FBUFI7QUFVTTtFQUNFLGFBQUE7RUFDQSw4QkFBQTtFQUNBLFNBQUE7QUFSUjtBQVVRO0VBQ0UsbUJBQUE7RUFDQSw4QkFBQTtFQUNBLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFFBQUE7QUFSVjtBQVVVO0VBQ0UsY0FBQTtFQUNBLGVBQUE7RUFDQSxjQUFBO0FBUlo7QUFXVTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsZ0JBQUE7QUFUWjtBQWdCRTtFQUNFLHFCQUFBO0FBZEo7QUFnQkk7RUFDRSwrREFBQTtFQUNBLCtDQUFBO0VBQ0EsZ0JBQUE7RUFDQSxZQUFBO0FBZE47QUFnQk07RUFDRSw4Q0FBQTtFQUNBLHNCQUFBO0FBZFI7O0FBb0JBO0VBQ0U7SUFDRSx3QkFBQTtFQWpCRjtFQW1CQTtJQUNFLDRCQUFBO0VBakJGO0FBQ0Y7QUFvQkEsc0JBQUE7QUFDQTtFQUNFO0lBQ0UsYUFBQTtFQWxCRjtFQW9CRTtJQUNFLGtCQUFBO0VBbEJKO0VBb0JJO0lBQ0UsZUFBQTtFQWxCTjtFQXFCSTtJQUNFLGVBQUE7RUFuQk47RUF1QkU7SUFDRSxhQUFBO0VBckJKO0VBdUJJO0lBQ0UsZUFBQTtFQXJCTjtFQXdCSTtJQUNFLDBCQUFBO0VBdEJOO0FBQ0Y7QUEyQkE7RUFDRTtJQUNFLGdCQUFBO0lBQ0EsY0FBQTtFQXpCRjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiaW9uLWNvbnRlbnQge1xyXG4gIC0tYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzA3MDcwNyAwJSwgIzAwZGRmZiA1MCUsICMxMTEzMTIgMTAwJSkgIWltcG9ydGFudDtcclxuICAtLXBhZGRpbmctdG9wOiAxNnB4O1xyXG4gIC0tcGFkZGluZy1ib3R0b206IDA7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcblxyXG4gIC5oZWFkZXItY2FyZCB7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmIDAlLCAjMmU5ZTRlIDEwMCUpO1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMjBweDtcclxuICAgIHBhZGRpbmc6IDMwcHggMjBweDtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgIG1hcmdpbi1ib3R0b206IDMwcHg7XHJcbiAgICBib3gtc2hhZG93OiAwIDhweCAyMHB4IHJnYmEoMzEsIDEyMiwgMzEsIDAuMyk7XHJcbiAgICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xyXG5cclxuICAgICY6OmJlZm9yZSB7XHJcbiAgICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgIHRvcDogLTUwcHg7XHJcbiAgICAgIHJpZ2h0OiAtNTBweDtcclxuICAgICAgd2lkdGg6IDE1MHB4O1xyXG4gICAgICBoZWlnaHQ6IDE1MHB4O1xyXG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSk7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICAgIH1cclxuXHJcbiAgICAuaGVhZGVyLWljb24ge1xyXG4gICAgICBmb250LXNpemU6IDY0cHg7XHJcbiAgICAgIG1hcmdpbi1ib3R0b206IDE1cHg7XHJcbiAgICAgIGFuaW1hdGlvbjogYm91bmNlIDJzIGluZmluaXRlO1xyXG5cclxuICAgICAgaW9uLWljb24ge1xyXG4gICAgICAgIGNvbG9yOiAjYzhlNmM5O1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgaDEge1xyXG4gICAgICBmb250LXNpemU6IDI4cHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xyXG4gICAgICBtYXJnaW46IDAgMCAxMHB4IDA7XHJcbiAgICAgIGxldHRlci1zcGFjaW5nOiAwLjVweDtcclxuICAgIH1cclxuXHJcbiAgICAuc3VidGl0bGUge1xyXG4gICAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICAgIG9wYWNpdHk6IDAuOTtcclxuICAgICAgbWFyZ2luOiAwO1xyXG4gICAgICBsaW5lLWhlaWdodDogMS41O1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLmplbmlzLWxpc3Qge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMzBweDtcclxuXHJcbiAgICAuamVuaXMtaXRlbS1jYXJkIHtcclxuICAgICAgYmFja2dyb3VuZDogd2hpdGU7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDE1cHg7XHJcbiAgICAgIHBhZGRpbmc6IDIwcHg7XHJcbiAgICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgICAgIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgwLCAwLCAwLCAwLjA4KTtcclxuICAgICAgYm9yZGVyLWxlZnQ6IDVweCBzb2xpZCAjMWY3YTFmO1xyXG4gICAgICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xyXG5cclxuICAgICAgJjpob3ZlciB7XHJcbiAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01cHgpO1xyXG4gICAgICAgIGJveC1zaGFkb3c6IDAgOHB4IDIwcHggcmdiYSgzMSwgMTIyLCAzMSwgMC4xNSk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGgzIHtcclxuICAgICAgICBmb250LXNpemU6IDE4cHg7XHJcbiAgICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgICAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgICAgICBtYXJnaW46IDAgMCAxMHB4IDA7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC5kZXNrcmlwc2kge1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgICAgICBjb2xvcjogIzY2NjtcclxuICAgICAgICBsaW5lLWhlaWdodDogMS42O1xyXG4gICAgICAgIG1hcmdpbjogMCAwIDE1cHggMDtcclxuICAgICAgfVxyXG5cclxuICAgICAgLmluZm8tYmFkZ2Uge1xyXG4gICAgICAgIGRpc3BsYXk6IGdyaWQ7XHJcbiAgICAgICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgMWZyO1xyXG4gICAgICAgIGdhcDogMTBweDtcclxuXHJcbiAgICAgICAgLmJhZGdlLWl0ZW0ge1xyXG4gICAgICAgICAgYmFja2dyb3VuZDogI2YwZjlmMDtcclxuICAgICAgICAgIGJvcmRlci1sZWZ0OiAzcHggc29saWQgIzFmN2ExZjtcclxuICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICAgICAgICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgICAgICAgIGdhcDogOHB4O1xyXG5cclxuICAgICAgICAgIGlvbi1pY29uIHtcclxuICAgICAgICAgICAgY29sb3I6ICMxZjdhMWY7XHJcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMThweDtcclxuICAgICAgICAgICAgZmxleC1zaHJpbms6IDA7XHJcbiAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgc3BhbiB7XHJcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMTJweDtcclxuICAgICAgICAgICAgY29sb3I6ICM1NTU7XHJcbiAgICAgICAgICAgIGxpbmUtaGVpZ2h0OiAxLjQ7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuYnV0dG9uLXNlY3Rpb24ge1xyXG4gICAgbWFyZ2luOiAzMHB4IDAgMjBweCAwO1xyXG5cclxuICAgIGlvbi1idXR0b24ge1xyXG4gICAgICAtLWJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxZjdhMWYgMCUsICMyZTllNGUgMTAwJSk7XHJcbiAgICAgIC0tYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDMxLCAxMjIsIDMxLCAwLjMpO1xyXG4gICAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgICBoZWlnaHQ6IDUwcHg7XHJcblxyXG4gICAgICAmOmFjdGl2ZSB7XHJcbiAgICAgICAgLS1ib3gtc2hhZG93OiAwIDJweCA2cHggcmdiYSgzMSwgMTIyLCAzMSwgMC4zKTtcclxuICAgICAgICB0cmFuc2Zvcm06IHNjYWxlKDAuOTgpO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIGJvdW5jZSB7XHJcbiAgMCUsIDEwMCUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gIH1cclxuICA1MCUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xMHB4KTtcclxuICB9XHJcbn1cclxuXHJcbi8qIFJlc3BvbnNpdmUgRGVzaWduICovXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA0ODBweCkge1xyXG4gIC5kZXRhaWwtY29udGFpbmVyIHtcclxuICAgIHBhZGRpbmc6IDE1cHg7XHJcblxyXG4gICAgLmhlYWRlci1jYXJkIHtcclxuICAgICAgcGFkZGluZzogMjVweCAxNXB4O1xyXG5cclxuICAgICAgaDEge1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMjJweDtcclxuICAgICAgfVxyXG5cclxuICAgICAgLmhlYWRlci1pY29uIHtcclxuICAgICAgICBmb250LXNpemU6IDQ4cHg7XHJcbiAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAuamVuaXMtbGlzdCAuamVuaXMtaXRlbS1jYXJkIHtcclxuICAgICAgcGFkZGluZzogMTVweDtcclxuXHJcbiAgICAgIGgzIHtcclxuICAgICAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC5pbmZvLWJhZGdlIHtcclxuICAgICAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuQG1lZGlhIChtaW4td2lkdGg6IDc2OHB4KSB7XHJcbiAgLmRldGFpbC1jb250YWluZXIge1xyXG4gICAgbWF4LXdpZHRoOiA4MDBweDtcclxuICAgIG1hcmdpbjogMCBhdXRvO1xyXG4gIH1cclxufVxyXG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_belajar-jenis_belajar-jenis_module_ts.js.map