"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_belajar-pengertian_belajar-pengertian_module_ts"],{

/***/ 5975
/*!*******************************************************************************!*\
  !*** ./src/app/pages/belajar-pengertian/belajar-pengertian-routing.module.ts ***!
  \*******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarPengertianPageRoutingModule: () => (/* binding */ BelajarPengertianPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _belajar_pengertian_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./belajar-pengertian.page */ 409);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _belajar_pengertian_page__WEBPACK_IMPORTED_MODULE_1__.BelajarPengertianPage
}];
class BelajarPengertianPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarPengertianPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarPengertianPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: BelajarPengertianPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](BelajarPengertianPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 4806
/*!***********************************************************************!*\
  !*** ./src/app/pages/belajar-pengertian/belajar-pengertian.module.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarPengertianPageModule: () => (/* binding */ BelajarPengertianPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _belajar_pengertian_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./belajar-pengertian-routing.module */ 5975);
/* harmony import */ var _belajar_pengertian_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./belajar-pengertian.page */ 409);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;






class BelajarPengertianPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarPengertianPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarPengertianPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: BelajarPengertianPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _belajar_pengertian_routing_module__WEBPACK_IMPORTED_MODULE_3__.BelajarPengertianPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](BelajarPengertianPageModule, {
    declarations: [_belajar_pengertian_page__WEBPACK_IMPORTED_MODULE_4__.BelajarPengertianPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _belajar_pengertian_routing_module__WEBPACK_IMPORTED_MODULE_3__.BelajarPengertianPageRoutingModule]
  });
})();

/***/ },

/***/ 409
/*!*********************************************************************!*\
  !*** ./src/app/pages/belajar-pengertian/belajar-pengertian.page.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BelajarPengertianPage: () => (/* binding */ BelajarPengertianPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;



