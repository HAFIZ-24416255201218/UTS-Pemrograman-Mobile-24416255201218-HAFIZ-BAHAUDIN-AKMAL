"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_zakat-ternak_zakat-ternak_module_ts"],{

/***/ 2103
/*!*******************************************************************!*\
  !*** ./src/app/pages/zakat-ternak/zakat-ternak-routing.module.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatTernakPageRoutingModule: () => (/* binding */ ZakatTernakPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _zakat_ternak_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zakat-ternak.page */ 4233);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _zakat_ternak_page__WEBPACK_IMPORTED_MODULE_1__.ZakatTernakPage
}];
class ZakatTernakPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatTernakPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatTernakPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: ZakatTernakPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](ZakatTernakPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 7734
/*!***********************************************************!*\
  !*** ./src/app/pages/zakat-ternak/zakat-ternak.module.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatTernakPageModule: () => (/* binding */ ZakatTernakPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _zakat_ternak_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./zakat-ternak-routing.module */ 2103);
/* harmony import */ var _zakat_ternak_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./zakat-ternak.page */ 4233);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;






class ZakatTernakPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatTernakPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatTernakPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: ZakatTernakPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _zakat_ternak_routing_module__WEBPACK_IMPORTED_MODULE_3__.ZakatTernakPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](ZakatTernakPageModule, {
    declarations: [_zakat_ternak_page__WEBPACK_IMPORTED_MODULE_4__.ZakatTernakPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _zakat_ternak_routing_module__WEBPACK_IMPORTED_MODULE_3__.ZakatTernakPageRoutingModule]
  });
})();

/***/ },

/***/ 4233
/*!*********************************************************!*\
  !*** ./src/app/pages/zakat-ternak/zakat-ternak.page.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZakatTernakPage: () => (/* binding */ ZakatTernakPage)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 1507);
var _staticBlock;





