"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_dalil_dalil_module_ts"],{

/***/ 3447
/*!*****************************************************!*\
  !*** ./src/app/pages/dalil/dalil-routing.module.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DalilPageRoutingModule: () => (/* binding */ DalilPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _dalil_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dalil.page */ 2457);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _dalil_page__WEBPACK_IMPORTED_MODULE_1__.DalilPage
}];
class DalilPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function DalilPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || DalilPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: DalilPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](DalilPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 326
/*!*********************************************!*\
  !*** ./src/app/pages/dalil/dalil.module.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DalilPageModule: () => (/* binding */ DalilPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _dalil_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./dalil-routing.module */ 3447);
/* harmony import */ var _dalil_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./dalil.page */ 2457);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;






class DalilPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function DalilPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || DalilPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: DalilPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _dalil_routing_module__WEBPACK_IMPORTED_MODULE_3__.DalilPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](DalilPageModule, {
    declarations: [_dalil_page__WEBPACK_IMPORTED_MODULE_4__.DalilPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _dalil_routing_module__WEBPACK_IMPORTED_MODULE_3__.DalilPageRoutingModule]
  });
})();

/***/ },

/***/ 2457
/*!*******************************************!*\
  !*** ./src/app/pages/dalil/dalil.page.ts ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DalilPage: () => (/* binding */ DalilPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;