class BelajarPengertianPage {
  constructor(router) {
    this.router = router;
    this.topik = {
      title: 'Pengertian Zakat',
      icon: 'book-outline',
      description: 'Memahami definisi dan makna zakat dalam Islam'
    };
    this.content = {
      definisi: `Zakat adalah salah satu rukun Islam yang berarti memberikan sebagian harta kepada mereka yang berhak. 
    Dalam bahasa Arab, "zakat" memiliki arti mensucikan dan bertambah. Zakat dikenal juga sebagai salah satu 
    dari lima pilar Islam yang wajib dijalankan oleh setiap Muslim yang telah memenuhi syarat.`,
      makna: `Makna zakat mencakup dua aspek:
    1. Aspek Spiritual: Mensucikan jiwa dan harta dari keserakahan dan sifat buruk
    2. Aspek Sosial: Membantu sesama Muslim yang membutuhkan dan menjaga stabilitas sosial`,
      dasar_hukum: `Zakat memiliki dasar hukum yang kuat dalam Islam:
    - Al-Quran: Surah At-Taubah ayat 60 - menyebutkan 8 golongan penerima zakat
    - Hadist: "Islam dibangun atas lima tiang: Syahadat, shalat, zakat, puasa, dan haji"
    - Ijma' (konsensus ulama): Semua ulama sepakat tentang kewajiban zakat`,
      kewajiban: `Zakat menjadi wajib ketika seseorang telah memenuhi kriteria:
    - Beragama Islam
    - Memiliki harta yang mencapai nisab (jumlah minimum)
    - Telah lewat satu tahun kepemilikan (haul)
    - Harta tersebut bukan untuk kebutuhan primer`,
      hikmah_zakat: `Hikmah zakat dalam Islam sangat besar:
    - Mengajarkan kasih sayang terhadap sesama
    - Membersihkan harta dari hak orang lain
    - Mengurangi kesenjangan sosial
    - Melatih kedisiplinan dan ketaatan kepada Allah`
    };
  }
  goBack() {
    this.router.navigate(['/belajar']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function BelajarPengertianPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || BelajarPengertianPage)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: BelajarPengertianPage,
    selectors: [["app-belajar-pengertian"]],
    standalone: false,
    decls: 59,
    vars: 11,
    consts: [[3, "translucent"], ["slot", "start"], ["defaultHref", "/belajar"], [3, "fullscreen"], [1, "detail-container"], [1, "header-card"], [1, "header-icon"], [3, "name"], [1, "subtitle"], [1, "content-section"], [1, "section-card"], [1, "section-header"], ["name", "information-circle-outline", 1, "section-icon"], [1, "section-content"], ["name", "bulb-outline", 1, "section-icon"], ["name", "book-outline", 1, "section-icon"], ["name", "checkmark-circle-outline", 1, "section-icon"], ["name", "heart-outline", 1, "section-icon"], [1, "button-section"], ["expand", "block", "fill", "solid", "color", "success", 3, "click"], ["name", "arrow-back-outline", "slot", "start"]],
    template: function BelajarPengertianPage_Template(rf, ctx) {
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
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 9)(16, "div", 10)(17, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](18, "ion-icon", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "Definisi");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "div", 10)(24, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](25, "ion-icon", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](27, "Makna Zakat");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "div", 13)(29, "pre");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](30);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](31, "div", 10)(32, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](33, "ion-icon", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](35, "Dasar Hukum");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](36, "div", 13)(37, "pre");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](39, "div", 10)(40, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](41, "ion-icon", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](42, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](43, "Kapan Zakat Wajib");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "div", 13)(45, "pre");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](46);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](47, "div", 10)(48, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](49, "ion-icon", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](50, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](51, "Hikmah Zakat");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](52, "div", 13)(53, "pre");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](54);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](55, "div", 18)(56, "ion-button", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function BelajarPengertianPage_Template_ion_button_click_56_listener() {
          return ctx.goBack();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](57, "ion-icon", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](58, " Kembali ke Menu Belajar ");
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
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.content.definisi, " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.content.makna);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.content.dasar_hukum);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.content.kewajiban);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.content.hikmah_zakat);
      }
    },
    dependencies: [_ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonBackButton],
    styles: ["ion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #070707 0%, #00ddff 50%, #111312 100%) !important;\n  --padding-top: 16px;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\nion-content[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background: radial-gradient(circle, rgba(255, 255, 255, 0.08) 1px, transparent 1px);\n  background-size: 50px 50px;\n  animation: _ngcontent-%COMP%_moveBackground 20s linear infinite;\n  z-index: 0;\n}\n\n@keyframes _ngcontent-%COMP%_moveBackground {\n  0% {\n    transform: translate(0, 0);\n  }\n  100% {\n    transform: translate(50px, 50px);\n  }\n}\n.detail-container[_ngcontent-%COMP%] {\n  background: transparent;\n  min-height: 100vh;\n  padding: 20px;\n  position: relative;\n  z-index: 1;\n}\n.detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(0, 50, 80, 0.7), rgba(0, 100, 150, 0.7));\n  color: white;\n  border-radius: 24px;\n  padding: 35px 20px;\n  text-align: center;\n  margin-bottom: 30px;\n  box-shadow: 0 12px 32px rgba(0, 221, 255, 0.2);\n  position: relative;\n  overflow: hidden;\n  border: 2px solid rgba(0, 221, 255, 0.3);\n  -webkit-backdrop-filter: blur(15px);\n          backdrop-filter: blur(15px);\n  animation: _ngcontent-%COMP%_slideInDown 0.6s ease-out;\n}\n.detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50px;\n  right: -50px;\n  width: 150px;\n  height: 150px;\n  background: rgba(0, 221, 255, 0.1);\n  border-radius: 50%;\n}\n.detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n  font-size: 72px;\n  margin-bottom: 15px;\n  animation: _ngcontent-%COMP%_bounce 2s infinite;\n  filter: drop-shadow(0 4px 12px rgba(0, 221, 255, 0.3));\n}\n.detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 900;\n  margin: 0 0 12px 0;\n  letter-spacing: 1px;\n  color: #ffffff;\n  text-shadow: 0 3px 12px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 221, 255, 0.3);\n}\n.detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  font-size: 15px;\n  opacity: 0.95;\n  margin: 0;\n  line-height: 1.6;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.95);\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);\n}\n.detail-container[_ngcontent-%COMP%]   .content-section[_ngcontent-%COMP%] {\n  margin-bottom: 30px;\n  position: relative;\n  z-index: 1;\n}\n.detail-container[_ngcontent-%COMP%]   .content-section[_ngcontent-%COMP%]   .section-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.95);\n  border-radius: 18px;\n  padding: 22px;\n  margin-bottom: 20px;\n  box-shadow: 0 6px 20px rgba(0, 221, 255, 0.12);\n  border: 1px solid rgba(0, 221, 255, 0.15);\n  border-left: 5px solid #0f7938;\n  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n  animation: _ngcontent-%COMP%_fadeInUp 0.6s ease-out backwards;\n}\n.detail-container[_ngcontent-%COMP%]   .content-section[_ngcontent-%COMP%]   .section-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 32px rgba(0, 221, 255, 0.25);\n  border-left-color: #00ddff;\n}\n.detail-container[_ngcontent-%COMP%]   .content-section[_ngcontent-%COMP%]   .section-card[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-bottom: 16px;\n}\n.detail-container[_ngcontent-%COMP%]   .content-section[_ngcontent-%COMP%]   .section-card[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   .section-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  color: #0f7938;\n  flex-shrink: 0;\n  width: 40px;\n  height: 40px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(15, 121, 56, 0.1);\n  border-radius: 10px;\n}\n.detail-container[_ngcontent-%COMP%]   .content-section[_ngcontent-%COMP%]   .section-card[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n  color: #0d5a2f;\n  margin: 0;\n  letter-spacing: 0.3px;\n}\n.detail-container[_ngcontent-%COMP%]   .content-section[_ngcontent-%COMP%]   .section-card[_ngcontent-%COMP%]   .section-content[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #333;\n  line-height: 1.8;\n  font-weight: 500;\n  letter-spacing: 0.2px;\n}\n.detail-container[_ngcontent-%COMP%]   .content-section[_ngcontent-%COMP%]   .section-card[_ngcontent-%COMP%]   .section-content[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%] {\n  font-family: inherit;\n  white-space: pre-wrap;\n  word-wrap: break-word;\n  margin: 0;\n}\n.detail-container[_ngcontent-%COMP%]   .button-section[_ngcontent-%COMP%] {\n  margin: 30px 0 20px 0;\n  position: relative;\n  z-index: 1;\n}\n.detail-container[_ngcontent-%COMP%]   .button-section[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #0f7938 0%, #1a9a4d 100%);\n  --box-shadow: 0 6px 20px rgba(15, 121, 56, 0.3);\n  --border-radius: 12px;\n  font-weight: 700;\n  font-size: 16px;\n  height: 52px;\n  letter-spacing: 0.5px;\n  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.detail-container[_ngcontent-%COMP%]   .button-section[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%]:hover {\n  --box-shadow: 0 10px 32px rgba(15, 121, 56, 0.4);\n  transform: translateY(-2px);\n}\n.detail-container[_ngcontent-%COMP%]   .button-section[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%]:active {\n  --box-shadow: 0 3px 12px rgba(15, 121, 56, 0.3);\n  transform: translateY(0);\n}\n\n@keyframes _ngcontent-%COMP%_bounce {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-10px);\n  }\n}\n@keyframes _ngcontent-%COMP%_slideInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n\n@media (max-width: 480px) {\n  .detail-container[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%] {\n    padding: 25px 15px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .header-card[_ngcontent-%COMP%]   .header-icon[_ngcontent-%COMP%] {\n    font-size: 48px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .content-section[_ngcontent-%COMP%]   .section-card[_ngcontent-%COMP%] {\n    padding: 15px;\n  }\n  .detail-container[_ngcontent-%COMP%]   .content-section[_ngcontent-%COMP%]   .section-card[_ngcontent-%COMP%]   .section-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n@media (min-width: 768px) {\n  .detail-container[_ngcontent-%COMP%] {\n    max-width: 800px;\n    margin: 0 auto;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvYmVsYWphci1wZW5nZXJ0aWFuL2JlbGFqYXItcGVuZ2VydGlhbi5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSx1RkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0FBQ0Y7QUFFRTtFQUNFLFdBQUE7RUFDQSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxVQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxtRkFBQTtFQUNBLDBCQUFBO0VBQ0EsNkNBQUE7RUFDQSxVQUFBO0FBQUo7O0FBSUE7RUFDRTtJQUNFLDBCQUFBO0VBREY7RUFHQTtJQUNFLGdDQUFBO0VBREY7QUFDRjtBQUlBO0VBQ0UsdUJBQUE7RUFDQSxpQkFBQTtFQUNBLGFBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUFGRjtBQUlFO0VBQ0UsaUZBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSw4Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSx3Q0FBQTtFQUNBLG1DQUFBO1VBQUEsMkJBQUE7RUFDQSxvQ0FBQTtBQUZKO0FBSUk7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0EsWUFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0NBQUE7RUFDQSxrQkFBQTtBQUZOO0FBS0k7RUFDRSxlQUFBO0VBQ0EsbUJBQUE7RUFDQSw2QkFBQTtFQUNBLHNEQUFBO0FBSE47QUFLTTtFQUNFLGNBQUE7QUFIUjtBQU9JO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0VBQ0Esa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGNBQUE7RUFDQSwyRUFBQTtBQUxOO0FBUUk7RUFDRSxlQUFBO0VBQ0EsYUFBQTtFQUNBLFNBQUE7RUFDQSxnQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5Q0FBQTtBQU5OO0FBVUU7RUFDRSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQVJKO0FBVUk7RUFDRSxxQ0FBQTtFQUNBLG1CQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsOENBQUE7RUFDQSx5Q0FBQTtFQUNBLDhCQUFBO0VBQ0Esc0RBQUE7RUFDQSxtQ0FBQTtVQUFBLDJCQUFBO0VBQ0EsMkNBQUE7QUFSTjtBQVVNO0VBQ0UsMkJBQUE7RUFDQSwrQ0FBQTtFQUNBLDBCQUFBO0FBUlI7QUFXTTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxtQkFBQTtBQVRSO0FBV1E7RUFDRSxlQUFBO0VBQ0EsY0FBQTtFQUNBLGNBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0Esa0NBQUE7RUFDQSxtQkFBQTtBQVRWO0FBWVE7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0EsU0FBQTtFQUNBLHFCQUFBO0FBVlY7QUFjTTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0FBWlI7QUFjUTtFQUNFLG9CQUFBO0VBQ0EscUJBQUE7RUFDQSxxQkFBQTtFQUNBLFNBQUE7QUFaVjtBQWtCRTtFQUNFLHFCQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0FBaEJKO0FBa0JJO0VBQ0UsK0RBQUE7RUFDQSwrQ0FBQTtFQUNBLHFCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsWUFBQTtFQUNBLHFCQUFBO0VBQ0Esc0RBQUE7QUFoQk47QUFrQk07RUFDRSxnREFBQTtFQUNBLDJCQUFBO0FBaEJSO0FBbUJNO0VBQ0UsK0NBQUE7RUFDQSx3QkFBQTtBQWpCUjs7QUF1QkE7RUFDRTtJQUNFLHdCQUFBO0VBcEJGO0VBc0JBO0lBQ0UsNEJBQUE7RUFwQkY7QUFDRjtBQXVCQTtFQUNFO0lBQ0UsVUFBQTtJQUNBLDRCQUFBO0VBckJGO0VBdUJBO0lBQ0UsVUFBQTtJQUNBLHdCQUFBO0VBckJGO0FBQ0Y7QUF3QkE7RUFDRTtJQUNFLFVBQUE7SUFDQSwyQkFBQTtFQXRCRjtFQXdCQTtJQUNFLFVBQUE7SUFDQSx3QkFBQTtFQXRCRjtBQUNGO0FBeUJBLHNCQUFBO0FBQ0E7RUFDRTtJQUNFLGFBQUE7RUF2QkY7RUF5QkU7SUFDRSxrQkFBQTtFQXZCSjtFQXlCSTtJQUNFLGVBQUE7RUF2Qk47RUEwQkk7SUFDRSxlQUFBO0VBeEJOO0VBNEJFO0lBQ0UsYUFBQTtFQTFCSjtFQTRCSTtJQUNFLGVBQUE7RUExQk47QUFDRjtBQStCQTtFQUNFO0lBQ0UsZ0JBQUE7SUFDQSxjQUFBO0VBN0JGO0FBQ0YiLCJzb3VyY2VzQ29udGVudCI6WyJpb24tY29udGVudCB7XHJcbiAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMDcwNzA3IDAlLCAjMDBkZGZmIDUwJSwgIzExMTMxMiAxMDAlKSAhaW1wb3J0YW50O1xyXG4gIC0tcGFkZGluZy10b3A6IDE2cHg7XHJcbiAgLS1wYWRkaW5nLWJvdHRvbTogMDtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuXHJcbiAgLy8gQW5pbWF0ZWQgYmFja2dyb3VuZFxyXG4gICY6OmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiAnJztcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRvcDogLTUwJTtcclxuICAgIGxlZnQ6IC01MCU7XHJcbiAgICB3aWR0aDogMjAwJTtcclxuICAgIGhlaWdodDogMjAwJTtcclxuICAgIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudChjaXJjbGUsIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCkgMXB4LCB0cmFuc3BhcmVudCAxcHgpO1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiA1MHB4IDUwcHg7XHJcbiAgICBhbmltYXRpb246IG1vdmVCYWNrZ3JvdW5kIDIwcyBsaW5lYXIgaW5maW5pdGU7XHJcbiAgICB6LWluZGV4OiAwO1xyXG4gIH1cclxufVxyXG5cclxuQGtleWZyYW1lcyBtb3ZlQmFja2dyb3VuZCB7XHJcbiAgMCUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgMCk7XHJcbiAgfVxyXG4gIDEwMCUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoNTBweCwgNTBweCk7XHJcbiAgfVxyXG59XHJcblxyXG4uZGV0YWlsLWNvbnRhaW5lciB7XHJcbiAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XHJcbiAgbWluLWhlaWdodDogMTAwdmg7XHJcbiAgcGFkZGluZzogMjBweDtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgei1pbmRleDogMTtcclxuXHJcbiAgLmhlYWRlci1jYXJkIHtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMCwgNTAsIDgwLCAwLjcpLCByZ2JhKDAsIDEwMCwgMTUwLCAwLjcpKTtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDI0cHg7XHJcbiAgICBwYWRkaW5nOiAzNXB4IDIwcHg7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAzMHB4O1xyXG4gICAgYm94LXNoYWRvdzogMCAxMnB4IDMycHggcmdiYSgwLCAyMjEsIDI1NSwgMC4yKTtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgICBib3JkZXI6IDJweCBzb2xpZCByZ2JhKDAsIDIyMSwgMjU1LCAwLjMpO1xyXG4gICAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDE1cHgpO1xyXG4gICAgYW5pbWF0aW9uOiBzbGlkZUluRG93biAwLjZzIGVhc2Utb3V0O1xyXG5cclxuICAgICY6OmJlZm9yZSB7XHJcbiAgICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgIHRvcDogLTUwcHg7XHJcbiAgICAgIHJpZ2h0OiAtNTBweDtcclxuICAgICAgd2lkdGg6IDE1MHB4O1xyXG4gICAgICBoZWlnaHQ6IDE1MHB4O1xyXG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDAsIDIyMSwgMjU1LCAwLjEpO1xyXG4gICAgICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgICB9XHJcblxyXG4gICAgLmhlYWRlci1pY29uIHtcclxuICAgICAgZm9udC1zaXplOiA3MnB4O1xyXG4gICAgICBtYXJnaW4tYm90dG9tOiAxNXB4O1xyXG4gICAgICBhbmltYXRpb246IGJvdW5jZSAycyBpbmZpbml0ZTtcclxuICAgICAgZmlsdGVyOiBkcm9wLXNoYWRvdygwIDRweCAxMnB4IHJnYmEoMCwgMjIxLCAyNTUsIDAuMykpO1xyXG5cclxuICAgICAgaW9uLWljb24ge1xyXG4gICAgICAgIGNvbG9yOiAjZmZmZmZmO1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgaDEge1xyXG4gICAgICBmb250LXNpemU6IDMycHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA5MDA7XHJcbiAgICAgIG1hcmdpbjogMCAwIDEycHggMDtcclxuICAgICAgbGV0dGVyLXNwYWNpbmc6IDFweDtcclxuICAgICAgY29sb3I6ICNmZmZmZmY7XHJcbiAgICAgIHRleHQtc2hhZG93OiAwIDNweCAxMnB4IHJnYmEoMCwgMCwgMCwgMC41KSwgMCAwIDIwcHggcmdiYSgwLCAyMjEsIDI1NSwgMC4zKTtcclxuICAgIH1cclxuXHJcbiAgICAuc3VidGl0bGUge1xyXG4gICAgICBmb250LXNpemU6IDE1cHg7XHJcbiAgICAgIG9wYWNpdHk6IDAuOTU7XHJcbiAgICAgIG1hcmdpbjogMDtcclxuICAgICAgbGluZS1oZWlnaHQ6IDEuNjtcclxuICAgICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICAgICAgY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC45NSk7XHJcbiAgICAgIHRleHQtc2hhZG93OiAwIDJweCA4cHggcmdiYSgwLCAwLCAwLCAwLjMpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLmNvbnRlbnQtc2VjdGlvbiB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAzMHB4O1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgei1pbmRleDogMTtcclxuXHJcbiAgICAuc2VjdGlvbi1jYXJkIHtcclxuICAgICAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjk1KTtcclxuICAgICAgYm9yZGVyLXJhZGl1czogMThweDtcclxuICAgICAgcGFkZGluZzogMjJweDtcclxuICAgICAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICAgICAgYm94LXNoYWRvdzogMCA2cHggMjBweCByZ2JhKDAsIDIyMSwgMjU1LCAwLjEyKTtcclxuICAgICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgwLCAyMjEsIDI1NSwgMC4xNSk7XHJcbiAgICAgIGJvcmRlci1sZWZ0OiA1cHggc29saWQgIzBmNzkzODtcclxuICAgICAgdHJhbnNpdGlvbjogYWxsIDAuNHMgY3ViaWMtYmV6aWVyKDAuMzQsIDEuNTYsIDAuNjQsIDEpO1xyXG4gICAgICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTBweCk7XHJcbiAgICAgIGFuaW1hdGlvbjogZmFkZUluVXAgMC42cyBlYXNlLW91dCBiYWNrd2FyZHM7XHJcblxyXG4gICAgICAmOmhvdmVyIHtcclxuICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTZweCk7XHJcbiAgICAgICAgYm94LXNoYWRvdzogMCAxMnB4IDMycHggcmdiYSgwLCAyMjEsIDI1NSwgMC4yNSk7XHJcbiAgICAgICAgYm9yZGVyLWxlZnQtY29sb3I6ICMwMGRkZmY7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC5zZWN0aW9uLWhlYWRlciB7XHJcbiAgICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgICAgIGdhcDogMTRweDtcclxuICAgICAgICBtYXJnaW4tYm90dG9tOiAxNnB4O1xyXG5cclxuICAgICAgICAuc2VjdGlvbi1pY29uIHtcclxuICAgICAgICAgIGZvbnQtc2l6ZTogMjZweDtcclxuICAgICAgICAgIGNvbG9yOiAjMGY3OTM4O1xyXG4gICAgICAgICAgZmxleC1zaHJpbms6IDA7XHJcbiAgICAgICAgICB3aWR0aDogNDBweDtcclxuICAgICAgICAgIGhlaWdodDogNDBweDtcclxuICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICAgICAgICBiYWNrZ3JvdW5kOiByZ2JhKDE1LCAxMjEsIDU2LCAwLjEpO1xyXG4gICAgICAgICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGgyIHtcclxuICAgICAgICAgIGZvbnQtc2l6ZTogMThweDtcclxuICAgICAgICAgIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgICAgICAgICBjb2xvcjogIzBkNWEyZjtcclxuICAgICAgICAgIG1hcmdpbjogMDtcclxuICAgICAgICAgIGxldHRlci1zcGFjaW5nOiAwLjNweDtcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC5zZWN0aW9uLWNvbnRlbnQge1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgICAgICBjb2xvcjogIzMzMztcclxuICAgICAgICBsaW5lLWhlaWdodDogMS44O1xyXG4gICAgICAgIGZvbnQtd2VpZ2h0OiA1MDA7XHJcbiAgICAgICAgbGV0dGVyLXNwYWNpbmc6IDAuMnB4O1xyXG5cclxuICAgICAgICBwcmUge1xyXG4gICAgICAgICAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XHJcbiAgICAgICAgICB3aGl0ZS1zcGFjZTogcHJlLXdyYXA7XHJcbiAgICAgICAgICB3b3JkLXdyYXA6IGJyZWFrLXdvcmQ7XHJcbiAgICAgICAgICBtYXJnaW46IDA7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuYnV0dG9uLXNlY3Rpb24ge1xyXG4gICAgbWFyZ2luOiAzMHB4IDAgMjBweCAwO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gICAgei1pbmRleDogMTtcclxuXHJcbiAgICBpb24tYnV0dG9uIHtcclxuICAgICAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMGY3OTM4IDAlLCAjMWE5YTRkIDEwMCUpO1xyXG4gICAgICAtLWJveC1zaGFkb3c6IDAgNnB4IDIwcHggcmdiYSgxNSwgMTIxLCA1NiwgMC4zKTtcclxuICAgICAgLS1ib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gICAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICAgIGhlaWdodDogNTJweDtcclxuICAgICAgbGV0dGVyLXNwYWNpbmc6IDAuNXB4O1xyXG4gICAgICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSk7XHJcblxyXG4gICAgICAmOmhvdmVyIHtcclxuICAgICAgICAtLWJveC1zaGFkb3c6IDAgMTBweCAzMnB4IHJnYmEoMTUsIDEyMSwgNTYsIDAuNCk7XHJcbiAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICAmOmFjdGl2ZSB7XHJcbiAgICAgICAgLS1ib3gtc2hhZG93OiAwIDNweCAxMnB4IHJnYmEoMTUsIDEyMSwgNTYsIDAuMyk7XHJcbiAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIGJvdW5jZSB7XHJcbiAgMCUsIDEwMCUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gIH1cclxuICA1MCUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xMHB4KTtcclxuICB9XHJcbn1cclxuXHJcbkBrZXlmcmFtZXMgc2xpZGVJbkRvd24ge1xyXG4gIGZyb20ge1xyXG4gICAgb3BhY2l0eTogMDtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMzBweCk7XHJcbiAgfVxyXG4gIHRvIHtcclxuICAgIG9wYWNpdHk6IDE7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XHJcbiAgfVxyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIGZhZGVJblVwIHtcclxuICBmcm9tIHtcclxuICAgIG9wYWNpdHk6IDA7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMjBweCk7XHJcbiAgfVxyXG4gIHRvIHtcclxuICAgIG9wYWNpdHk6IDE7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XHJcbiAgfVxyXG59XHJcblxyXG4vKiBSZXNwb25zaXZlIERlc2lnbiAqL1xyXG5AbWVkaWEgKG1heC13aWR0aDogNDgwcHgpIHtcclxuICAuZGV0YWlsLWNvbnRhaW5lciB7XHJcbiAgICBwYWRkaW5nOiAxNXB4O1xyXG5cclxuICAgIC5oZWFkZXItY2FyZCB7XHJcbiAgICAgIHBhZGRpbmc6IDI1cHggMTVweDtcclxuXHJcbiAgICAgIGgxIHtcclxuICAgICAgICBmb250LXNpemU6IDIycHg7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC5oZWFkZXItaWNvbiB7XHJcbiAgICAgICAgZm9udC1zaXplOiA0OHB4O1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLmNvbnRlbnQtc2VjdGlvbiAuc2VjdGlvbi1jYXJkIHtcclxuICAgICAgcGFkZGluZzogMTVweDtcclxuXHJcbiAgICAgIC5zZWN0aW9uLWhlYWRlciBoMiB7XHJcbiAgICAgICAgZm9udC1zaXplOiAxNnB4O1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG5AbWVkaWEgKG1pbi13aWR0aDogNzY4cHgpIHtcclxuICAuZGV0YWlsLWNvbnRhaW5lciB7XHJcbiAgICBtYXgtd2lkdGg6IDgwMHB4O1xyXG4gICAgbWFyZ2luOiAwIGF1dG87XHJcbiAgfVxyXG59XHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_belajar-pengertian_belajar-pengertian_module_ts.js.map