function ZakatTernakPage_div_14_ion_icon_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "ion-icon", 31);
  }
}
function ZakatTernakPage_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ZakatTernakPage_div_14_Template_div_click_0_listener() {
      const type_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      ctx_r2.selectedType = type_r2.id;
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.updateSelectedType());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "div", 28)(4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "p", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, ZakatTernakPage_div_14_ion_icon_8_Template, 1, 0, "ion-icon", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const type_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("active", ctx_r2.selectedType === type_r2.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("name", type_r2.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](type_r2.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Nisab: ", type_r2.nisab, " ekor");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r2.selectedType === type_r2.id);
  }
}
function ZakatTernakPage_p_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Nisab minimal: ", ctx_r2.selectedTypeData.nisab, " ekor");
  }
}
function ZakatTernakPage_div_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 33)(1, "div", 34)(2, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "ion-icon", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Hasil Perhitungan Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 37)(7, "p", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8, "Zakat Ternak Anda:");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "p", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "p", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.hasilZakat);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r2.hasilDetail);
  }
}
function ZakatTernakPage_div_32_div_11_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const range_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate2"]("", range_r4.min, " - ", range_r4.max, " ekor");
  }
}
function ZakatTernakPage_div_32_div_11_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const range_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("", range_r4.min, "+ ekor");
  }
}
function ZakatTernakPage_div_32_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 48)(1, "div", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](2, ZakatTernakPage_div_32_div_11_span_2_Template, 2, 2, "span", 50)(3, ZakatTernakPage_div_32_div_11_span_3_Template, 2, 1, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 51)(5, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const range_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", range_r4.max);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !range_r4.max);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](range_r4.zakat);
  }
}
function ZakatTernakPage_div_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 41)(1, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](2, "ion-icon", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 44)(6, "div", 45)(7, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8, "Jumlah");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, "Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](11, ZakatTernakPage_div_32_div_11_Template, 7, 3, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"]("Tabel Nisab ", ctx_r2.selectedTypeData.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx_r2.selectedTypeData.ranges);
  }
}
class ZakatTernakPage {
  constructor(router) {
    this.router = router;
    this.selectedType = 'kambing';
    this.jumlahTernak = 0;
    this.hasilZakat = '';
    this.hasilDetail = '';
    this.types = [{
      id: 'kambing',
      name: 'Kambing/Domba',
      nisab: 40,
      icon: 'leaf',
      description: 'Hewan ternak kambing atau domba',
      ranges: [{
        min: 40,
        max: 120,
        zakat: '1 ekor kambing'
      }, {
        min: 121,
        max: 200,
        zakat: '2 ekor kambing'
      }, {
        min: 201,
        max: 300,
        zakat: '3 ekor kambing'
      }, {
        min: 301,
        max: null,
        zakat: 'Setiap tambahan 100 ekor, zakatnya bertambah 1 ekor kambing'
      }]
    }, {
      id: 'sapi',
      name: 'Sapi/Kerbau',
      nisab: 30,
      icon: 'nutrition',
      description: 'Hewan ternak sapi atau kerbau',
      ranges: [{
        min: 30,
        max: 39,
        zakat: '1 ekor anak sapi (Tabi\') usia 1 tahun'
      }, {
        min: 40,
        max: 59,
        zakat: '1 ekor sapi betina (Musinnah) usia 2 tahun'
      }, {
        min: 60,
        max: 89,
        zakat: '2 ekor anak sapi (Tabi\') usia 1 tahun'
      }, {
        min: 90,
        max: null,
        zakat: 'Setiap 30 ekor zakatnya 1 Tabi\', setiap 40 ekor zakatnya 1 Musinnah'
      }]
    }, {
      id: 'unta',
      name: 'Unta',
      nisab: 5,
      icon: 'pricetags',
      description: 'Hewan ternak unta',
      ranges: [{
        min: 5,
        max: 9,
        zakat: '1 ekor kambing'
      }, {
        min: 10,
        max: 14,
        zakat: '2 ekor kambing'
      }, {
        min: 15,
        max: 19,
        zakat: '3 ekor kambing'
      }, {
        min: 20,
        max: 24,
        zakat: '4 ekor kambing'
      }, {
        min: 25,
        max: 35,
        zakat: '1 ekor unta betina (Bintu Makhadh) usia 1 tahun'
      }, {
        min: 36,
        max: 45,
        zakat: '1 ekor unta betina (Bintu Labun) usia 2 tahun'
      }, {
        min: 46,
        max: null,
        zakat: 'Setiap 5 ekor 1 kambing, setiap 25 ekor 1 unta betina'
      }]
    }];
    this.selectedTypeData = null;
  }
  ngOnInit() {
    this.updateSelectedType();
  }
  updateSelectedType() {
    this.selectedTypeData = this.types.find(t => t.id === this.selectedType) || null;
    this.hasilZakat = '';
    this.hasilDetail = '';
  }
  hitungZakat() {
    if (!this.selectedTypeData || this.jumlahTernak < this.selectedTypeData.nisab) {
      this.hasilZakat = '';
      this.hasilDetail = `Jumlah ternak harus minimal ${this.selectedTypeData?.nisab} ekor`;
      return;
    }
    const jumlah = this.jumlahTernak;
    let hasil = '';
    let detail = '';
    if (this.selectedType === 'kambing') {
      if (jumlah <= 120) {
        hasil = '1 ekor kambing';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 1 ekor kambing`;
      } else if (jumlah <= 200) {
        hasil = '2 ekor kambing';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 2 ekor kambing`;
      } else if (jumlah <= 300) {
        hasil = '3 ekor kambing';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 3 ekor kambing`;
      } else {
        const dasar = Math.floor((jumlah - 300) / 100);
        hasil = `${3 + dasar} ekor kambing`;
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah ${3 + dasar} ekor kambing`;
      }
    } else if (this.selectedType === 'sapi') {
      if (jumlah >= 30 && jumlah <= 39) {
        hasil = '1 ekor anak sapi (Tabi\') usia 1 tahun';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 1 ekor anak sapi (Tabi\') usia 1 tahun`;
      } else if (jumlah >= 40 && jumlah <= 59) {
        hasil = '1 ekor sapi betina (Musinnah) usia 2 tahun';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 1 ekor sapi betina (Musinnah) usia 2 tahun`;
      } else if (jumlah >= 60 && jumlah <= 89) {
        hasil = '2 ekor anak sapi (Tabi\') usia 1 tahun';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 2 ekor anak sapi (Tabi\') usia 1 tahun`;
      } else {
        // Formula kompleks untuk 90+
        const tab = Math.floor(jumlah / 30);
        const mus = Math.floor(jumlah % 30 / 40);
        hasil = `${tab} Tabi' dan ${mus} Musinnah`;
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah ${tab} anak sapi (Tabi') dan ${mus} sapi betina (Musinnah)`;
      }
    } else if (this.selectedType === 'unta') {
      if (jumlah <= 9) {
        hasil = `${jumlah - 4} ekor kambing`;
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah ${jumlah - 4} ekor kambing`;
      } else if (jumlah <= 14) {
        hasil = `${Math.floor((jumlah - 9) / 5) + 1} ekor kambing`;
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah ${Math.floor((jumlah - 9) / 5) + 1} ekor kambing`;
      } else if (jumlah <= 19) {
        hasil = '3 ekor kambing';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 3 ekor kambing`;
      } else if (jumlah <= 24) {
        hasil = '4 ekor kambing';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 4 ekor kambing`;
      } else if (jumlah <= 35) {
        hasil = '1 ekor unta betina (Bintu Makhadh) usia 1 tahun';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 1 ekor unta betina (Bintu Makhadh) usia 1 tahun`;
      } else if (jumlah <= 45) {
        hasil = '1 ekor unta betina (Bintu Labun) usia 2 tahun';
        detail = `Dari ${jumlah} ekor, zakat yang harus dikeluarkan adalah 1 ekor unta betina (Bintu Labun) usia 2 tahun`;
      } else {
        hasil = 'Lihat tabel perhitungan untuk formula untuk jumlah lebih dari 45 ekor';
        detail = `Dari ${jumlah} ekor, silahkan lihat tabel nisab di bawah untuk perhitungan yang akurat`;
      }
    }
    this.hasilZakat = hasil;
    this.hasilDetail = detail;
  }
  goBack() {
    this.router.navigate(['/kalkulator']);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function ZakatTernakPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ZakatTernakPage)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: ZakatTernakPage,
    selectors: [["app-zakat-ternak"]],
    standalone: false,
    decls: 54,
    vars: 9,
    consts: [[3, "translucent"], ["color", "success"], ["slot", "start"], ["defaultHref", "/kalkulator", "text", ""], [1, "ion-text-center"], [1, "zakat-content", 3, "fullscreen"], [1, "content-container"], [1, "header-section"], [1, "livestock-selection"], ["class", "type-card", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "form-section"], [1, "form-group"], [1, "form-label"], [1, "selected-type-box"], [3, "name"], ["type", "number", "placeholder", "Masukkan jumlah ternak", 1, "input-field", 3, "ngModelChange", "ngModel"], ["class", "hint-text", 4, "ngIf"], [1, "hitung-btn", 3, "click"], ["name", "calculator-outline", "slot", "start"], ["class", "result-section", 4, "ngIf"], ["class", "nisab-section", 4, "ngIf"], [1, "info-section"], [1, "info-card"], [1, "info-header"], ["name", "information-circle"], [1, "info-content"], [1, "type-card", 3, "click"], [1, "type-icon"], [1, "type-info"], [1, "nisab-info"], ["name", "checkmark-circle", "class", "check-icon", 4, "ngIf"], ["name", "checkmark-circle", 1, "check-icon"], [1, "hint-text"], [1, "result-section"], [1, "result-card", "success"], [1, "result-header"], ["name", "checkmark-circle"], [1, "result-content"], [1, "result-label"], [1, "result-value"], [1, "result-detail"], [1, "nisab-section"], [1, "section-header"], ["name", "list-outline"], [1, "nisab-table"], [1, "table-header"], [1, "header-cell"], ["class", "table-row", 4, "ngFor", "ngForOf"], [1, "table-row"], [1, "cell", "range-cell"], [4, "ngIf"], [1, "cell", "zakat-cell"], [1, "zakat-badge"]],
    template: function ZakatTernakPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, "Zakat Ternak");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "ion-content", 5)(7, "div", 6)(8, "div", 7)(9, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, "Hitung Zakat Ternak");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12, "Hewan ternak yang mencapai nisab");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](14, ZakatTernakPage_div_14_Template, 9, 6, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div", 10)(16, "div", 11)(17, "label", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](18, "Jenis Ternak Terpilih");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](19, "div", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](20, "ion-icon", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](22);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "div", 11)(24, "label", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](25, "Jumlah Ternak (ekor)");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](26, "ion-input", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("ngModelChange", function ZakatTernakPage_Template_ion_input_ngModelChange_26_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx.jumlahTernak, $event) || (ctx.jumlahTernak = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](27, ZakatTernakPage_p_27_Template, 2, 1, "p", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](28, "button", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ZakatTernakPage_Template_button_click_28_listener() {
          return ctx.hitungZakat();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](29, "ion-icon", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](30, " HITUNG ZAKAT ");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](31, ZakatTernakPage_div_31_Template, 13, 2, "div", 19)(32, ZakatTernakPage_div_32_Template, 12, 2, "div", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](33, "div", 21)(34, "div", 22)(35, "div", 23);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](36, "ion-icon", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](37, "h3");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](38, "Informasi Penting");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](39, "div", 25)(40, "p")(41, "strong");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](42, "Catatan:");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](43, "ul")(44, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](45, "Ternak harus sehat dan sempurna saat dikeluarkan zakatnya");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](46, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](47, "Ternak harus dimiliki selama 1 tahun penuh (hijriah)");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](48, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](49, "Untuk sapi/kerbau: Tabi' adalah anak usia 1 tahun, Musinnah adalah usia 2-4 tahun");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](50, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](51, "Untuk unta: Bintu Makhadh usia 1-2 tahun, Bintu Labun usia 2-3 tahun");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](52, "li");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](53, "Konsultasikan dengan ulama setempat untuk perhitungan yang lebih detail");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.types);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("name", ctx.selectedTypeData == null ? null : ctx.selectedTypeData.icon);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.selectedTypeData == null ? null : ctx.selectedTypeData.name);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("ngModel", ctx.jumlahTernak);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.selectedTypeData);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.hasilZakat);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.selectedTypeData);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.NumericValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonBackButton],
    styles: [".zakat-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #f0f9f7 0%, #e8f5e9 100%);\n  --padding: 0;\n}\n\n.content-container[_ngcontent-%COMP%] {\n  padding: 20px 15px 40px;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 35px;\n  padding: 25px 0;\n}\n.header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 700;\n  color: #1f7a1f;\n  margin: 0 0 12px 0;\n  letter-spacing: -0.5px;\n}\n.header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #666;\n  margin: 0;\n  font-weight: 500;\n}\n\n.livestock-selection[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 15px;\n  margin-bottom: 30px;\n}\n\n.type-card[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 14px;\n  padding: 18px;\n  border: 2px solid #e8e8e8;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  position: relative;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n}\n.type-card[_ngcontent-%COMP%]:hover {\n  border-color: #4caf50;\n  box-shadow: 0 8px 16px rgba(76, 175, 80, 0.15);\n  transform: translateY(-4px);\n}\n.type-card.active[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #4caf50 0%, #1f7a1f 100%);\n  border-color: #1f7a1f;\n  color: white;\n  box-shadow: 0 8px 24px rgba(76, 175, 80, 0.3);\n}\n.type-card.active[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n}\n.type-card.active[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: white;\n}\n.type-card.active[_ngcontent-%COMP%]   .nisab-info[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.9);\n}\n.type-card[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  background: rgba(76, 175, 80, 0.1);\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 12px;\n  transition: all 0.3s ease;\n}\n.type-card[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: #4caf50;\n}\n.type-card[_ngcontent-%COMP%]   .type-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.type-card[_ngcontent-%COMP%]   .type-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px 0;\n  font-size: 15px;\n  font-weight: 700;\n  color: #333;\n}\n.type-card[_ngcontent-%COMP%]   .type-info[_ngcontent-%COMP%]   .nisab-info[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: #999;\n  font-weight: 500;\n}\n.type-card[_ngcontent-%COMP%]   .check-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  font-size: 24px;\n  color: white;\n}\n\n.form-section[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  padding: 25px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n  margin-bottom: 30px;\n  border-top: 5px solid #4caf50;\n}\n\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 22px;\n}\n.form-group[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.form-group[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 15px;\n  font-weight: 700;\n  color: #1f7a1f;\n  margin-bottom: 10px;\n  letter-spacing: -0.3px;\n}\n\n.selected-type-box[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #f0f9f7 0%, #e8f5e9 100%);\n  border: 2px solid #4caf50;\n  border-radius: 10px;\n  padding: 14px 16px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-weight: 600;\n  color: #1f7a1f;\n}\n.selected-type-box[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #4caf50;\n}\n\n.input-field[_ngcontent-%COMP%] {\n  width: 100%;\n  --padding-start: 14px;\n  --padding-end: 14px;\n  --padding-top: 12px;\n  --padding-bottom: 12px;\n  --background: #f5f5f5;\n  --color: #333;\n  --border-radius: 10px;\n  border: 2px solid #e0e0e0;\n  font-weight: 500;\n  transition: all 0.3s ease;\n}\n.input-field[_ngcontent-%COMP%]:focus {\n  --background: #ffffff;\n  border: 2px solid #4caf50 !important;\n  box-shadow: 0 0 0 4px rgba(76, 175, 80, 0.1) !important;\n}\n\n.hint-text[_ngcontent-%COMP%] {\n  margin-top: 6px;\n  font-size: 13px;\n  color: #999;\n  font-weight: 500;\n}\n\n.hitung-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 16px;\n  background: linear-gradient(135deg, #4caf50 0%, #1f7a1f 100%);\n  color: white;\n  border: none;\n  border-radius: 10px;\n  font-weight: 700;\n  font-size: 16px;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  letter-spacing: 0.5px;\n}\n.hitung-btn[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 8px 24px rgba(76, 175, 80, 0.4);\n  transform: translateY(-2px);\n}\n.hitung-btn[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.hitung-btn[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n\n.result-section[_ngcontent-%COMP%] {\n  margin-bottom: 30px;\n  animation: _ngcontent-%COMP%_slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);\n}\n\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.result-card[_ngcontent-%COMP%] {\n  border-radius: 16px;\n  padding: 24px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);\n}\n.result-card.success[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);\n  border-left: 5px solid #4caf50;\n  border-top: 5px solid #4caf50;\n}\n.result-card[_ngcontent-%COMP%]   .result-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 18px;\n}\n.result-card[_ngcontent-%COMP%]   .result-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 32px;\n  color: #4caf50;\n}\n.result-card[_ngcontent-%COMP%]   .result-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #1f7a1f;\n  font-size: 18px;\n  font-weight: 700;\n}\n.result-card[_ngcontent-%COMP%]   .result-content[_ngcontent-%COMP%]   .result-label[_ngcontent-%COMP%] {\n  margin: 0 0 10px 0;\n  color: #666;\n  font-size: 15px;\n  font-weight: 500;\n}\n.result-card[_ngcontent-%COMP%]   .result-content[_ngcontent-%COMP%]   .result-value[_ngcontent-%COMP%] {\n  margin: 0 0 12px 0;\n  font-size: 26px;\n  font-weight: 700;\n  color: #1f7a1f;\n  line-height: 1.3;\n}\n.result-card[_ngcontent-%COMP%]   .result-content[_ngcontent-%COMP%]   .result-detail[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #555;\n  font-size: 14px;\n  line-height: 1.6;\n}\n\n.nisab-section[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 16px;\n  padding: 24px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n  margin-bottom: 30px;\n  border-top: 5px solid #4caf50;\n}\n\n.section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 20px;\n}\n.section-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  color: #4caf50;\n}\n.section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #1f7a1f;\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: -0.3px;\n}\n\n.nisab-table[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  -webkit-overflow-scrolling: touch;\n}\n\n.table-header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1.5fr;\n  gap: 15px;\n  background: linear-gradient(135deg, #4caf50 0%, #1f7a1f 100%);\n  padding: 14px;\n  border-radius: 10px 10px 0 0;\n  margin-bottom: 0;\n}\n\n.header-cell[_ngcontent-%COMP%] {\n  color: white;\n  font-weight: 700;\n  font-size: 14px;\n  letter-spacing: 0.5px;\n}\n\n.table-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1.5fr;\n  gap: 15px;\n  padding: 16px 14px;\n  border-bottom: 1px solid #f0f0f0;\n  align-items: center;\n}\n.table-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n  border-radius: 0 0 10px 10px;\n}\n.table-row[_ngcontent-%COMP%]:nth-child(even) {\n  background: #f9f9f9;\n}\n.table-row[_ngcontent-%COMP%]:hover {\n  background: #f0f9f7;\n  transition: background 0.3s ease;\n}\n\n.cell[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #333;\n  font-weight: 500;\n}\n.cell.range-cell[_ngcontent-%COMP%] {\n  color: #1f7a1f;\n  font-weight: 700;\n}\n.cell.zakat-cell[_ngcontent-%COMP%]   .zakat-badge[_ngcontent-%COMP%] {\n  background: rgba(76, 175, 80, 0.15);\n  color: #1f7a1f;\n  padding: 6px 12px;\n  border-radius: 20px;\n  font-weight: 600;\n  font-size: 13px;\n  display: inline-block;\n}\n\n.info-section[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n\n.info-card[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #fff9c4 0%, #ffe0b2 100%);\n  border-radius: 16px;\n  padding: 24px;\n  border-left: 5px solid #ffb300;\n  box-shadow: 0 4px 12px rgba(255, 179, 0, 0.15);\n}\n.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: #ffb300;\n}\n.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #e65100;\n  font-size: 17px;\n  font-weight: 700;\n}\n.info-card[_ngcontent-%COMP%]   .info-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 12px 0;\n  color: #333;\n  font-size: 14px;\n  font-weight: 600;\n}\n.info-card[_ngcontent-%COMP%]   .info-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:last-of-type {\n  margin-bottom: 0;\n}\n.info-card[_ngcontent-%COMP%]   .info-content[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin: 0;\n  padding-left: 20px;\n  list-style: disc;\n}\n.info-card[_ngcontent-%COMP%]   .info-content[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  margin: 8px 0;\n  color: #555;\n  font-size: 14px;\n  line-height: 1.6;\n  font-weight: 500;\n}\n\n@media (max-width: 768px) {\n  .content-container[_ngcontent-%COMP%] {\n    padding: 15px 12px 30px;\n  }\n  .header-section[_ngcontent-%COMP%] {\n    margin-bottom: 25px;\n    padding: 15px 0;\n  }\n  .header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .livestock-selection[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));\n    gap: 12px;\n    margin-bottom: 25px;\n  }\n  .type-card[_ngcontent-%COMP%] {\n    padding: 14px;\n  }\n  .type-card[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%] {\n    width: 45px;\n    height: 45px;\n    margin-bottom: 8px;\n  }\n  .type-card[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .type-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n  .type-card[_ngcontent-%COMP%]   .nisab-info[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n  .form-section[_ngcontent-%COMP%] {\n    padding: 18px;\n    margin-bottom: 25px;\n  }\n  .form-group[_ngcontent-%COMP%] {\n    margin-bottom: 16px;\n  }\n  .form-label[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .input-field[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .hitung-btn[_ngcontent-%COMP%] {\n    padding: 14px;\n    font-size: 15px;\n  }\n  .nisab-section[_ngcontent-%COMP%] {\n    padding: 16px;\n    margin-bottom: 25px;\n  }\n  .section-header[_ngcontent-%COMP%] {\n    margin-bottom: 16px;\n  }\n  .section-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 16px;\n  }\n  .table-header[_ngcontent-%COMP%], \n   .table-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n    gap: 10px;\n    padding: 12px;\n    font-size: 13px;\n  }\n  .info-card[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%] {\n    gap: 10px;\n    margin-bottom: 12px;\n  }\n  .info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 15px;\n  }\n  .info-card[_ngcontent-%COMP%]   .info-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 13px;\n    margin-bottom: 10px;\n  }\n  .info-card[_ngcontent-%COMP%]   .info-content[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n    font-size: 13px;\n    margin: 6px 0;\n  }\n}\n@media (max-width: 480px) {\n  .livestock-selection[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n  .type-card[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .type-card[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%] {\n    width: 40px;\n    height: 40px;\n    margin-bottom: 6px;\n  }\n  .type-card[_ngcontent-%COMP%]   .type-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .type-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 12px;\n  }\n  .type-card[_ngcontent-%COMP%]   .nisab-info[_ngcontent-%COMP%] {\n    font-size: 10px;\n  }\n  .table-header[_ngcontent-%COMP%], \n   .table-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 8px;\n    padding: 10px;\n    font-size: 12px;\n  }\n  .result-value[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.result-box[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1f7a1f 0%, #2d9c2d 100%);\n  border-radius: 12px;\n  padding: 25px;\n  text-align: center;\n  color: #fff;\n}\n\n.result-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  opacity: 0.9;\n  margin: 0 0 8px 0;\n}\n\n.result-value[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 700;\n  margin: 0;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvemFrYXQtdGVybmFrL3pha2F0LXRlcm5hay5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSwrREFBQTtFQUNBLFlBQUE7QUFDRjs7QUFFQTtFQUNFLHVCQUFBO0VBQ0EsaUJBQUE7RUFDQSxjQUFBO0FBQ0Y7O0FBR0E7RUFDRSxrQkFBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtBQUFGO0FBRUU7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSxzQkFBQTtBQUFKO0FBR0U7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFNBQUE7RUFDQSxnQkFBQTtBQURKOztBQU1BO0VBQ0UsYUFBQTtFQUNBLDJEQUFBO0VBQ0EsU0FBQTtFQUNBLG1CQUFBO0FBSEY7O0FBTUE7RUFDRSxpQkFBQTtFQUNBLG1CQUFBO0VBQ0EsYUFBQTtFQUNBLHlCQUFBO0VBQ0EsZUFBQTtFQUNBLGlEQUFBO0VBQ0Esa0JBQUE7RUFDQSx5Q0FBQTtFQUNBLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7QUFIRjtBQUtFO0VBQ0UscUJBQUE7RUFDQSw4Q0FBQTtFQUNBLDJCQUFBO0FBSEo7QUFNRTtFQUNFLDZEQUFBO0VBQ0EscUJBQUE7RUFDQSxZQUFBO0VBQ0EsNkNBQUE7QUFKSjtBQU1JO0VBQ0Usb0NBQUE7QUFKTjtBQUtNO0VBQ0UsWUFBQTtBQUhSO0FBT0k7RUFDRSwrQkFBQTtBQUxOO0FBU0U7RUFDRSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGtDQUFBO0VBQ0Esa0JBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSx1QkFBQTtFQUNBLG1CQUFBO0VBQ0EseUJBQUE7QUFQSjtBQVNJO0VBQ0UsZUFBQTtFQUNBLGNBQUE7QUFQTjtBQVdFO0VBQ0UsT0FBQTtBQVRKO0FBV0k7RUFDRSxpQkFBQTtFQUNBLGVBQUE7RUFDQSxnQkFBQTtFQUNBLFdBQUE7QUFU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QUFBO0lBQ0EsMkJBQUE7RUF6RkY7RUEyRkE7SUFDRSxVQUFBO0lBQ0Esd0JBQUE7RUF6RkY7QUFDRjtBQTRGQTtFQUNFLDZEQUFBO0VBQ0EsbUJBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0FBMUZGOztBQTZGQTtFQUNFLGVBQUE7RUFDQSxZQUFBO0VBQ0EsaUJBQUE7QUExRkY7O0FBNkZBO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsU0FBQTtBQTFGRiIsInNvdXJjZXNDb250ZW50IjpbIi56YWthdC1jb250ZW50IHtcclxuICAtLWJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmMGY5ZjcgMCUsICNlOGY1ZTkgMTAwJSk7XHJcbiAgLS1wYWRkaW5nOiAwO1xyXG59XHJcblxyXG4uY29udGVudC1jb250YWluZXIge1xyXG4gIHBhZGRpbmc6IDIwcHggMTVweCA0MHB4O1xyXG4gIG1heC13aWR0aDogMTIwMHB4O1xyXG4gIG1hcmdpbjogMCBhdXRvO1xyXG59XHJcblxyXG4vLyBIZWFkZXIgU2VjdGlvblxyXG4uaGVhZGVyLXNlY3Rpb24ge1xyXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICBtYXJnaW4tYm90dG9tOiAzNXB4O1xyXG4gIHBhZGRpbmc6IDI1cHggMDtcclxuXHJcbiAgaDIge1xyXG4gICAgZm9udC1zaXplOiAyOHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgbWFyZ2luOiAwIDAgMTJweCAwO1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IC0wLjVweDtcclxuICB9XHJcblxyXG4gIHAge1xyXG4gICAgZm9udC1zaXplOiAxNXB4O1xyXG4gICAgY29sb3I6ICM2NjY7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBmb250LXdlaWdodDogNTAwO1xyXG4gIH1cclxufVxyXG5cclxuLy8gTGl2ZXN0b2NrIFNlbGVjdGlvbiBDYXJkc1xyXG4ubGl2ZXN0b2NrLXNlbGVjdGlvbiB7XHJcbiAgZGlzcGxheTogZ3JpZDtcclxuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdChhdXRvLWZpdCwgbWlubWF4KDE1MHB4LCAxZnIpKTtcclxuICBnYXA6IDE1cHg7XHJcbiAgbWFyZ2luLWJvdHRvbTogMzBweDtcclxufVxyXG5cclxuLnR5cGUtY2FyZCB7XHJcbiAgYmFja2dyb3VuZDogd2hpdGU7XHJcbiAgYm9yZGVyLXJhZGl1czogMTRweDtcclxuICBwYWRkaW5nOiAxOHB4O1xyXG4gIGJvcmRlcjogMnB4IHNvbGlkICNlOGU4ZTg7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGN1YmljLWJlemllcigwLjQsIDAsIDAuMiwgMSk7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDAsIDAsIDAsIDAuMDUpO1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcclxuXHJcbiAgJjpob3ZlciB7XHJcbiAgICBib3JkZXItY29sb3I6ICM0Y2FmNTA7XHJcbiAgICBib3gtc2hhZG93OiAwIDhweCAxNnB4IHJnYmEoNzYsIDE3NSwgODAsIDAuMTUpO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC00cHgpO1xyXG4gIH1cclxuXHJcbiAgJi5hY3RpdmUge1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzRjYWY1MCAwJSwgIzFmN2ExZiAxMDAlKTtcclxuICAgIGJvcmRlci1jb2xvcjogIzFmN2ExZjtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIGJveC1zaGFkb3c6IDAgOHB4IDI0cHggcmdiYSg3NiwgMTc1LCA4MCwgMC4zKTtcclxuXHJcbiAgICAudHlwZS1pY29uIHtcclxuICAgICAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjIpO1xyXG4gICAgICBpb24taWNvbiB7XHJcbiAgICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLm5pc2FiLWluZm8ge1xyXG4gICAgICBjb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLnR5cGUtaWNvbiB7XHJcbiAgICB3aWR0aDogNTBweDtcclxuICAgIGhlaWdodDogNTBweDtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoNzYsIDE3NSwgODAsIDAuMSk7XHJcbiAgICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTJweDtcclxuICAgIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XHJcblxyXG4gICAgaW9uLWljb24ge1xyXG4gICAgICBmb250LXNpemU6IDI4cHg7XHJcbiAgICAgIGNvbG9yOiAjNGNhZjUwO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLnR5cGUtaW5mbyB7XHJcbiAgICBmbGV4OiAxO1xyXG5cclxuICAgIGgzIHtcclxuICAgICAgbWFyZ2luOiAwIDAgNnB4IDA7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTVweDtcclxuICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgICAgY29sb3I6ICMzMzM7XHJcbiAgICB9XHJcblxyXG4gICAgLm5pc2FiLWluZm8ge1xyXG4gICAgICBtYXJnaW46IDA7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTJweDtcclxuICAgICAgY29sb3I6ICM5OTk7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA1MDA7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuY2hlY2staWNvbiB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6IDEwcHg7XHJcbiAgICByaWdodDogMTBweDtcclxuICAgIGZvbnQtc2l6ZTogMjRweDtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICB9XHJcbn1cclxuXHJcbi8vIEZvcm0gU2VjdGlvblxyXG4uZm9ybS1zZWN0aW9uIHtcclxuICBiYWNrZ3JvdW5kOiB3aGl0ZTtcclxuICBib3JkZXItcmFkaXVzOiAxNnB4O1xyXG4gIHBhZGRpbmc6IDI1cHg7XHJcbiAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDAsIDAsIDAsIDAuMDgpO1xyXG4gIG1hcmdpbi1ib3R0b206IDMwcHg7XHJcbiAgYm9yZGVyLXRvcDogNXB4IHNvbGlkICM0Y2FmNTA7XHJcbn1cclxuXHJcbi5mb3JtLWdyb3VwIHtcclxuICBtYXJnaW4tYm90dG9tOiAyMnB4O1xyXG5cclxuICAmOmxhc3QtY2hpbGQge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMDtcclxuICB9XHJcblxyXG4gIC5mb3JtLWxhYmVsIHtcclxuICAgIGRpc3BsYXk6IGJsb2NrO1xyXG4gICAgZm9udC1zaXplOiAxNXB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTBweDtcclxuICAgIGxldHRlci1zcGFjaW5nOiAtMC4zcHg7XHJcbiAgfVxyXG59XHJcblxyXG4uc2VsZWN0ZWQtdHlwZS1ib3gge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmMGY5ZjcgMCUsICNlOGY1ZTkgMTAwJSk7XHJcbiAgYm9yZGVyOiAycHggc29saWQgIzRjYWY1MDtcclxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIHBhZGRpbmc6IDE0cHggMTZweDtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZ2FwOiAxMnB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgY29sb3I6ICMxZjdhMWY7XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMjRweDtcclxuICAgIGNvbG9yOiAjNGNhZjUwO1xyXG4gIH1cclxufVxyXG5cclxuLmlucHV0LWZpZWxkIHtcclxuICB3aWR0aDogMTAwJTtcclxuICAtLXBhZGRpbmctc3RhcnQ6IDE0cHg7XHJcbiAgLS1wYWRkaW5nLWVuZDogMTRweDtcclxuICAtLXBhZGRpbmctdG9wOiAxMnB4O1xyXG4gIC0tcGFkZGluZy1ib3R0b206IDEycHg7XHJcbiAgLS1iYWNrZ3JvdW5kOiAjZjVmNWY1O1xyXG4gIC0tY29sb3I6ICMzMzM7XHJcbiAgLS1ib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIGJvcmRlcjogMnB4IHNvbGlkICNlMGUwZTA7XHJcbiAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xyXG5cclxuICAmOmZvY3VzIHtcclxuICAgIC0tYmFja2dyb3VuZDogI2ZmZmZmZjtcclxuICAgIGJvcmRlcjogMnB4IHNvbGlkICM0Y2FmNTAgIWltcG9ydGFudDtcclxuICAgIGJveC1zaGFkb3c6IDAgMCAwIDRweCByZ2JhKDc2LCAxNzUsIDgwLCAwLjEpICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG59XHJcblxyXG4uaGludC10ZXh0IHtcclxuICBtYXJnaW4tdG9wOiA2cHg7XHJcbiAgZm9udC1zaXplOiAxM3B4O1xyXG4gIGNvbG9yOiAjOTk5O1xyXG4gIGZvbnQtd2VpZ2h0OiA1MDA7XHJcbn1cclxuXHJcbi5oaXR1bmctYnRuIHtcclxuICB3aWR0aDogMTAwJTtcclxuICBwYWRkaW5nOiAxNnB4O1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM0Y2FmNTAgMCUsICMxZjdhMWYgMTAwJSk7XHJcbiAgY29sb3I6IHdoaXRlO1xyXG4gIGJvcmRlcjogbm9uZTtcclxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgZm9udC1zaXplOiAxNnB4O1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBjdWJpYy1iZXppZXIoMC40LCAwLCAwLjIsIDEpO1xyXG4gIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSg3NiwgMTc1LCA4MCwgMC4zKTtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgZ2FwOiA4cHg7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IDAuNXB4O1xyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIGJveC1zaGFkb3c6IDAgOHB4IDI0cHggcmdiYSg3NiwgMTc1LCA4MCwgMC40KTtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICB9XHJcblxyXG4gICY6YWN0aXZlIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICB9XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICB9XHJcbn1cclxuXHJcbi8vIFJlc3VsdCBTZWN0aW9uXHJcbi5yZXN1bHQtc2VjdGlvbiB7XHJcbiAgbWFyZ2luLWJvdHRvbTogMzBweDtcclxuICBhbmltYXRpb246IHNsaWRlVXAgMC40cyBjdWJpYy1iZXppZXIoMC40LCAwLCAwLjIsIDEpO1xyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIHNsaWRlVXAge1xyXG4gIGZyb20ge1xyXG4gICAgb3BhY2l0eTogMDtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgyMHB4KTtcclxuICB9XHJcbiAgdG8ge1xyXG4gICAgb3BhY2l0eTogMTtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICB9XHJcbn1cclxuXHJcbi5yZXN1bHQtY2FyZCB7XHJcbiAgYm9yZGVyLXJhZGl1czogMTZweDtcclxuICBwYWRkaW5nOiAyNHB4O1xyXG4gIGJveC1zaGFkb3c6IDAgOHB4IDI0cHggcmdiYSgwLCAwLCAwLCAwLjEyKTtcclxuXHJcbiAgJi5zdWNjZXNzIHtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNlOGY1ZTkgMCUsICNjOGU2YzkgMTAwJSk7XHJcbiAgICBib3JkZXItbGVmdDogNXB4IHNvbGlkICM0Y2FmNTA7XHJcbiAgICBib3JkZXItdG9wOiA1cHggc29saWQgIzRjYWY1MDtcclxuICB9XHJcblxyXG4gIC5yZXN1bHQtaGVhZGVyIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgZ2FwOiAxMnB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMThweDtcclxuXHJcbiAgICBpb24taWNvbiB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMzJweDtcclxuICAgICAgY29sb3I6ICM0Y2FmNTA7XHJcbiAgICB9XHJcblxyXG4gICAgaDMge1xyXG4gICAgICBtYXJnaW46IDA7XHJcbiAgICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgICBmb250LXNpemU6IDE4cHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAucmVzdWx0LWNvbnRlbnQge1xyXG4gICAgLnJlc3VsdC1sYWJlbCB7XHJcbiAgICAgIG1hcmdpbjogMCAwIDEwcHggMDtcclxuICAgICAgY29sb3I6ICM2NjY7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTVweDtcclxuICAgICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICAgIH1cclxuXHJcbiAgICAucmVzdWx0LXZhbHVlIHtcclxuICAgICAgbWFyZ2luOiAwIDAgMTJweCAwO1xyXG4gICAgICBmb250LXNpemU6IDI2cHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICAgIGNvbG9yOiAjMWY3YTFmO1xyXG4gICAgICBsaW5lLWhlaWdodDogMS4zO1xyXG4gICAgfVxyXG5cclxuICAgIC5yZXN1bHQtZGV0YWlsIHtcclxuICAgICAgbWFyZ2luOiAwO1xyXG4gICAgICBjb2xvcjogIzU1NTtcclxuICAgICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgICBsaW5lLWhlaWdodDogMS42O1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLy8gTmlzYWIgVGFibGUgU2VjdGlvblxyXG4ubmlzYWItc2VjdGlvbiB7XHJcbiAgYmFja2dyb3VuZDogd2hpdGU7XHJcbiAgYm9yZGVyLXJhZGl1czogMTZweDtcclxuICBwYWRkaW5nOiAyNHB4O1xyXG4gIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgwLCAwLCAwLCAwLjA4KTtcclxuICBtYXJnaW4tYm90dG9tOiAzMHB4O1xyXG4gIGJvcmRlci10b3A6IDVweCBzb2xpZCAjNGNhZjUwO1xyXG59XHJcblxyXG4uc2VjdGlvbi1oZWFkZXIge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBnYXA6IDEycHg7XHJcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuXHJcbiAgaW9uLWljb24ge1xyXG4gICAgZm9udC1zaXplOiAyNnB4O1xyXG4gICAgY29sb3I6ICM0Y2FmNTA7XHJcbiAgfVxyXG5cclxuICBoMyB7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgIGZvbnQtc2l6ZTogMThweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICBsZXR0ZXItc3BhY2luZzogLTAuM3B4O1xyXG4gIH1cclxufVxyXG5cclxuLm5pc2FiLXRhYmxlIHtcclxuICBvdmVyZmxvdy14OiBhdXRvO1xyXG4gIC13ZWJraXQtb3ZlcmZsb3ctc2Nyb2xsaW5nOiB0b3VjaDtcclxufVxyXG5cclxuLnRhYmxlLWhlYWRlciB7XHJcbiAgZGlzcGxheTogZ3JpZDtcclxuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciAxLjVmcjtcclxuICBnYXA6IDE1cHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzRjYWY1MCAwJSwgIzFmN2ExZiAxMDAlKTtcclxuICBwYWRkaW5nOiAxNHB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEwcHggMTBweCAwIDA7XHJcbiAgbWFyZ2luLWJvdHRvbTogMDtcclxufVxyXG5cclxuLmhlYWRlci1jZWxsIHtcclxuICBjb2xvcjogd2hpdGU7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBmb250LXNpemU6IDE0cHg7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IDAuNXB4O1xyXG59XHJcblxyXG4udGFibGUtcm93IHtcclxuICBkaXNwbGF5OiBncmlkO1xyXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIDEuNWZyO1xyXG4gIGdhcDogMTVweDtcclxuICBwYWRkaW5nOiAxNnB4IDE0cHg7XHJcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNmMGYwZjA7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuXHJcbiAgJjpsYXN0LWNoaWxkIHtcclxuICAgIGJvcmRlci1ib3R0b206IG5vbmU7XHJcbiAgICBib3JkZXItcmFkaXVzOiAwIDAgMTBweCAxMHB4O1xyXG4gIH1cclxuXHJcbiAgJjpudGgtY2hpbGQoZXZlbikge1xyXG4gICAgYmFja2dyb3VuZDogI2Y5ZjlmOTtcclxuICB9XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYmFja2dyb3VuZDogI2YwZjlmNztcclxuICAgIHRyYW5zaXRpb246IGJhY2tncm91bmQgMC4zcyBlYXNlO1xyXG4gIH1cclxufVxyXG5cclxuLmNlbGwge1xyXG4gIGZvbnQtc2l6ZTogMTRweDtcclxuICBjb2xvcjogIzMzMztcclxuICBmb250LXdlaWdodDogNTAwO1xyXG5cclxuICAmLnJhbmdlLWNlbGwge1xyXG4gICAgY29sb3I6ICMxZjdhMWY7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gIH1cclxuXHJcbiAgJi56YWthdC1jZWxsIHtcclxuICAgIC56YWthdC1iYWRnZSB7XHJcbiAgICAgIGJhY2tncm91bmQ6IHJnYmEoNzYsIDE3NSwgODAsIDAuMTUpO1xyXG4gICAgICBjb2xvcjogIzFmN2ExZjtcclxuICAgICAgcGFkZGluZzogNnB4IDEycHg7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDIwcHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgICAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLy8gSW5mb3JtYXRpb24gU2VjdGlvblxyXG4uaW5mby1zZWN0aW9uIHtcclxuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG59XHJcblxyXG4uaW5mby1jYXJkIHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmZmOWM0IDAlLCAjZmZlMGIyIDEwMCUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XHJcbiAgcGFkZGluZzogMjRweDtcclxuICBib3JkZXItbGVmdDogNXB4IHNvbGlkICNmZmIzMDA7XHJcbiAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDI1NSwgMTc5LCAwLCAwLjE1KTtcclxuXHJcbiAgLmluZm8taGVhZGVyIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgZ2FwOiAxMnB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTZweDtcclxuXHJcbiAgICBpb24taWNvbiB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMjhweDtcclxuICAgICAgY29sb3I6ICNmZmIzMDA7XHJcbiAgICB9XHJcblxyXG4gICAgaDMge1xyXG4gICAgICBtYXJnaW46IDA7XHJcbiAgICAgIGNvbG9yOiAjZTY1MTAwO1xyXG4gICAgICBmb250LXNpemU6IDE3cHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuaW5mby1jb250ZW50IHtcclxuICAgIHAge1xyXG4gICAgICBtYXJnaW46IDAgMCAxMnB4IDA7XHJcbiAgICAgIGNvbG9yOiAjMzMzO1xyXG4gICAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcblxyXG4gICAgICAmOmxhc3Qtb2YtdHlwZSB7XHJcbiAgICAgICAgbWFyZ2luLWJvdHRvbTogMDtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHVsIHtcclxuICAgICAgbWFyZ2luOiAwO1xyXG4gICAgICBwYWRkaW5nLWxlZnQ6IDIwcHg7XHJcbiAgICAgIGxpc3Qtc3R5bGU6IGRpc2M7XHJcblxyXG4gICAgICBsaSB7XHJcbiAgICAgICAgbWFyZ2luOiA4cHggMDtcclxuICAgICAgICBjb2xvcjogIzU1NTtcclxuICAgICAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICAgICAgbGluZS1oZWlnaHQ6IDEuNjtcclxuICAgICAgICBmb250LXdlaWdodDogNTAwO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG4vLyBSZXNwb25zaXZlXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xyXG4gIC5jb250ZW50LWNvbnRhaW5lciB7XHJcbiAgICBwYWRkaW5nOiAxNXB4IDEycHggMzBweDtcclxuICB9XHJcblxyXG4gIC5oZWFkZXItc2VjdGlvbiB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAyNXB4O1xyXG4gICAgcGFkZGluZzogMTVweCAwO1xyXG5cclxuICAgIGgyIHtcclxuICAgICAgZm9udC1zaXplOiAyNHB4O1xyXG4gICAgfVxyXG5cclxuICAgIHAge1xyXG4gICAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAubGl2ZXN0b2NrLXNlbGVjdGlvbiB7XHJcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdChhdXRvLWZpdCwgbWlubWF4KDEzMHB4LCAxZnIpKTtcclxuICAgIGdhcDogMTJweDtcclxuICAgIG1hcmdpbi1ib3R0b206IDI1cHg7XHJcbiAgfVxyXG5cclxuICAudHlwZS1jYXJkIHtcclxuICAgIHBhZGRpbmc6IDE0cHg7XHJcblxyXG4gICAgLnR5cGUtaWNvbiB7XHJcbiAgICAgIHdpZHRoOiA0NXB4O1xyXG4gICAgICBoZWlnaHQ6IDQ1cHg7XHJcbiAgICAgIG1hcmdpbi1ib3R0b206IDhweDtcclxuXHJcbiAgICAgIGlvbi1pY29uIHtcclxuICAgICAgICBmb250LXNpemU6IDI0cHg7XHJcbiAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBoMyB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgIH1cclxuXHJcbiAgICAubmlzYWItaW5mbyB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTFweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5mb3JtLXNlY3Rpb24ge1xyXG4gICAgcGFkZGluZzogMThweDtcclxuICAgIG1hcmdpbi1ib3R0b206IDI1cHg7XHJcbiAgfVxyXG5cclxuICAuZm9ybS1ncm91cCB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxNnB4O1xyXG4gIH1cclxuXHJcbiAgLmZvcm0tbGFiZWwge1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gIH1cclxuXHJcbiAgLmlucHV0LWZpZWxkIHtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICB9XHJcblxyXG4gIC5oaXR1bmctYnRuIHtcclxuICAgIHBhZGRpbmc6IDE0cHg7XHJcbiAgICBmb250LXNpemU6IDE1cHg7XHJcbiAgfVxyXG5cclxuICAubmlzYWItc2VjdGlvbiB7XHJcbiAgICBwYWRkaW5nOiAxNnB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjVweDtcclxuICB9XHJcblxyXG4gIC5zZWN0aW9uLWhlYWRlciB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxNnB4O1xyXG5cclxuICAgIGlvbi1pY29uIHtcclxuICAgICAgZm9udC1zaXplOiAyMnB4O1xyXG4gICAgfVxyXG5cclxuICAgIGgzIHtcclxuICAgICAgZm9udC1zaXplOiAxNnB4O1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLnRhYmxlLWhlYWRlcixcclxuICAudGFibGUtcm93IHtcclxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIDFmcjtcclxuICAgIGdhcDogMTBweDtcclxuICAgIHBhZGRpbmc6IDEycHg7XHJcbiAgICBmb250LXNpemU6IDEzcHg7XHJcbiAgfVxyXG5cclxuICAuaW5mby1jYXJkIHtcclxuICAgIHBhZGRpbmc6IDE2cHg7XHJcblxyXG4gICAgLmluZm8taGVhZGVyIHtcclxuICAgICAgZ2FwOiAxMHB4O1xyXG4gICAgICBtYXJnaW4tYm90dG9tOiAxMnB4O1xyXG5cclxuICAgICAgaW9uLWljb24ge1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMjRweDtcclxuICAgICAgfVxyXG5cclxuICAgICAgaDMge1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMTVweDtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC5pbmZvLWNvbnRlbnQge1xyXG4gICAgICBwIHtcclxuICAgICAgICBmb250LXNpemU6IDEzcHg7XHJcbiAgICAgICAgbWFyZ2luLWJvdHRvbTogMTBweDtcclxuICAgICAgfVxyXG5cclxuICAgICAgdWwgbGkge1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgICAgICBtYXJnaW46IDZweCAwO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG5AbWVkaWEgKG1heC13aWR0aDogNDgwcHgpIHtcclxuICAubGl2ZXN0b2NrLXNlbGVjdGlvbiB7XHJcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdCgzLCAxZnIpO1xyXG4gIH1cclxuXHJcbiAgLnR5cGUtY2FyZCB7XHJcbiAgICBwYWRkaW5nOiAxMnB4O1xyXG5cclxuICAgIC50eXBlLWljb24ge1xyXG4gICAgICB3aWR0aDogNDBweDtcclxuICAgICAgaGVpZ2h0OiA0MHB4O1xyXG4gICAgICBtYXJnaW4tYm90dG9tOiA2cHg7XHJcblxyXG4gICAgICBpb24taWNvbiB7XHJcbiAgICAgICAgZm9udC1zaXplOiAyMHB4O1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgaDMge1xyXG4gICAgICBmb250LXNpemU6IDEycHg7XHJcbiAgICB9XHJcblxyXG4gICAgLm5pc2FiLWluZm8ge1xyXG4gICAgICBmb250LXNpemU6IDEwcHg7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAudGFibGUtaGVhZGVyLFxyXG4gIC50YWJsZS1yb3cge1xyXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XHJcbiAgICBnYXA6IDhweDtcclxuICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbiAgfVxyXG5cclxuICAucmVzdWx0LXZhbHVlIHtcclxuICAgIGZvbnQtc2l6ZTogMjJweDtcclxuICB9XHJcbn1cclxuXHJcbkBrZXlmcmFtZXMgc2xpZGVVcCB7XHJcbiAgZnJvbSB7XHJcbiAgICBvcGFjaXR5OiAwO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDIwcHgpO1xyXG4gIH1cclxuICB0byB7XHJcbiAgICBvcGFjaXR5OiAxO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gIH1cclxufVxyXG5cclxuLnJlc3VsdC1ib3gge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMxZjdhMWYgMCUsICMyZDljMmQgMTAwJSk7XHJcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcclxuICBwYWRkaW5nOiAyNXB4O1xyXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICBjb2xvcjogI2ZmZjtcclxufVxyXG5cclxuLnJlc3VsdC1sYWJlbCB7XHJcbiAgZm9udC1zaXplOiAxNHB4O1xyXG4gIG9wYWNpdHk6IDAuOTtcclxuICBtYXJnaW46IDAgMCA4cHggMDtcclxufVxyXG5cclxuLnJlc3VsdC12YWx1ZSB7XHJcbiAgZm9udC1zaXplOiAyOHB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgbWFyZ2luOiAwO1xyXG59XHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_zakat-ternak_zakat-ternak_module_ts.js.map