function DalilPage_button_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function DalilPage_button_16_Template_button_click_0_listener() {
      const category_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.filterByCategory(category_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const category_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("active", ctx_r2.isSelected(category_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", category_r2, " ");
  }
}
function DalilPage_div_18_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 27)(1, "p", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const dalil_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](dalil_r4.arabicText);
  }
}
function DalilPage_div_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 16)(1, "div", 17)(2, "div", 18)(3, "h3", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 20)(6, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](9, "ion-icon", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "div", 24)(11, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](13, DalilPage_div_18_div_13_Template, 3, 1, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "div", 26)(15, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const dalil_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](dalil_r4.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](dalil_r4.category);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("hadits", dalil_r4.hadits);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("name", dalil_r4.hadits ? "book-outline" : "text-outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](dalil_r4.source);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", dalil_r4.arabicText);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](dalil_r4.text);
  }
}
function DalilPage_div_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "ion-icon", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Tidak ada dalil untuk kategori ini");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
}
class DalilPage {
  constructor(router) {
    this.router = router;
    this.dalilList = [{
      id: 1,
      title: 'Wajibnya Zakat',
      category: 'Kewajiban',
      source: 'QS. At-Taubah: 103',
      arabicText: 'خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا',
      text: '"Ambillah zakat dari sebagian harta mereka, dengan zakat itu kamu membersihkan dan mensucikan mereka..."',
      hadits: false
    }, {
      id: 2,
      title: 'Pentingnya Zakat',
      category: 'Keutamaan',
      source: 'QS. Al-Baqarah: 277',
      arabicText: 'إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَأَقَامُوا الصَّلَاةَ وَآتَوُا الزَّكَاةَ لَهُمْ أَجْرُهُمْ عِندَ رَبِّهِمْ',
      text: '"Sesungguhnya orang-orang yang beriman, mengerjakan amal saleh, mendirikan shalat dan menunaikan zakat mendapat pahala dari Tuhan mereka..."',
      hadits: false
    }, {
      id: 3,
      title: 'Mustahik Zakat',
      category: 'Penerima',
      source: 'QS. At-Taubah: 60',
      arabicText: 'إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ',
      text: '"Sesungguhnya zakat-zakat itu, hanyalah untuk orang-orang fakir, orang-orang miskin, pengurus-pengurus zakat, para muallaf, orang-orang yang berutang, untuk jalan Allah dan orang-orang yang dalam perjalanan, sebagai suatu ketetapan yang diwajibkan Allah..."',
      hadits: false
    }, {
      id: 4,
      title: 'Kejujuran dalam Zakat',
      category: 'Etika',
      source: 'Hadis Riwayat Muslim',
      arabicText: 'من كان صادقاً دخل الجنة، ومن كان كاذباً دخل النار',
      text: '"Dari Abu Hurairah r.a. bahwa Nabi saw. bersabda: Barangsiapa yang jujur, ia akan masuk surga dan barangsiapa yang berkhianat, ia akan masuk neraka."',
      hadits: true
    }, {
      id: 5,
      title: 'Zakat Fitrah',
      category: 'Jenis Zakat',
      source: 'QS. Al-Bayyinah: 5',
      arabicText: 'وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ',
      text: '"Padahal mereka hanya disuruh menyembah Allah dengan mengikhlaskan ketaatan kepada-Nya dalam agama yang lurus, dan melaksanakan shalat, dan menunaikan zakat; dan yang demikian itulah agama yang lurus."',
      hadits: false
    }, {
      id: 6,
      title: 'Mahrom Zakat',
      category: 'Ketentuan',
      source: 'Hadis Riwayat Abu Daud',
      arabicText: 'نهى رسول الله صلى الله عليه وسلم أن تؤخذ الصدقة من غني وتعطى لغني',
      text: '"Dari Abdullah bin Umar r.a. bahwa Nabi saw. melarang mengambil sedekah dari orang kaya dan diberikan kepada orang kaya lainnya."',
      hadits: true
    }, {
      id: 7,
      title: 'Zakat Mal',
      category: 'Jenis Zakat',
      source: 'QS. Al-Ankabut: 58',
      arabicText: 'وَلَا تُؤْتُوا السُّفَهَاءَ أَمْوَالَكُمُ الَّتِي جَعَلَ اللَّهُ لَكُمْ قِيَاماً',
      text: '"Dan janganlah sekali-kali mengambil hartanya sebagai ganti apa yang dapat kamu sumbangkan, kecuali dengan kerelaan dari mereka..."',
      hadits: false
    }, {
      id: 8,
      title: 'Pahala Memberi Zakat',
      category: 'Keutamaan',
      source: 'Hadis Riwayat Tirmidzi',
      arabicText: 'الصدقة تطفيء غضب الرب وتدفع ميتة السوء',
      text: '"Dari Abu Hurairah r.a. dari Nabi saw. bersabda: Sedekah itu melindungi dari musibah dan perbuatan dosa dari api neraka."',
      hadits: true
    }];
    this.selectedCategory = null;
    this.categories = ['Semua', 'Kewajiban', 'Keutamaan', 'Penerima', 'Etika', 'Jenis Zakat', 'Ketentuan'];
  }
  ngOnInit() {}
  goBack() {
    this.router.navigate(['/home']);
  }
  filterByCategory(category) {
    this.selectedCategory = this.selectedCategory === category ? null : category;
  }
  getFilteredDalil() {
    if (!this.selectedCategory || this.selectedCategory === 'Semua') {
      return this.dalilList;
    }
    return this.dalilList.filter(item => item.category === this.selectedCategory);
  }
  isSelected(category) {
    return this.selectedCategory === category;
  }
  static #_ = _staticBlock = () => (this.ɵfac = function DalilPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || DalilPage)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: DalilPage,
    selectors: [["app-dalil"]],
    standalone: false,
    decls: 20,
    vars: 5,
    consts: [[3, "translucent"], ["color", "success"], ["slot", "start"], ["defaultHref", "/home", "text", ""], [1, "ion-text-center"], [1, "dalil-content", 3, "fullscreen"], [1, "content-container"], [1, "header-image"], ["src", "assets/dalil.png", "alt", "Dalil"], [1, "header-section"], [1, "filter-buttons"], ["class", "filter-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "dalil-list"], ["class", "dalil-card", 4, "ngFor", "ngForOf"], ["class", "empty-state", 4, "ngIf"], [1, "filter-btn", 3, "click"], [1, "dalil-card"], [1, "dalil-header"], [1, "header-info"], [1, "dalil-title"], [1, "category-badge"], [1, "category-text"], [1, "source-badge"], [3, "name"], [1, "dalil-source"], ["class", "dalil-arabic", 4, "ngIf"], [1, "dalil-text"], [1, "dalil-arabic"], [1, "arabic-text"], [1, "empty-state"], ["name", "search-outline"]],
    template: function DalilPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Dalil");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "ion-content", 5)(7, "div", 6)(8, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](9, "img", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "div", 9)(11, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12, "Dalil Al-Quran & Hadits");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "Rujukan ayat dan hadits tentang zakat");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](16, DalilPage_button_16_Template, 2, 3, "button", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](17, "div", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](18, DalilPage_div_18_Template, 17, 8, "div", 13)(19, DalilPage_div_19_Template, 4, 0, "div", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.categories);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.getFilteredDalil());
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.getFilteredDalil().length === 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonBackButton],
    styles: [".dalil-content[_ngcontent-%COMP%] {\n  --background: #f5f7fa;\n  --padding: 0;\n}\n\nion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #070707 0%, #00ddff 50%, #111312 100%) !important;\n  --padding-top: 16px;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\nion-content[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background: radial-gradient(circle, rgba(255, 255, 255, 0.08) 1px, transparent 1px);\n  background-size: 50px 50px;\n  animation: _ngcontent-%COMP%_moveBackground 20s linear infinite;\n  z-index: 0;\n}\n\n@keyframes _ngcontent-%COMP%_moveBackground {\n  0% {\n    transform: translate(0, 0);\n  }\n  100% {\n    transform: translate(50px, 50px);\n  }\n}\n.content-container[_ngcontent-%COMP%] {\n  padding: 20px 15px 30px;\n  position: relative;\n  z-index: 1;\n}\n\n.header-image[_ngcontent-%COMP%] {\n  text-align: center;\n  margin: 0 auto 22px auto;\n  padding: 14px 12px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.97), rgba(247, 252, 253, 0.95));\n  animation: _ngcontent-%COMP%_fadeInDown 0.6s ease-out;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  border-radius: 24px;\n  box-shadow: 0 12px 32px rgba(0, 221, 255, 0.18);\n  border: 1px solid rgba(181, 234, 242, 0.5);\n  position: relative;\n  max-width: 260px;\n  width: 100%;\n  left: 50%;\n  transform: translateX(-50%);\n  box-sizing: border-box;\n  overflow: hidden;\n}\n@keyframes _ngcontent-%COMP%_fadeInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-15px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-width: 240px;\n  width: 100%;\n  height: auto;\n  max-height: 180px;\n  border-radius: 14px;\n  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);\n  border: 1px solid rgba(0, 221, 255, 0.1);\n  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  display: block;\n}\n.header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:hover {\n  transform: scale(1.03);\n  box-shadow: 0 10px 24px rgba(0, 221, 255, 0.2);\n}\n\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 28px;\n  padding: 22px 20px;\n  background: linear-gradient(135deg, rgba(10, 108, 141, 0.92), rgba(8, 151, 193, 0.88));\n  border-radius: 20px;\n  border: 1px solid rgba(160, 240, 255, 0.3);\n  animation: _ngcontent-%COMP%_fadeInUp 0.6s ease-out 0.2s backwards;\n  -webkit-backdrop-filter: blur(15px);\n          backdrop-filter: blur(15px);\n  box-shadow: 0 12px 28px rgba(0, 76, 109, 0.2);\n  position: relative;\n  overflow: hidden;\n}\n@keyframes _ngcontent-%COMP%_fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(15px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 900;\n  color: #ffffff;\n  margin: 0 0 10px 0;\n  letter-spacing: 0.3px;\n  text-shadow: 0 3px 12px rgba(0, 0, 0, 0.3);\n  line-height: 1.25;\n}\n.header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: rgba(245, 252, 255, 0.95);\n  margin: 0;\n  font-weight: 600;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);\n}\n\n.filter-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-bottom: 20px;\n  overflow-x: auto;\n  padding-bottom: 8px;\n  scroll-behavior: smooth;\n}\n.filter-buttons[_ngcontent-%COMP%]::-webkit-scrollbar {\n  height: 4px;\n}\n.filter-buttons[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.filter-buttons[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #c0c0c0;\n  border-radius: 4px;\n}\n\n.filter-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 10px 16px;\n  border: 2px solid rgba(255, 255, 255, 0.4);\n  background: rgba(0, 100, 150, 0.3);\n  color: #ffffff;\n  border-radius: 24px;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  white-space: nowrap;\n  letter-spacing: 0.3px;\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);\n}\n.filter-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 150, 200, 0.5);\n  border-color: #00ddff;\n  box-shadow: 0 4px 12px rgba(0, 221, 255, 0.3);\n  transform: translateY(-2px);\n  color: #ffffff;\n}\n.filter-btn.active[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #00ddff 0%, #00b8cc 100%);\n  color: #111;\n  border-color: #ffffff;\n  box-shadow: 0 6px 20px rgba(0, 221, 255, 0.5);\n  font-weight: 800;\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);\n}\n\n.dalil-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.dalil-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.95);\n  border-radius: 16px;\n  padding: 18px;\n  box-shadow: 0 4px 16px rgba(0, 221, 255, 0.1);\n  border: 1px solid rgba(0, 221, 255, 0.15);\n  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n  animation: _ngcontent-%COMP%_fadeInUp 0.6s ease-out backwards;\n}\n.dalil-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 12px 32px rgba(0, 221, 255, 0.25);\n  border-color: rgba(0, 221, 255, 0.4);\n  transform: translateY(-6px);\n  background: #ffffff;\n}\n\n.dalil-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 12px;\n  gap: 12px;\n}\n\n.header-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\n.dalil-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: #1a1a1a;\n  margin: 0 0 8px 0;\n  line-height: 1.4;\n  letter-spacing: 0.2px;\n}\n\n.category-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 6px 12px;\n  background: linear-gradient(135deg, rgba(15, 121, 56, 0.15), rgba(26, 154, 77, 0.15));\n  border: 1.5px solid rgba(15, 121, 56, 0.5);\n  border-radius: 8px;\n}\n.category-badge[_ngcontent-%COMP%]   .category-text[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: #0d5a2f;\n  letter-spacing: 0.3px;\n}\n\n.source-badge[_ngcontent-%COMP%] {\n  min-width: 36px;\n  width: 36px;\n  height: 36px;\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n}\n.source-badge.hadits[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #6c63ff 0%, #8a7fff 100%);\n}\n.source-badge[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n\n.dalil-source[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #0d5a2f;\n  margin-bottom: 12px;\n  padding: 10px 12px;\n  background: rgba(15, 121, 56, 0.08);\n  border-left: 3px solid #0f7938;\n  border-radius: 6px;\n  font-weight: 700;\n}\n.dalil-source[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 800;\n  color: #0d5a2f;\n}\n\n.dalil-arabic[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #f0f9f7 0%, #e8f5e9 100%);\n  border-left: 4px solid #0f7938;\n  border-radius: 8px;\n  padding: 14px 16px;\n  margin-bottom: 14px;\n}\n\n.arabic-text[_ngcontent-%COMP%] {\n  font-size: 17px;\n  line-height: 2.2;\n  color: #0d5a2f;\n  margin: 0;\n  font-weight: 600;\n  direction: rtl;\n  text-align: right;\n  font-family: \"Segoe UI\", \"Arabic Typesetting\", Arial, sans-serif;\n  letter-spacing: 0.5px;\n}\n\n.dalil-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #333;\n  line-height: 1.7;\n  margin: 0;\n  font-weight: 500;\n  letter-spacing: 0.2px;\n}\n\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 60px 20px;\n  color: rgba(255, 255, 255, 0.6);\n}\n.empty-state[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 56px;\n  color: rgba(0, 221, 255, 0.4);\n  margin-bottom: 16px;\n  opacity: 0.7;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 16px;\n  margin: 0;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.7);\n}\n\n@keyframes _ngcontent-%COMP%_fadeInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (max-width: 576px) {\n  .content-container[_ngcontent-%COMP%] {\n    padding: 15px 12px 25px;\n  }\n  .header-image[_ngcontent-%COMP%] {\n    margin: 0 0 15px 0;\n  }\n  .header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    max-height: 200px;\n  }\n  .header-section[_ngcontent-%COMP%] {\n    margin-bottom: 20px;\n    padding: 15px 0;\n  }\n  .header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n  .filter-buttons[_ngcontent-%COMP%] {\n    gap: 6px;\n    margin-bottom: 16px;\n  }\n  .filter-btn[_ngcontent-%COMP%] {\n    padding: 6px 12px;\n    font-size: 11px;\n  }\n  .dalil-card[_ngcontent-%COMP%] {\n    padding: 14px;\n  }\n  .dalil-title[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .dalil-source[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .dalil-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n  .source-badge[_ngcontent-%COMP%] {\n    min-width: 32px;\n    width: 32px;\n    height: 32px;\n  }\n  .source-badge[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n}\n@media (min-width: 577px) and (max-width: 768px) {\n  .content-container[_ngcontent-%COMP%] {\n    max-width: 600px;\n    margin: 0 auto;\n  }\n}\n@media (min-width: 769px) {\n  .content-container[_ngcontent-%COMP%] {\n    max-width: 900px;\n    margin: 0 auto;\n  }\n  .dalil-list[_ngcontent-%COMP%] {\n    gap: 16px;\n  }\n  .dalil-card[_ngcontent-%COMP%] {\n    padding: 20px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvZGFsaWwvZGFsaWwucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UscUJBQUE7RUFDQSxZQUFBO0FBQ0Y7O0FBRUE7RUFDRSx1RkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0FBQ0Y7QUFFRTtFQUNFLFdBQUE7RUFDQSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxVQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxtRkFBQTtFQUNBLDBCQUFBO0VBQ0EsNkNBQUE7RUFDQSxVQUFBO0FBQUo7O0FBSUE7RUFDRTtJQUNFLDBCQUFBO0VBREY7RUFHQTtJQUNFLGdDQUFBO0VBREY7QUFDRjtBQUlBO0VBQ0UsdUJBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUFGRjs7QUFLQTtFQUNFLGtCQUFBO0VBQ0Esd0JBQUE7RUFDQSxrQkFBQTtFQUNBLHlGQUFBO0VBQ0EsbUNBQUE7RUFDQSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBO0VBQ0EsK0NBQUE7RUFDQSwwQ0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxXQUFBO0VBQ0EsU0FBQTtFQUNBLDJCQUFBO0VBQ0Esc0JBQUE7RUFDQSxnQkFBQTtBQUZGO0FBSUU7RUFDRTtJQUNFLFVBQUE7SUFDQSw0QkFBQTtFQUZKO0VBSUU7SUFDRSxVQUFBO0lBQ0Esd0JBQUE7RUFGSjtBQUNGO0FBS0U7RUFDRSxnQkFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsaUJBQUE7RUFDQSxtQkFBQTtFQUNBLDBDQUFBO0VBQ0Esd0NBQUE7RUFDQSxzREFBQTtFQUNBLGNBQUE7QUFISjtBQUtJO0VBQ0Usc0JBQUE7RUFDQSw4Q0FBQTtBQUhOOztBQVFBO0VBQ0Usa0JBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0Esc0ZBQUE7RUFDQSxtQkFBQTtFQUNBLDBDQUFBO0VBQ0EsZ0RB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K0JBQUE7QUFwQkY7QUFzQkU7RUFDRSxlQUFBO0VBQ0EsNkJBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7QUFwQko7QUF1QkU7RUFDRSxlQUFBO0VBQ0EsU0FBQTtFQUNBLGdCQUFBO0VBQ0EsK0JBQUE7QUFyQko7O0FBeUJBO0VBQ0U7SUFDRSxVQUFBO0lBQ0EsNEJBQUE7RUF0QkY7RUF3QkE7SUFDRSxVQUFBO0lBQ0Esd0JBQUE7RUF0QkY7QUFDRjtBQXlCQTtFQUNFO0lBQ0UsVUFBQTtJQUNBLDJCQUFBO0VBdkJGO0VBeUJBO0lBQ0UsVUFBQTtJQUNBLHdCQUFBO0VBdkJGO0FBQ0Y7QUEwQkE7RUFDRTtJQUNFLHVCQUFBO0VBeEJGO0VBMkJBO0lBQ0Usa0JBQUE7RUF6QkY7RUEyQkU7SUFDRSxpQkFBQTtFQXpCSjtFQTZCQTtJQUNFLG1CQUFBO0lBQ0EsZUFBQTtFQTNCRjtFQTZCRTtJQUNFLGVBQUE7RUEzQko7RUE4QkU7SUFDRSxlQUFBO0VBNUJKO0VBZ0NBO0lBQ0UsUUFBQTtJQUNBLG1CQUFBO0VBOUJGO0VBaUNBO0lBQ0UsaUJBQUE7SUFDQSxlQUFBO0VBL0JGO0VBa0NBO0lBQ0UsYUFBQTtFQWhDRjtFQW1DQTtJQUNFLGVBQUE7RUFqQ0Y7RUFvQ0E7SUFDRSxlQUFBO0VBbENGO0VBc0NFO0lBQ0UsZUFBQTtFQXBDSjtFQXdDQTtJQUNFLGVBQUE7SUFDQSxXQUFBO0lBQ0EsWUFBQTtFQXRDRjtFQXdDRTtJQUNFLGVBQUE7RUF0Q0o7QUFDRjtBQTBDQTtFQUNFO0lBQ0UsZ0JBQUE7SUFDQSxjQUFBO0VBeENGO0FBQ0Y7QUEyQ0E7RUFDRTtJQUNFLGdCQUFBO0lBQ0EsY0FBQTtFQXpDRjtFQTRDQTtJQUNFLFNBQUE7RUExQ0Y7RUE2Q0E7SUFDRSxhQUFBO0VBM0NGO0FBQ0YiLCJzb3VyY2VzQ29udGVudCI6WyIuZGFsaWwtY29udGVudCB7XHJcbiAgLS1iYWNrZ3JvdW5kOiAjZjVmN2ZhO1xyXG4gIC0tcGFkZGluZzogMDtcclxufVxyXG5cclxuaW9uLWNvbnRlbnQge1xyXG4gIC0tYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzA3MDcwNyAwJSwgIzAwZGRmZiA1MCUsICMxMTEzMTIgMTAwJSkgIWltcG9ydGFudDtcclxuICAtLXBhZGRpbmctdG9wOiAxNnB4O1xyXG4gIC0tcGFkZGluZy1ib3R0b206IDA7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcblxyXG4gIC8vIEFuaW1hdGVkIGJhY2tncm91bmRcclxuICAmOjpiZWZvcmUge1xyXG4gICAgY29udGVudDogJyc7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6IC01MCU7XHJcbiAgICBsZWZ0OiAtNTAlO1xyXG4gICAgd2lkdGg6IDIwMCU7XHJcbiAgICBoZWlnaHQ6IDIwMCU7XHJcbiAgICBiYWNrZ3JvdW5kOiByYWRpYWwtZ3JhZGllbnQoY2lyY2xlLCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpIDFweCwgdHJhbnNwYXJlbnQgMXB4KTtcclxuICAgIGJhY2tncm91bmQtc2l6ZTogNTBweCA1MHB4O1xyXG4gICAgYW5pbWF0aW9uOiBtb3ZlQmFja2dyb3VuZCAyMHMgbGluZWFyIGluZmluaXRlO1xyXG4gICAgei1pbmRleDogMDtcclxuICB9XHJcbn1cclxuXHJcbkBrZXlmcmFtZXMgbW92ZUJhY2tncm91bmQge1xyXG4gIDAlIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIDApO1xyXG4gIH1cclxuICAxMDAlIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDUwcHgsIDUwcHgpO1xyXG4gIH1cclxufVxyXG5cclxuLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICBwYWRkaW5nOiAyMHB4IDE1cHggMzBweDtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgei1pbmRleDogMTtcclxufVxyXG5cclxuLmhlYWRlci1pbWFnZSB7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIG1hcmdpbjogMCBhdXRvIDIycHggYXV0bztcclxuICBwYWRkaW5nOiAxNHB4IDEycHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjk3KSwgcmdiYSgyNDcsIDI1MiwgMjUzLCAwLjk1KSk7XHJcbiAgYW5pbWF0aW9uOiBmYWRlSW5Eb3duIDAuNnMgZWFzZS1vdXQ7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGJvcmRlci1yYWRpdXM6IDI0cHg7XHJcbiAgYm94LXNoYWRvdzogMCAxMnB4IDMycHggcmdiYSgwLCAyMjEsIDI1NSwgMC4xOCk7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgxODEsIDIzNCwgMjQyLCAwLjUpO1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBtYXgtd2lkdGg6IDI2MHB4O1xyXG4gIHdpZHRoOiAxMDAlO1xyXG4gIGxlZnQ6IDUwJTtcclxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTUwJSk7XHJcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG5cclxuICBAa2V5ZnJhbWVzIGZhZGVJbkRvd24ge1xyXG4gICAgZnJvbSB7XHJcbiAgICAgIG9wYWNpdHk6IDA7XHJcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMTVweCk7XHJcbiAgICB9XHJcbiAgICB0byB7XHJcbiAgICAgIG9wYWNpdHk6IDE7XHJcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICAgIH1cclxuICB9XHJcbiAgXHJcbiAgaW1nIHtcclxuICAgIG1heC13aWR0aDogMjQwcHg7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogYXV0bztcclxuICAgIG1heC1oZWlnaHQ6IDE4MHB4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTRweDtcclxuICAgIGJveC1zaGFkb3c6IDAgNnB4IDE2cHggcmdiYSgwLCAwLCAwLCAwLjA4KTtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMCwgMjIxLCAyNTUsIDAuMSk7XHJcbiAgICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSk7XHJcbiAgICBkaXNwbGF5OiBibG9jaztcclxuXHJcbiAgICAmOmhvdmVyIHtcclxuICAgICAgdHJhbnNmb3JtOiBzY2FsZSgxLjAzKTtcclxuICAgICAgYm94LXNoYWRvdzogMCAxMHB4IDI0cHggcmdiYSgwLCAyMjEsIDI1NSwgMC4yKTtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbi5oZWFkZXItc2VjdGlvbiB7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIG1hcmdpbi1ib3R0b206IDI4cHg7XHJcbiAgcGFkZGluZzogMjJweCAyMHB4O1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMTAsIDEwOCwgMTQxLCAwLjkyKSwgcmdiYSg4LCAxNTEsIDE5MywgMC44OCkpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgxNjAsIDI0MCwgMjU1LCAwLjMpO1xyXG4gIGFuaW1hdGlvbjogZmFkZUluVXAgMC42cyBlYXNlLW91dCAwLjJzIGJhY2t3YXJkcztcclxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTVweCk7XHJcbiAgYm94LXNoYWRvdzogMCAxMnB4IDI4cHggcmdiYSgwLCA3NiwgMTA5LCAwLjIpO1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG5cclxuICBAa2V5ZnJhbWVzIGZhZGVJblVwIHtcclxuICAgIGZyb20ge1xyXG4gICAgICBvcGFjaXR5OiAwO1xyXG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMTVweCk7XHJcbiAgICB9XHJcbiAgICB0byB7XHJcbiAgICAgIG9wYWNpdHk6IDE7XHJcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGgyIHtcclxuICAgIGZvbnQtc2l6ZTogMjhweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA5MDA7XHJcbiAgICBjb2xvcjogI2ZmZmZmZjtcclxuICAgIG1hcmdpbjogMCAwIDEwcHggMDtcclxuICAgIGxldHRlci1zcGFjaW5nOiAwLjNweDtcclxuICAgIHRleHQtc2hhZG93OiAwIDNweCAxMnB4IHJnYmEoMCwgMCwgMCwgMC4zKTtcclxuICAgIGxpbmUtaGVpZ2h0OiAxLjI1O1xyXG4gIH1cclxuXHJcbiAgcCB7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBjb2xvcjogcmdiYSgyNDUsIDI1MiwgMjU1LCAwLjk1KTtcclxuICAgIG1hcmdpbjogMDtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICB0ZXh0LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwgMCwgMCwgMC4yKTtcclxuICB9XHJcbn1cclxuXHJcbi5maWx0ZXItYnV0dG9ucyB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBnYXA6IDhweDtcclxuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG4gIG92ZXJmbG93LXg6IGF1dG87XHJcbiAgcGFkZGluZy1ib3R0b206IDhweDtcclxuICBzY3JvbGwtYmVoYXZpb3I6IHNtb290aDtcclxuXHJcbiAgJjo6LXdlYmtpdC1zY3JvbGxiYXIge1xyXG4gICAgaGVpZ2h0OiA0cHg7XHJcbiAgfVxyXG5cclxuICAmOjotd2Via2l0LXNjcm9sbGJhci10cmFjayB7XHJcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcclxuICB9XHJcblxyXG4gICY6Oi13ZWJraXQtc2Nyb2xsYmFyLXRodW1iIHtcclxuICAgIGJhY2tncm91bmQ6ICNjMGMwYzA7XHJcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XHJcbiAgfVxyXG59XHJcblxyXG4uZmlsdGVyLWJ0biB7XHJcbiAgZmxleC1zaHJpbms6IDA7XHJcbiAgcGFkZGluZzogMTBweCAxNnB4O1xyXG4gIGJvcmRlcjogMnB4IHNvbGlkIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC40KTtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDAsIDEwMCwgMTUwLCAwLjMpO1xyXG4gIGNvbG9yOiAjZmZmZmZmO1xyXG4gIGJvcmRlci1yYWRpdXM6IDI0cHg7XHJcbiAgZm9udC1zaXplOiAxMnB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGN1YmljLWJlemllcigwLjM0LCAxLjU2LCAwLjY0LCAxKTtcclxuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xyXG4gIGxldHRlci1zcGFjaW5nOiAwLjNweDtcclxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTBweCk7XHJcbiAgdGV4dC1zaGFkb3c6IDAgMXB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMyk7XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLCAxNTAsIDIwMCwgMC41KTtcclxuICAgIGJvcmRlci1jb2xvcjogIzAwZGRmZjtcclxuICAgIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgwLCAyMjEsIDI1NSwgMC4zKTtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICAgIGNvbG9yOiAjZmZmZmZmO1xyXG4gIH1cclxuXHJcbiAgJi5hY3RpdmUge1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzAwZGRmZiAwJSwgIzAwYjhjYyAxMDAlKTtcclxuICAgIGNvbG9yOiAjMTExO1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjZmZmZmZmO1xyXG4gICAgYm94LXNoYWRvdzogMCA2cHggMjBweCByZ2JhKDAsIDIyMSwgMjU1LCAwLjUpO1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIHRleHQtc2hhZG93OiAwIDFweCA0cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xyXG4gIH1cclxufVxyXG5cclxuLmRhbGlsLWxpc3Qge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICBnYXA6IDEycHg7XHJcbn1cclxuXHJcbi5kYWxpbC1jYXJkIHtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XHJcbiAgcGFkZGluZzogMThweDtcclxuICBib3gtc2hhZG93OiAwIDRweCAxNnB4IHJnYmEoMCwgMjIxLCAyNTUsIDAuMSk7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgwLCAyMjEsIDI1NSwgMC4xNSk7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuNHMgY3ViaWMtYmV6aWVyKDAuMzQsIDEuNTYsIDAuNjQsIDEpO1xyXG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMHB4KTtcclxuICBhbmltYXRpb246IGZhZGVJblVwIDAuNnMgZWFzZS1vdXQgYmFja3dhcmRzO1xyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIGJveC1zaGFkb3c6IDAgMTJweCAzMnB4IHJnYmEoMCwgMjIxLCAyNTUsIDAuMjUpO1xyXG4gICAgYm9yZGVyLWNvbG9yOiByZ2JhKDAsIDIyMSwgMjU1LCAwLjQpO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC02cHgpO1xyXG4gICAgYmFja2dyb3VuZDogI2ZmZmZmZjtcclxuICB9XHJcbn1cclxuXHJcbi5kYWxpbC1oZWFkZXIge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG4gIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xyXG4gIG1hcmdpbi1ib3R0b206IDEycHg7XHJcbiAgZ2FwOiAxMnB4O1xyXG59XHJcblxyXG4uaGVhZGVyLWluZm8ge1xyXG4gIGZsZXg6IDE7XHJcbn1cclxuXHJcbi5kYWxpbC10aXRsZSB7XHJcbiAgZm9udC1zaXplOiAxNnB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgY29sb3I6ICMxYTFhMWE7XHJcbiAgbWFyZ2luOiAwIDAgOHB4IDA7XHJcbiAgbGluZS1oZWlnaHQ6IDEuNDtcclxuICBsZXR0ZXItc3BhY2luZzogMC4ycHg7XHJcbn1cclxuXHJcbi5jYXRlZ29yeS1iYWRnZSB7XHJcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gIHBhZGRpbmc6IDZweCAxMnB4O1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMTUsIDEyMSwgNTYsIDAuMTUpLCByZ2JhKDI2LCAxNTQsIDc3LCAwLjE1KSk7XHJcbiAgYm9yZGVyOiAxLjVweCBzb2xpZCByZ2JhKDE1LCAxMjEsIDU2LCAwLjUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuXHJcbiAgLmNhdGVnb3J5LXRleHQge1xyXG4gICAgZm9udC1zaXplOiAxMXB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGNvbG9yOiAjMGQ1YTJmO1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xyXG4gIH1cclxufVxyXG5cclxuLnNvdXJjZS1iYWRnZSB7XHJcbiAgbWluLXdpZHRoOiAzNnB4O1xyXG4gIHdpZHRoOiAzNnB4O1xyXG4gIGhlaWdodDogMzZweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWY3YTFmIDAlLCAjMmQ5YzJkIDEwMCUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgY29sb3I6ICNmZmY7XHJcblxyXG4gICYuaGFkaXRzIHtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2YzYzZmYgMCUsICM4YTdmZmYgMTAwJSk7XHJcbiAgfVxyXG5cclxuICBpb24taWNvbiB7XHJcbiAgICBmb250LXNpemU6IDE4cHg7XHJcbiAgfVxyXG59XHJcblxyXG4uZGFsaWwtc291cmNlIHtcclxuICBmb250LXNpemU6IDEzcHg7XHJcbiAgY29sb3I6ICMwZDVhMmY7XHJcbiAgbWFyZ2luLWJvdHRvbTogMTJweDtcclxuICBwYWRkaW5nOiAxMHB4IDEycHg7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgxNSwgMTIxLCA1NiwgMC4wOCk7XHJcbiAgYm9yZGVyLWxlZnQ6IDNweCBzb2xpZCAjMGY3OTM4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDZweDtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG5cclxuICBzdHJvbmcge1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIGNvbG9yOiAjMGQ1YTJmO1xyXG4gIH1cclxufVxyXG5cclxuLmRhbGlsLWFyYWJpYyB7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2YwZjlmNyAwJSwgI2U4ZjVlOSAxMDAlKTtcclxuICBib3JkZXItbGVmdDogNHB4IHNvbGlkICMwZjc5Mzg7XHJcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gIHBhZGRpbmc6IDE0cHggMTZweDtcclxuICBtYXJnaW4tYm90dG9tOiAxNHB4O1xyXG59XHJcblxyXG4uYXJhYmljLXRleHQge1xyXG4gIGZvbnQtc2l6ZTogMTdweDtcclxuICBsaW5lLWhlaWdodDogMi4yO1xyXG4gIGNvbG9yOiAjMGQ1YTJmO1xyXG4gIG1hcmdpbjogMDtcclxuICBmb250LXdlaWdodDogNjAwO1xyXG4gIGRpcmVjdGlvbjogcnRsO1xyXG4gIHRleHQtYWxpZ246IHJpZ2h0O1xyXG4gIGZvbnQtZmFtaWx5OiAnU2Vnb2UgVUknLCAnQXJhYmljIFR5cGVzZXR0aW5nJywgQXJpYWwsIHNhbnMtc2VyaWY7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IDAuNXB4O1xyXG59XHJcblxyXG4uZGFsaWwtdGV4dCB7XHJcbiAgcCB7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBjb2xvcjogIzMzMztcclxuICAgIGxpbmUtaGVpZ2h0OiAxLjc7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBmb250LXdlaWdodDogNTAwO1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMnB4O1xyXG4gIH1cclxufVxyXG5cclxuLmVtcHR5LXN0YXRlIHtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgcGFkZGluZzogNjBweCAyMHB4O1xyXG4gIGNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNik7XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogNTZweDtcclxuICAgIGNvbG9yOiByZ2JhKDAsIDIyMSwgMjU1LCAwLjQpO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTZweDtcclxuICAgIG9wYWNpdHk6IDAuNztcclxuICB9XHJcblxyXG4gIHAge1xyXG4gICAgZm9udC1zaXplOiAxNnB4O1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICAgIGNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuNyk7XHJcbiAgfVxyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIGZhZGVJbkRvd24ge1xyXG4gIGZyb20ge1xyXG4gICAgb3BhY2l0eTogMDtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMjBweCk7XHJcbiAgfVxyXG4gIHRvIHtcclxuICAgIG9wYWNpdHk6IDE7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XHJcbiAgfVxyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIGZhZGVJblVwIHtcclxuICBmcm9tIHtcclxuICAgIG9wYWNpdHk6IDA7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMjBweCk7XHJcbiAgfVxyXG4gIHRvIHtcclxuICAgIG9wYWNpdHk6IDE7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7XHJcbiAgfVxyXG59XHJcblxyXG5AbWVkaWEgKG1heC13aWR0aDogNTc2cHgpIHtcclxuICAuY29udGVudC1jb250YWluZXIge1xyXG4gICAgcGFkZGluZzogMTVweCAxMnB4IDI1cHg7XHJcbiAgfVxyXG5cclxuICAuaGVhZGVyLWltYWdlIHtcclxuICAgIG1hcmdpbjogMCAwIDE1cHggMDtcclxuXHJcbiAgICBpbWcge1xyXG4gICAgICBtYXgtaGVpZ2h0OiAyMDBweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5oZWFkZXItc2VjdGlvbiB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG4gICAgcGFkZGluZzogMTVweCAwO1xyXG5cclxuICAgIGgyIHtcclxuICAgICAgZm9udC1zaXplOiAyMHB4O1xyXG4gICAgfVxyXG5cclxuICAgIHAge1xyXG4gICAgICBmb250LXNpemU6IDEzcHg7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuZmlsdGVyLWJ1dHRvbnMge1xyXG4gICAgZ2FwOiA2cHg7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxNnB4O1xyXG4gIH1cclxuXHJcbiAgLmZpbHRlci1idG4ge1xyXG4gICAgcGFkZGluZzogNnB4IDEycHg7XHJcbiAgICBmb250LXNpemU6IDExcHg7XHJcbiAgfVxyXG5cclxuICAuZGFsaWwtY2FyZCB7XHJcbiAgICBwYWRkaW5nOiAxNHB4O1xyXG4gIH1cclxuXHJcbiAgLmRhbGlsLXRpdGxlIHtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICB9XHJcblxyXG4gIC5kYWxpbC1zb3VyY2Uge1xyXG4gICAgZm9udC1zaXplOiAxMnB4O1xyXG4gIH1cclxuXHJcbiAgLmRhbGlsLXRleHQge1xyXG4gICAgcCB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5zb3VyY2UtYmFkZ2Uge1xyXG4gICAgbWluLXdpZHRoOiAzMnB4O1xyXG4gICAgd2lkdGg6IDMycHg7XHJcbiAgICBoZWlnaHQ6IDMycHg7XHJcblxyXG4gICAgaW9uLWljb24ge1xyXG4gICAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG5AbWVkaWEgKG1pbi13aWR0aDogNTc3cHgpIGFuZCAobWF4LXdpZHRoOiA3NjhweCkge1xyXG4gIC5jb250ZW50LWNvbnRhaW5lciB7XHJcbiAgICBtYXgtd2lkdGg6IDYwMHB4O1xyXG4gICAgbWFyZ2luOiAwIGF1dG87XHJcbiAgfVxyXG59XHJcblxyXG5AbWVkaWEgKG1pbi13aWR0aDogNzY5cHgpIHtcclxuICAuY29udGVudC1jb250YWluZXIge1xyXG4gICAgbWF4LXdpZHRoOiA5MDBweDtcclxuICAgIG1hcmdpbjogMCBhdXRvO1xyXG4gIH1cclxuXHJcbiAgLmRhbGlsLWxpc3Qge1xyXG4gICAgZ2FwOiAxNnB4O1xyXG4gIH1cclxuXHJcbiAgLmRhbGlsLWNhcmQge1xyXG4gICAgcGFkZGluZzogMjBweDtcclxuICB9XHJcbn1cclxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_dalil_dalil_module_ts.js.map