"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_laporan_laporan_module_ts"],{

/***/ 8191
/*!*********************************************************!*\
  !*** ./src/app/pages/laporan/laporan-routing.module.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LaporanPageRoutingModule: () => (/* binding */ LaporanPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _laporan_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./laporan.page */ 5857);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _laporan_page__WEBPACK_IMPORTED_MODULE_1__.LaporanPage
}];
class LaporanPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function LaporanPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || LaporanPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: LaporanPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](LaporanPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 5774
/*!*************************************************!*\
  !*** ./src/app/pages/laporan/laporan.module.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LaporanPageModule: () => (/* binding */ LaporanPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _laporan_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./laporan-routing.module */ 8191);
/* harmony import */ var _laporan_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./laporan.page */ 5857);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;






class LaporanPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function LaporanPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || LaporanPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: LaporanPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _laporan_routing_module__WEBPACK_IMPORTED_MODULE_3__.LaporanPageRoutingModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](LaporanPageModule, {
    declarations: [_laporan_page__WEBPACK_IMPORTED_MODULE_4__.LaporanPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _laporan_routing_module__WEBPACK_IMPORTED_MODULE_3__.LaporanPageRoutingModule]
  });
})();

/***/ },

/***/ 5857
/*!***********************************************!*\
  !*** ./src/app/pages/laporan/laporan.page.ts ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LaporanPage: () => (/* binding */ LaporanPage)
/* harmony export */ });
/* harmony import */ var C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var src_app_services_laporan_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/services/laporan.service */ 9917);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 819);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 3900);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 4456);

var _staticBlock;









function LaporanPage_button_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_button_36_Template_button_click_0_listener() {
      const filter_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.filterByCategory(filter_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const filter_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("active", ctx_r2.isFilterSelected(filter_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", filter_r2, " ");
  }
}
function LaporanPage_div_38_div_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 47)(1, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](2, "ion-icon", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4, "Ada catatan");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
  }
}
function LaporanPage_div_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_38_Template_div_click_0_listener() {
      const item_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.openDetail(item_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "div", 30)(2, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "ion-icon", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "div", 33)(5, "div", 34)(6, "h4", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "span", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "p", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](11, "ion-icon", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](14, "ion-icon", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](15, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](16, "div", 42)(17, "div", 43)(18, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](19, "Jumlah");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](20, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](22, "div", 43)(23, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](24, "Penerima");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](25, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](27, LaporanPage_div_38_div_27_Template, 5, 0, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("name", item_r5.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](item_r5.type);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassMap"]("status-" + (item_r5.status.toLowerCase() || "pending"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", item_r5.status || "Pending", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r2.formatDate(item_r5.date), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.formatCurrency(item_r5.amount));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](item_r5.recipient);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", item_r5.notes);
  }
}
function LaporanPage_div_39_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "ion-icon", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3, "Tidak ada laporan untuk kategori ini");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
}
function LaporanPage_div_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_40_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.closeModal());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function LaporanPage_div_41_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.formData.type);
  }
}
function LaporanPage_div_41_select_24_option_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "option", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const type_r9 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("value", type_r9);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](type_r9);
  }
}
function LaporanPage_div_41_select_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "select", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_41_select_24_Template_select_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.formData.type, $event) || (ctx_r2.formData.type = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, LaporanPage_div_41_select_24_option_1_Template, 2, 2, "option", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.formData.type);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r2.zakahTypes);
  }
}
function LaporanPage_div_41_div_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.formatCurrency(ctx_r2.formData.amount));
  }
}
function LaporanPage_div_41_input_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "input", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_41_input_29_Template_input_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.formData.amount, $event) || (ctx_r2.formData.amount = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.formData.amount);
  }
}
function LaporanPage_div_41_div_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.formData.date);
  }
}
function LaporanPage_div_41_input_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "input", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_41_input_34_Template_input_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r11);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.formData.date, $event) || (ctx_r2.formData.date = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.formData.date);
  }
}
function LaporanPage_div_41_div_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 88)(1, "span", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.formData.status);
  }
}
function LaporanPage_div_41_select_39_option_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "option", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const status_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("value", status_r13);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](status_r13);
  }
}
function LaporanPage_div_41_select_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "select", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_41_select_39_Template_select_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r12);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.formData.status, $event) || (ctx_r2.formData.status = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, LaporanPage_div_41_select_39_option_1_Template, 2, 2, "option", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.formData.status);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r2.statusOptions);
  }
}
function LaporanPage_div_41_div_46_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.formData.recipient);
  }
}
function LaporanPage_div_41_input_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "input", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_41_input_47_Template_input_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r14);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.formData.recipient, $event) || (ctx_r2.formData.recipient = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.formData.recipient);
  }
}
function LaporanPage_div_41_div_51_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.formData.description);
  }
}
function LaporanPage_div_41_textarea_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "textarea", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_41_textarea_52_Template_textarea_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.formData.description, $event) || (ctx_r2.formData.description = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.formData.description);
  }
}
function LaporanPage_div_41_button_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "button", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_41_button_65_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r16);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.saveChanges());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "ion-icon", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, " Simpan ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function LaporanPage_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 53)(1, "div", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_41_Template_div_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "div", 55)(3, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](4, "ion-icon", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "div", 57)(6, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "p", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_41_Template_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.closeModal());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](11, "ion-icon", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](12, "div", 61)(13, "div", 62)(14, "button", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_41_Template_button_click_14_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.toggleEditMode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](15, "ion-icon", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](17, "div", 64)(18, "h4", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](19, "Detail Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](20, "div", 66)(21, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](22, "Jenis Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](23, LaporanPage_div_41_div_23_Template, 2, 1, "div", 67)(24, LaporanPage_div_41_select_24_Template, 2, 2, "select", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](25, "div", 66)(26, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](27, "Jumlah");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](28, LaporanPage_div_41_div_28_Template, 2, 1, "div", 69)(29, LaporanPage_div_41_input_29_Template, 1, 1, "input", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](30, "div", 66)(31, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](32, "Tanggal");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](33, LaporanPage_div_41_div_33_Template, 2, 1, "div", 71)(34, LaporanPage_div_41_input_34_Template, 1, 1, "input", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](35, "div", 66)(36, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](37, "Status");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](38, LaporanPage_div_41_div_38_Template, 3, 1, "div", 71)(39, LaporanPage_div_41_select_39_Template, 2, 2, "select", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](40, "div", 64)(41, "h4", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](42, "Penerima Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](43, "div", 66)(44, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](45, "Penerima");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](46, LaporanPage_div_41_div_46_Template, 2, 1, "div", 71)(47, LaporanPage_div_41_input_47_Template, 1, 1, "input", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](48, "div", 66)(49, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](50, "Deskripsi");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](51, LaporanPage_div_41_div_51_Template, 2, 1, "div", 71)(52, LaporanPage_div_41_textarea_52_Template, 1, 1, "textarea", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](53, "div", 64)(54, "h4", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](55, "Catatan Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](56, "textarea", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_41_Template_textarea_ngModelChange_56_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.formData.notes, $event) || (ctx_r2.formData.notes = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](57, "p", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](58, "Catatan akan membantu Anda mengingat detail pembayaran zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](59, "div", 77)(60, "button", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_41_Template_button_click_60_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.deleteItem(ctx_r2.selectedItem));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](61, "ion-icon", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](62, " Hapus ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](63, "button", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_41_Template_button_click_63_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.closeModal());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](64, "Batal");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](65, LaporanPage_div_41_button_65_Template, 3, 0, "button", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("name", ctx_r2.selectedItem.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.formData.type);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.formatDate(ctx_r2.formData.date));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("active", ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("name", ctx_r2.isEditMode ? "checkmark" : "pencil");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r2.isEditMode ? "Mode Edit Aktif" : "Edit Data", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.formData.notes);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", !ctx_r2.isEditMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r2.isEditMode);
  }
}
function LaporanPage_div_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_42_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r17);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.closeAddModal());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function LaporanPage_div_43_option_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "option", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const type_r19 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("value", type_r19);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](type_r19);
  }
}
function LaporanPage_div_43_option_35_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "option", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const status_r20 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("value", status_r20);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](status_r20);
  }
}
function LaporanPage_div_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 95)(1, "div", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_43_Template_div_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "div", 55)(3, "div", 57)(4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, "Tambah Zakat Baru");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "p", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](7, "Isi detail zakat yang ingin Anda tambahkan");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_43_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.closeAddModal());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](9, "ion-icon", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "div", 61)(11, "div", 64)(12, "h4", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](13, "Detail Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](14, "div", 97)(15, "label", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](16, "Jenis Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](17, "select", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_43_Template_select_ngModelChange_17_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.newZakatForm.type, $event) || (ctx_r2.newZakatForm.type = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](18, "option", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](19, "Pilih jenis zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](20, LaporanPage_div_43_option_20_Template, 2, 2, "option", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](21, "div", 97)(22, "label", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](23, "Jumlah");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](24, "input", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_43_Template_input_ngModelChange_24_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.newZakatForm.amount, $event) || (ctx_r2.newZakatForm.amount = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](25, "div", 97)(26, "label", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](27, "Tanggal");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](28, "input", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_43_Template_input_ngModelChange_28_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.newZakatForm.date, $event) || (ctx_r2.newZakatForm.date = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](29, "div", 97)(30, "label", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](31, "Status");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](32, "select", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_43_Template_select_ngModelChange_32_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.newZakatForm.status, $event) || (ctx_r2.newZakatForm.status = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](33, "option", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](34, "Pilih status");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](35, LaporanPage_div_43_option_35_Template, 2, 2, "option", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](36, "div", 64)(37, "h4", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](38, "Penerima Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](39, "div", 97)(40, "label", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](41, "Nama Penerima");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](42, "input", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_43_Template_input_ngModelChange_42_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.newZakatForm.recipient, $event) || (ctx_r2.newZakatForm.recipient = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](43, "div", 97)(44, "label", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](45, "Deskripsi");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](46, "textarea", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_43_Template_textarea_ngModelChange_46_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.newZakatForm.description, $event) || (ctx_r2.newZakatForm.description = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](47, "div", 64)(48, "h4", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](49, "Catatan");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](50, "div", 97)(51, "label", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](52, "Catatan Zakat");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](53, "textarea", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function LaporanPage_div_43_Template_textarea_ngModelChange_53_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r2.newZakatForm.notes, $event) || (ctx_r2.newZakatForm.notes = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](54, "div", 77)(55, "button", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_43_Template_button_click_55_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.closeAddModal());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](56, "Batal");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](57, "button", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_div_43_Template_button_click_57_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.addNewZakat());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](58, "ion-icon", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](59, " Tambah Zakat ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.newZakatForm.type);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r2.zakahTypes);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.newZakatForm.amount);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.newZakatForm.date);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.newZakatForm.status);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r2.statusOptions);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.newZakatForm.recipient);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.newZakatForm.description);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.newZakatForm.notes);
  }
}
class LaporanPage {
  get totalZakat() {
    return this.getFilteredLaporan().reduce((sum, item) => sum + item.amount, 0);
  }
  get laporanCount() {
    return this.getFilteredLaporan().length;
  }
  constructor(router, toastController, laporanService) {
    this.router = router;
    this.toastController = toastController;
    this.laporanService = laporanService;
    this.laporan = [];
    this.selectedFilter = 'Semua';
    this.filters = ['Semua', 'Fitrah', 'Mal', 'Hewan', 'Profesi', 'Pertanian', 'Harta'];
    this.selectedItem = null;
    this.isModalOpen = false;
    this.isAddModalOpen = false;
    this.isEditMode = false;
    // Form untuk edit/add
    this.formData = {
      type: '',
      amount: 0,
      date: '',
      status: 'Selesai',
      recipient: '',
      description: '',
      notes: ''
    };
    this.newZakatForm = {
      type: '',
      amount: 0,
      date: '',
      status: 'Selesai',
      recipient: '',
      description: '',
      notes: '',
      icon: 'wallet-outline'
    };
    this.statusOptions = ['Selesai', 'Pending', 'Diproses'];
    this.zakahTypes = ['Zakat Fitrah', 'Zakat Maal', 'Zakat Hewan Ternak', 'Zakat Profesi', 'Zakat Pertanian', 'Zakat Emas', 'Zakat Perak', 'Zakat Tabungan', 'Zakat Perdagangan', 'Zakat Investasi', 'Zakat Rikaz', 'Zakat Lainnya'];
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__.Subject();
  }
  ngOnInit() {
    this.loadLaporanData();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  /**
   * Load data dari service
   */
  loadLaporanData() {
    this.laporanService.getAllLaporan().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.takeUntil)(this.destroy$)).subscribe(data => {
      this.laporan = data;
    });
  }
  goBack() {
    this.router.navigate(['/home']);
  }
  filterByCategory(filter) {
    this.selectedFilter = filter;
  }
  getFilteredLaporan() {
    if (this.selectedFilter === 'Semua') {
      return this.laporan;
    }
    return this.laporan.filter(item => item.category === this.selectedFilter);
  }
  formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);
  }
  formatDate(dateString) {
    return dateString;
  }
  isFilterSelected(filter) {
    return this.selectedFilter === filter;
  }
  openDetail(item) {
    this.selectedItem = {
      ...item
    };
    this.formData = {
      type: item.type,
      amount: item.amount,
      date: item.date,
      status: item.status,
      recipient: item.recipient,
      description: item.description || '',
      notes: item.notes || ''
    };
    this.isEditMode = false;
    this.isModalOpen = true;
  }
  closeModal() {
    this.isModalOpen = false;
    this.isEditMode = false;
    this.selectedItem = null;
    this.formData = {
      type: '',
      amount: 0,
      date: '',
      status: 'Selesai',
      recipient: '',
      description: '',
      notes: ''
    };
  }
  toggleEditMode() {
    this.isEditMode = !this.isEditMode;
  }
  saveChanges() {
    if (!this.formData.type || !this.formData.date || !this.formData.recipient) {
      this.showToast('Mohon isi semua field yang diperlukan!');
      return;
    }
    if (this.selectedItem) {
      // Update di service (akan otomatis tersimpan ke localStorage)
      const updated = this.laporanService.updateLaporan(this.selectedItem.id, {
        type: this.formData.type,
        amount: this.formData.amount,
        date: this.formData.date,
        status: this.formData.status,
        recipient: this.formData.recipient,
        description: this.formData.description,
        notes: this.formData.notes,
        category: this.laporanService.getCategoryFromType(this.formData.type),
        icon: this.laporanService.getIconFromType(this.formData.type)
      });
      if (updated) {
        this.showToast('Data zakat berhasil diperbarui!');
        this.isEditMode = false;
        // Data akan otomatis reload dari service
      } else {
        this.showToast('Gagal memperbarui data zakat!');
      }
    }
  }
  deleteItem(item) {
    const deleted = this.laporanService.deleteLaporan(item.id);
    if (deleted) {
      this.showToast('Laporan zakat berhasil dihapus!');
      this.closeModal();
      // Data akan otomatis reload dari service
    } else {
      this.showToast('Gagal menghapus laporan zakat!');
    }
  }
  openAddModal() {
    // Format date to DD Mon YYYY (e.g., 15 April 2026)
    const today = new Date();
    const dateStr = today.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
    this.newZakatForm = {
      type: '',
      amount: 0,
      date: dateStr,
      status: 'Selesai',
      recipient: '',
      description: '',
      notes: '',
      icon: 'wallet-outline'
    };
    this.isAddModalOpen = true;
  }
  closeAddModal() {
    this.isAddModalOpen = false;
    this.newZakatForm = {
      type: '',
      amount: 0,
      date: '',
      status: 'Selesai',
      recipient: '',
      description: '',
      notes: '',
      icon: 'wallet-outline'
    };
  }
  addNewZakat() {
    if (!this.newZakatForm.type || !this.newZakatForm.date || !this.newZakatForm.recipient) {
      this.showToast('Mohon isi semua field yang diperlukan!');
      return;
    }
    if (this.newZakatForm.amount <= 0) {
      this.showToast('Jumlah zakat harus lebih dari 0!');
      return;
    }
    // Gunakan service untuk tambah data
    const category = this.laporanService.getCategoryFromType(this.newZakatForm.type);
    const icon = this.laporanService.getIconFromType(this.newZakatForm.type);
    this.laporanService.addLaporan({
      type: this.newZakatForm.type,
      category: category,
      amount: this.newZakatForm.amount,
      date: this.newZakatForm.date,
      status: this.newZakatForm.status,
      recipient: this.newZakatForm.recipient,
      icon: icon,
      description: this.newZakatForm.description,
      notes: this.newZakatForm.notes
    });
    this.showToast('Zakat baru berhasil ditambahkan!');
    this.closeAddModal();
    // Data akan otomatis reload dari service
  }
  showToast(message) {
    var _this = this;
    return (0,C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const toast = yield _this.toastController.create({
        message: message,
        duration: 2000,
        position: 'bottom'
      });
      yield toast.present();
    })();
  }
  static #_ = _staticBlock = () => (this.ɵfac = function LaporanPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || LaporanPage)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ToastController), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](src_app_services_laporan_service__WEBPACK_IMPORTED_MODULE_1__.LaporanService));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: LaporanPage,
    selectors: [["app-laporan"]],
    standalone: false,
    decls: 44,
    vars: 11,
    consts: [[3, "translucent"], ["color", "success"], ["slot", "start"], ["defaultHref", "/home", "text", ""], [1, "ion-text-center"], [1, "laporan-content", 3, "fullscreen"], [1, "content-container"], [1, "header-image"], ["src", "assets/Laporan.png", "alt", "Laporan"], [1, "header-section"], [1, "summary-section"], [1, "summary-card"], [1, "summary-info"], [1, "summary-label"], [1, "summary-value"], ["name", "checkmark-circle-outline", 1, "summary-icon"], ["name", "document-outline", 1, "summary-icon"], [1, "filter-section"], [1, "filter-buttons"], [1, "add-btn", 3, "click"], ["name", "add-outline"], ["class", "filter-btn", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "laporan-list"], ["class", "laporan-card", 3, "click", 4, "ngFor", "ngForOf"], ["class", "empty-state", 4, "ngIf"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], ["class", "detail-modal", 4, "ngIf"], ["class", "add-modal", 4, "ngIf"], [1, "filter-btn", 3, "click"], [1, "laporan-card", 3, "click"], [1, "card-header"], [1, "card-icon"], [3, "name"], [1, "card-info"], [1, "card-title-row"], [1, "card-type"], [1, "status-badge"], [1, "card-date"], ["name", "calendar-outline"], [1, "card-action"], ["name", "chevron-forward-outline"], [1, "card-divider"], [1, "card-details"], [1, "detail-item"], [1, "detail-label"], [1, "detail-value"], ["class", "card-footer", 4, "ngIf"], [1, "card-footer"], [1, "notes-preview"], ["name", "document-text-outline"], [1, "empty-state"], ["name", "document-outline"], [1, "modal-overlay", 3, "click"], [1, "detail-modal"], [1, "modal-content", 3, "click"], [1, "modal-header"], [1, "modal-header-icon"], [1, "modal-header-info"], [1, "modal-date"], [1, "modal-close", 3, "click"], ["name", "close-outline"], [1, "modal-body"], [1, "edit-toggle"], [1, "btn-edit-toggle", 3, "click"], [1, "modal-section"], [1, "section-title"], [1, "detail-row"], ["class", "detail-value-bold", 4, "ngIf"], ["class", "editable-field", 3, "ngModel", "ngModelChange", 4, "ngIf"], ["class", "detail-value-amount", 4, "ngIf"], ["type", "number", "class", "editable-field", "placeholder", "Jumlah zakat", 3, "ngModel", "ngModelChange", 4, "ngIf"], ["class", "detail-value-input", 4, "ngIf"], ["type", "text", "class", "editable-field", "placeholder", "Tanggal", 3, "ngModel", "ngModelChange", 4, "ngIf"], ["type", "text", "class", "editable-field", "placeholder", "Nama penerima", 3, "ngModel", "ngModelChange", 4, "ngIf"], ["class", "editable-field textarea-field", "placeholder", "Deskripsi zakat", "rows", "2", 3, "ngModel", "ngModelChange", 4, "ngIf"], ["placeholder", "Tambahkan catatan atau keterangan zakat Anda...", "rows", "4", 1, "notes-input", 3, "ngModelChange", "ngModel", "disabled"], [1, "notes-hint"], [1, "modal-footer"], [1, "btn-delete", 3, "click"], ["name", "trash-outline"], [1, "btn-cancel", 3, "click"], ["class", "btn-save", 3, "click", 4, "ngIf"], [1, "detail-value-bold"], [1, "editable-field", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], [1, "detail-value-amount"], ["type", "number", "placeholder", "Jumlah zakat", 1, "editable-field", 3, "ngModelChange", "ngModel"], [1, "detail-value-input"], ["type", "text", "placeholder", "Tanggal", 1, "editable-field", 3, "ngModelChange", "ngModel"], [1, "status-badge", "completed"], ["type", "text", "placeholder", "Nama penerima", 1, "editable-field", 3, "ngModelChange", "ngModel"], ["placeholder", "Deskripsi zakat", "rows", "2", 1, "editable-field", "textarea-field", 3, "ngModelChange", "ngModel"], [1, "btn-save", 3, "click"], ["name", "checkmark-outline"], [1, "add-modal"], [1, "modal-subtitle"], [1, "form-group"], [1, "form-label"], ["value", ""], ["type", "number", "placeholder", "Masukkan jumlah zakat", 1, "editable-field", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Contoh: 2024-01-15", 1, "editable-field", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Nama penerima zakat", 1, "editable-field", 3, "ngModelChange", "ngModel"], ["placeholder", "Deskripsi atau keterangan zakat", "rows", "2", 1, "editable-field", "textarea-field", 3, "ngModelChange", "ngModel"], ["placeholder", "Tambahkan catatan untuk zakat ini...", "rows", "3", 1, "notes-input", 3, "ngModelChange", "ngModel"]],
    template: function LaporanPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, "Laporan");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "ion-content", 5)(7, "div", 6)(8, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](9, "img", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "div", 9)(11, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](12, "Catatan Zakat");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](14, "Riwayat pembayaran dan penyaluran zakat Anda");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](15, "div", 10)(16, "div", 11)(17, "div", 12)(18, "p", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](19, "Total Zakat Tersampaikan");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](20, "h3", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](21);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](22, "ion-icon", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](23, "div", 11)(24, "div", 12)(25, "p", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](26, "Jumlah Transaksi");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](27, "h3", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](28);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](29, "ion-icon", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](30, "div", 17)(31, "div", 18)(32, "button", 19);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function LaporanPage_Template_button_click_32_listener() {
          return ctx.openAddModal();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](33, "ion-icon", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](34, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](35, "Tambah");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](36, LaporanPage_button_36_Template, 2, 3, "button", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](37, "div", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](38, LaporanPage_div_38_Template, 28, 9, "div", 23)(39, LaporanPage_div_39_Template, 4, 0, "div", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](40, LaporanPage_div_40_Template, 1, 0, "div", 25)(41, LaporanPage_div_41_Template, 66, 22, "div", 26)(42, LaporanPage_div_42_Template, 1, 0, "div", 25)(43, LaporanPage_div_43_Template, 60, 9, "div", 27);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](15);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx.formatCurrency(ctx.totalZakat));
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx.laporanCount);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx.filters);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx.getFilteredLaporan());
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.getFilteredLaporan().length === 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.isModalOpen);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.isModalOpen && ctx.selectedItem);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.isAddModalOpen);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.isAddModalOpen);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_8__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonBackButton],
    styles: [".laporan-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #f0f7f4 0%, #e8f5e9 100%);\n  --padding: 0;\n}\n\nion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #070707 0%, #00ddff 50%, #111312 100%) !important;\n  --padding-top: 16px;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\n\n.content-container[_ngcontent-%COMP%] {\n  padding: 20px 15px calc(40px + env(safe-area-inset-bottom));\n  max-width: 900px;\n  margin: 0 auto;\n  box-sizing: border-box;\n}\n\n.header-image[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin: 0 auto 22px auto;\n  padding: 14px 12px;\n  border-radius: 26px;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.08));\n  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.14);\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n  max-width: 260px;\n  width: 100%;\n  left: 50%;\n  transform: translateX(-50%);\n  box-sizing: border-box;\n  position: relative;\n}\n.header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: min(100%, 240px);\n  height: auto;\n  max-height: 180px;\n  object-fit: contain;\n  object-position: center;\n  margin: 0 auto;\n  padding: 10px;\n  border-radius: 24px;\n  background: linear-gradient(180deg, #ffffff 0%, #f5fcff 100%);\n  border: 1px solid rgba(0, 221, 255, 0.22);\n  box-shadow: 0 14px 32px rgba(0, 221, 255, 0.18);\n  transition: all 0.3s ease;\n}\n.header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:hover {\n  transform: scale(1.015) translateY(-2px);\n  box-shadow: 0 18px 38px rgba(0, 221, 255, 0.24);\n}\n\n.header-section[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 32px;\n  padding: 24px 22px;\n  background: linear-gradient(135deg, rgba(10, 108, 141, 0.92), rgba(8, 151, 193, 0.88));\n  border-radius: 24px;\n  border: 1px solid rgba(160, 240, 255, 0.35);\n  animation: _ngcontent-%COMP%_fadeInDown 0.6s ease-out;\n  -webkit-backdrop-filter: blur(18px);\n          backdrop-filter: blur(18px);\n  box-shadow: 0 18px 36px rgba(0, 76, 109, 0.28);\n  position: relative;\n  overflow: hidden;\n}\n.header-section[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  inset: auto -30px -40px auto;\n  width: 160px;\n  height: 160px;\n  background: radial-gradient(circle, rgba(255, 255, 255, 0.22), transparent 68%);\n  border-radius: 50%;\n}\n.header-section[_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), transparent 55%);\n  pointer-events: none;\n}\n@keyframes _ngcontent-%COMP%_fadeInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 30px;\n  font-weight: 900;\n  color: #ffffff;\n  margin: 0 0 10px 0;\n  letter-spacing: 0.1px;\n  position: relative;\n  z-index: 1;\n  text-shadow: 0 3px 12px rgba(0, 0, 0, 0.28);\n  line-height: 1.25;\n}\n.header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: rgba(245, 252, 255, 0.96);\n  margin: 0;\n  font-weight: 600;\n  position: relative;\n  z-index: 1;\n  max-width: 420px;\n  margin-inline: auto;\n  line-height: 1.6;\n  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);\n}\n\n.summary-section[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  margin-bottom: 32px;\n}\n\n.summary-card[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #0f7938 0%, #1a9a4d 100%);\n  border-radius: 20px;\n  padding: 18px 16px;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  box-shadow: 0 10px 30px rgba(15, 121, 56, 0.25);\n  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n  position: relative;\n  overflow: hidden;\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}\n.summary-card[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50%;\n  right: -50%;\n  width: 200%;\n  height: 200%;\n  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 1px, transparent 1px);\n  background-size: 40px 40px;\n  animation: _ngcontent-%COMP%_movePattern 20s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_movePattern {\n  0% {\n    transform: translate(0, 0);\n  }\n  100% {\n    transform: translate(40px, 40px);\n  }\n}\n.summary-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 16px 40px rgba(15, 121, 56, 0.35);\n}\n\n.summary-info[_ngcontent-%COMP%] {\n  flex: 1;\n  position: relative;\n  z-index: 1;\n  min-width: 0;\n}\n\n.summary-label[_ngcontent-%COMP%] {\n  font-size: 10px;\n  opacity: 0.88;\n  margin: 0 0 8px 0;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.35px;\n  line-height: 1.25;\n}\n\n.summary-value[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 800;\n  margin: 0;\n  line-height: 1.1;\n  letter-spacing: -0.4px;\n  word-break: keep-all;\n  overflow-wrap: normal;\n}\n\n.summary-icon[_ngcontent-%COMP%] {\n  font-size: 38px;\n  opacity: 0.62;\n  min-width: 40px;\n  text-align: right;\n  position: relative;\n  z-index: 1;\n  margin-left: 10px;\n  flex-shrink: 0;\n}\n\n.filter-section[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n\n.filter-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  overflow-x: auto;\n  padding: 4px 2px 12px;\n  padding-bottom: 12px;\n  scroll-behavior: smooth;\n  -webkit-overflow-scrolling: touch;\n}\n.filter-buttons[_ngcontent-%COMP%]::-webkit-scrollbar {\n  height: 6px;\n}\n.filter-buttons[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: rgba(0, 0, 0, 0.05);\n  border-radius: 10px;\n}\n.filter-buttons[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: rgba(15, 121, 56, 0.3);\n  border-radius: 10px;\n}\n.filter-buttons[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: rgba(15, 121, 56, 0.5);\n}\n\n.add-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 11px 18px;\n  border: 2px solid #0f7938;\n  background: linear-gradient(135deg, #0f7938 0%, #1a9a4d 100%);\n  color: white;\n  border-radius: 24px;\n  font-size: 14px;\n  font-weight: 800;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  white-space: nowrap;\n  letter-spacing: 0.4px;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  box-shadow: 0 6px 18px rgba(15, 121, 56, 0.3);\n  text-transform: uppercase;\n}\n.add-btn[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.add-btn[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 10px 28px rgba(15, 121, 56, 0.4);\n  transform: translateY(-2px);\n  --background: linear-gradient(135deg, #1a9a4d 0%, #0f7938 100%);\n}\n.add-btn[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n\n.filter-btn[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 10px 18px;\n  border: 2px solid #0f7938;\n  background: white;\n  color: #0f7938;\n  border-radius: 24px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  white-space: nowrap;\n  letter-spacing: 0.3px;\n  text-transform: uppercase;\n  box-shadow: 0 2px 8px rgba(15, 121, 56, 0.1);\n}\n.filter-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(15, 121, 56, 0.08);\n  border-color: #1a9a4d;\n}\n.filter-btn.active[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #0f7938 0%, #1a9a4d 100%);\n  color: white;\n  border-color: #0f7938;\n  box-shadow: 0 6px 16px rgba(15, 121, 56, 0.35);\n}\n\n.laporan-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  margin-bottom: 30px;\n}\n\n.laporan-card[_ngcontent-%COMP%] {\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.97), rgba(247, 252, 253, 0.95));\n  border-radius: 20px;\n  padding: 18px;\n  box-shadow: 0 12px 24px rgba(2, 73, 95, 0.14);\n  border: 1px solid rgba(181, 234, 242, 0.7);\n  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n  cursor: pointer;\n  position: relative;\n  overflow: hidden;\n}\n.laporan-card[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: -100%;\n  width: 100%;\n  height: 100%;\n  background: linear-gradient(90deg, transparent, rgba(15, 121, 56, 0.08), transparent);\n  transition: left 0.6s ease;\n}\n.laporan-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 16px 30px rgba(2, 102, 135, 0.2);\n  border-color: rgba(0, 187, 212, 0.35);\n  transform: translateY(-4px);\n  background: rgba(255, 255, 255, 0.99);\n}\n.laporan-card[_ngcontent-%COMP%]:hover::before {\n  left: 100%;\n}\n.laporan-card[_ngcontent-%COMP%]:hover   .card-icon[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #0f7938, #1a9a4d);\n  color: white;\n  transform: scale(1.08);\n}\n.laporan-card[_ngcontent-%COMP%]:hover   .card-action[_ngcontent-%COMP%] {\n  color: #0f7938;\n  transform: translateX(6px);\n}\n.laporan-card[_ngcontent-%COMP%]:active {\n  transform: translateY(-2px);\n}\n\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  margin-bottom: 14px;\n}\n\n.card-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background: linear-gradient(90deg, transparent, #e8e8e8, transparent);\n  margin: 12px 0;\n}\n\n.card-icon[_ngcontent-%COMP%] {\n  min-width: 56px;\n  width: 56px;\n  height: 56px;\n  background: linear-gradient(135deg, rgba(31, 143, 53, 0.16), rgba(47, 182, 76, 0.1));\n  border-radius: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #0f7938;\n  flex-shrink: 0;\n  transition: all 0.3s ease;\n  box-shadow: 0 8px 16px rgba(31, 143, 53, 0.14);\n}\n.card-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 28px;\n}\n\n.card-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n\n.card-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  justify-content: space-between;\n  flex-wrap: wrap;\n}\n\n.card-type[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 800;\n  color: #0f7938;\n  margin: 0 0 6px 0;\n  letter-spacing: -0.2px;\n  line-height: 1.35;\n  flex: 1;\n}\n\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 6px 12px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 800;\n  white-space: nowrap;\n  letter-spacing: 0.3px;\n  text-transform: capitalize;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n.status-badge.status-pending[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #ffa500, #ffb84d);\n  color: #fff;\n  border: 1px solid rgba(255, 165, 0, 0.3);\n}\n.status-badge.status-diproses[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #3b82f6, #60a5fa);\n  color: #fff;\n  border: 1px solid rgba(59, 130, 246, 0.3);\n}\n.status-badge.status-selesai[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #0f7938, #1a9a4d);\n  color: #fff;\n  border: 1px solid rgba(15, 121, 56, 0.3);\n}\n\n.card-date[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #999;\n  margin: 0;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.card-date[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #ccc;\n}\n\n.card-action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  color: #bbb;\n  transition: all 0.3s ease;\n}\n.card-action[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n\n.card-details[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n  padding: 12px 0;\n}\n\n.detail-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n\n.detail-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #999;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n\n.detail-value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #333;\n  font-weight: 700;\n  overflow-wrap: anywhere;\n}\n\n.card-footer[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  padding-top: 12px;\n  border-top: 1px solid #f0f0f0;\n}\n\n.notes-preview[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 13px;\n  color: #0f7938;\n  font-weight: 700;\n}\n.notes-preview[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 80px 20px;\n  color: #999;\n}\n.empty-state[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  color: #ddd;\n  margin-bottom: 16px;\n}\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 15px;\n  margin: 0;\n  font-weight: 500;\n}\n\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  z-index: 999;\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n}\n\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.detail-modal[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  background: white;\n  border-radius: 20px 20px 0 0;\n  max-height: 90vh;\n  overflow-y: auto;\n  z-index: 1000;\n  animation: _ngcontent-%COMP%_slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);\n}\n@media (min-width: 768px) {\n  .detail-modal[_ngcontent-%COMP%] {\n    position: fixed;\n    top: 50%;\n    left: 50%;\n    right: auto;\n    bottom: auto;\n    transform: translate(-50%, -50%);\n    border-radius: 16px;\n    max-height: 80vh;\n    width: 90%;\n    max-width: 500px;\n  }\n}\n\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(100%);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n.modal-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 28px 24px;\n  border-bottom: 1px solid rgba(15, 121, 56, 0.1);\n  position: relative;\n  background: linear-gradient(135deg, rgba(15, 121, 56, 0.05) 0%, rgba(26, 154, 77, 0.02) 100%);\n}\n\n.modal-header-icon[_ngcontent-%COMP%] {\n  min-width: 56px;\n  width: 56px;\n  height: 56px;\n  background: linear-gradient(135deg, #0f7938, #1a9a4d);\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  box-shadow: 0 6px 18px rgba(15, 121, 56, 0.2);\n}\n.modal-header-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 30px;\n}\n\n.modal-header-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.modal-header-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 6px 0;\n  font-size: 20px;\n  font-weight: 800;\n  color: #0f7938;\n  letter-spacing: -0.4px;\n}\n\n.modal-date[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: #888;\n  font-weight: 600;\n}\n\n.modal-close[_ngcontent-%COMP%] {\n  background: rgba(15, 121, 56, 0.1);\n  border: none;\n  cursor: pointer;\n  font-size: 24px;\n  color: #0f7938;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  transition: all 0.3s ease;\n}\n.modal-close[_ngcontent-%COMP%]:hover {\n  color: #1a9a4d;\n  background: rgba(15, 121, 56, 0.15);\n  transform: rotate(-90deg);\n}\n.modal-close[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  pointer-events: none;\n}\n\n.modal-body[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 28px 24px;\n  background: linear-gradient(135deg, transparent 0%, rgba(15, 121, 56, 0.02) 100%);\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: rgba(15, 121, 56, 0.2);\n  border-radius: 3px;\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: rgba(15, 121, 56, 0.4);\n}\n\n.modal-section[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n.modal-section[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n\n.section-title[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 900;\n  color: #0f7938;\n  margin: 0 0 18px 0;\n  text-transform: uppercase;\n  letter-spacing: 0.7px;\n  display: flex;\n  align-items: center;\n}\n.section-title[_ngcontent-%COMP%]::before {\n  content: \"\";\n  display: inline-block;\n  width: 4px;\n  height: 20px;\n  background: linear-gradient(180deg, #0f7938 0%, #1a9a4d 100%);\n  border-radius: 2px;\n  margin-right: 10px;\n}\n\n.detail-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 0;\n  border-bottom: 1px solid #f0f0f0;\n  gap: 12px;\n}\n.detail-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n\n.detail-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #888;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n}\n\n.detail-value-input[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #333;\n  font-weight: 600;\n}\n\n.detail-value-bold[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #0f7938;\n  font-weight: 800;\n}\n\n.detail-value-amount[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: #0f7938;\n  font-weight: 800;\n}\n\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 7px 14px;\n  border-radius: 22px;\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.3px;\n}\n.status-badge.completed[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(15, 121, 56, 0.15), rgba(26, 154, 77, 0.1));\n  color: #0f7938;\n}\n\n.notes-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px 16px;\n  border: 2px solid #e0ede8;\n  border-radius: 12px;\n  font-family: inherit;\n  font-size: 14px;\n  color: #333;\n  background: linear-gradient(135deg, #fafcfb 0%, #f8faf9 100%);\n  resize: vertical;\n  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);\n  font-weight: 500;\n}\n.notes-input[_ngcontent-%COMP%]:focus {\n  border-color: #0f7938;\n  background: linear-gradient(135deg, #ffffff 0%, #fafcfb 100%);\n  box-shadow: 0 0 0 3px rgba(15, 121, 56, 0.12);\n  outline: none;\n}\n.notes-input[_ngcontent-%COMP%]:disabled {\n  background: linear-gradient(135deg, #f5f5f5 0%, #ececec 100%);\n  color: #999;\n  cursor: not-allowed;\n  border-color: #e0e0e0;\n}\n.notes-input[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #d0d5d0;\n}\n.notes-input[_ngcontent-%COMP%]::placeholder {\n  color: #aaa;\n  opacity: 0.8;\n}\n\n.notes-hint[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  font-size: 12px;\n  color: #999;\n  font-weight: 600;\n}\n\n.add-modal[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  display: flex;\n  align-items: flex-end;\n  z-index: 1001;\n  animation: _ngcontent-%COMP%_slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.add-modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {\n  width: 100%;\n  max-height: 90vh;\n  background: linear-gradient(135deg, #ffffff 0%, #f8faf8 100%);\n  border-radius: 24px 24px 0 0;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 -16px 48px rgba(0, 0, 0, 0.18);\n  border: 1px solid rgba(15, 121, 56, 0.08);\n}\n@media (min-width: 769px) {\n  .add-modal[_ngcontent-%COMP%]   .modal-content[_ngcontent-%COMP%] {\n    width: 90%;\n    max-width: 600px;\n    margin: auto;\n    border-radius: 18px;\n    position: relative;\n    top: 50%;\n    transform: translateY(-50%);\n    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);\n  }\n}\n\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 800;\n  color: #0f7938;\n  display: block;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n\n.editable-field[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px 16px;\n  border: 2px solid #e0ede8;\n  border-radius: 12px;\n  font-family: inherit;\n  font-size: 15px;\n  color: #333;\n  background: linear-gradient(135deg, #fafcfb 0%, #f8faf9 100%);\n  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);\n  font-weight: 500;\n}\n.editable-field[_ngcontent-%COMP%]::placeholder {\n  color: #aaa;\n  opacity: 0.8;\n}\n.editable-field[_ngcontent-%COMP%]:focus {\n  border-color: #0f7938;\n  background: linear-gradient(135deg, #ffffff 0%, #fafcfb 100%);\n  box-shadow: 0 0 0 3px rgba(15, 121, 56, 0.12);\n  outline: none;\n}\n.editable-field[_ngcontent-%COMP%]:hover {\n  border-color: #d0d5d0;\n}\n\n.textarea-field[_ngcontent-%COMP%] {\n  resize: vertical;\n  min-height: 75px;\n  font-family: inherit;\n}\n\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  padding: 20px 24px;\n  border-top: 1px solid rgba(15, 121, 56, 0.1);\n  background: linear-gradient(135deg, #fafcfb 0%, #f0f7f4 100%);\n}\n\n.btn-delete[_ngcontent-%COMP%], \n.btn-cancel[_ngcontent-%COMP%], \n.btn-save[_ngcontent-%COMP%], \n.btn-edit-toggle[_ngcontent-%COMP%] {\n  padding: 13px 18px;\n  border: none;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  letter-spacing: 0.3px;\n}\n\n.btn-delete[_ngcontent-%COMP%] {\n  background: rgba(244, 67, 54, 0.12);\n  color: #f44336;\n  flex: 0.8;\n  border: 2px solid rgba(244, 67, 54, 0.2);\n  text-transform: uppercase;\n}\n.btn-delete[_ngcontent-%COMP%]:hover {\n  background: rgba(244, 67, 54, 0.2);\n  border-color: #f44336;\n  transform: translateY(-1px);\n}\n.btn-delete[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n\n.btn-cancel[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #ffffff 0%, #f8faf8 100%);\n  color: #0f7938;\n  flex: 1;\n  border: 2px solid #d0d0d0;\n  font-weight: 800;\n  text-transform: uppercase;\n}\n.btn-cancel[_ngcontent-%COMP%]:hover {\n  background: linear-gradient(135deg, #f5f5f5 0%, #ececec 100%);\n  border-color: #0f7938;\n  transform: translateY(-1px);\n}\n\n.btn-save[_ngcontent-%COMP%], \n.btn-edit-toggle[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #0f7938 0%, #1a9a4d 100%);\n  color: white;\n  flex: 1.2;\n  box-shadow: 0 6px 16px rgba(15, 121, 56, 0.3);\n  border: none;\n  text-transform: uppercase;\n}\n.btn-save[_ngcontent-%COMP%]:hover, \n.btn-edit-toggle[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 10px 24px rgba(15, 121, 56, 0.4);\n  transform: translateY(-2px);\n}\n.btn-save[_ngcontent-%COMP%]:active, \n.btn-edit-toggle[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.btn-save[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%], \n.btn-edit-toggle[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.btn-save.active[_ngcontent-%COMP%], \n.btn-edit-toggle.active[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1a9a4d 0%, #0f7938 100%);\n  box-shadow: 0 8px 20px rgba(15, 121, 56, 0.35);\n}\n\n.edit-toggle[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n  padding-bottom: 20px;\n  border-bottom: 2px solid #f0f0f0;\n}\n\n@media (max-width: 480px) {\n  .content-container[_ngcontent-%COMP%] {\n    padding: 15px 12px calc(30px + env(safe-area-inset-bottom));\n  }\n  .header-image[_ngcontent-%COMP%] {\n    margin: 0 0 16px 0;\n    padding: 16px 12px;\n  }\n  .header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: min(100%, 220px);\n    padding: 8px;\n  }\n  .header-section[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n  .header-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .header-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 14px;\n  }\n  .summary-section[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n    gap: 12px;\n    margin-bottom: 20px;\n  }\n  .summary-card[_ngcontent-%COMP%] {\n    padding: 14px 12px;\n    border-radius: 18px;\n  }\n  .summary-label[_ngcontent-%COMP%] {\n    font-size: 9px;\n  }\n  .summary-value[_ngcontent-%COMP%] {\n    font-size: 14px;\n    letter-spacing: -0.3px;\n  }\n  .summary-icon[_ngcontent-%COMP%] {\n    font-size: 30px;\n    min-width: 30px;\n    margin-left: 8px;\n  }\n  .laporan-card[_ngcontent-%COMP%] {\n    padding: 14px;\n    border-radius: 18px;\n  }\n  .card-header[_ngcontent-%COMP%] {\n    gap: 10px;\n  }\n  .card-icon[_ngcontent-%COMP%] {\n    width: 44px;\n    height: 44px;\n  }\n  .card-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n  .card-details[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .card-date[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .detail-modal[_ngcontent-%COMP%] {\n    max-height: calc(100vh - 12px);\n  }\n  .modal-header[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n    gap: 12px;\n    align-items: flex-start;\n  }\n  .modal-header-icon[_ngcontent-%COMP%] {\n    min-width: 48px;\n    width: 48px;\n    height: 48px;\n  }\n  .modal-header-icon[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 24px;\n  }\n  .modal-body[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n  .detail-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .detail-value-input[_ngcontent-%COMP%], \n   .editable-field[_ngcontent-%COMP%], \n   .notes-input[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .modal-footer[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    padding: 16px;\n  }\n  .btn-delete[_ngcontent-%COMP%] {\n    flex: 0 0 45px;\n    padding: 10px;\n  }\n  .btn-delete[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .btn-cancel[_ngcontent-%COMP%], \n   .btn-save[_ngcontent-%COMP%] {\n    flex: 1;\n  }\n}\n@media (max-width: 768px) {\n  .detail-modal[_ngcontent-%COMP%] {\n    max-height: 95vh;\n  }\n}\n@media (min-width: 769px) {\n  .content-container[_ngcontent-%COMP%] {\n    max-width: 900px;\n  }\n  .filter-buttons[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n  .laporan-list[_ngcontent-%COMP%] {\n    gap: 16px;\n  }\n  .laporan-card[_ngcontent-%COMP%] {\n    padding: 18px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvbGFwb3Jhbi9sYXBvcmFuLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLCtEQUFBO0VBQ0EsWUFBQTtBQUNGOztBQUVBO0VBQ0UsdUZBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtBQUNGOztBQUNBO0VBQ0UsMkRBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSxzQkFBQTtBQUVGOztBQUVBO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsbUJBQUE7RUFDQSx3QkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSx5RkFBQTtFQUNBLDJDQUFBO0VBQ0EsbUNBQUE7VUFBQSwyQkFBQTtFQUNBLGdCQUFBO0VBQ0EsV0FBQTtFQUNBLFNBQUE7RUFDQSwyQkFBQTtFQUNBLHNCQUFBO0VBQ0Esa0JBQUE7QUFDRjtBQUNFO0VBQ0UsdUJBQUE7RUFDQSxZQUFBO0VBQ0EsaUJBQUE7RUFDQSxtQkFBQTtFQUNBLHVCQUFBO0VBQ0EsY0FBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLDZEQUFBO0VBQ0EseUNBQUE7RUFDQSwrQ0FBQTtFQUNBLHlCQUFBO0FBQ0o7QUFDSTtFQUNFLHdDQUFBO0VBQ0EsK0NBQUE7QUFDTjs7QUFLQTtFQUNFLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLHNGQUFBO0VBQ0EsbUJBQUE7RUFDQSwyQ0FBQTtFQUNBLG1DQUFBO0VBQ0EsbUNBQUE7VUFBQSwyQkFBQTtFQUNBLDhDQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtBQUZGO0FBSUU7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSw0QkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EsK0VBQUE7RUFDQSxrQkFBQTtBQUZKO0FBS0U7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxRQUFBO0VBQ0EsK0VBQUE7RUFDQSxvQkFBQTtBQUhKO0FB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QW1HQTtFQUNFO0lBQ0UsZ0JBQUE7RUFqR0Y7RUFvR0E7SUFDRSx1QkFBQTtFQWxHRjtFQXFHQTtJQUNFLFNBQUE7RUFuR0Y7RUFzR0E7SUFDRSxhQUFBO0VBcEdGO0FBQ0YiLCJzb3VyY2VzQ29udGVudCI6WyIubGFwb3Jhbi1jb250ZW50IHtcclxuICAtLWJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmMGY3ZjQgMCUsICNlOGY1ZTkgMTAwJSk7XHJcbiAgLS1wYWRkaW5nOiAwO1xyXG59XHJcblxyXG5pb24tY29udGVudCB7XHJcbiAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMDcwNzA3IDAlLCAjMDBkZGZmIDUwJSwgIzExMTMxMiAxMDAlKSAhaW1wb3J0YW50O1xyXG4gIC0tcGFkZGluZy10b3A6IDE2cHg7XHJcbiAgLS1wYWRkaW5nLWJvdHRvbTogMDtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxufVxyXG4uY29udGVudC1jb250YWluZXIge1xyXG4gIHBhZGRpbmc6IDIwcHggMTVweCBjYWxjKDQwcHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpO1xyXG4gIG1heC13aWR0aDogOTAwcHg7XHJcbiAgbWFyZ2luOiAwIGF1dG87XHJcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcclxufVxyXG5cclxuLy8gSGVhZGVyIEltYWdlXHJcbi5oZWFkZXItaW1hZ2Uge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBtYXJnaW46IDAgYXV0byAyMnB4IGF1dG87XHJcbiAgcGFkZGluZzogMTRweCAxMnB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDI2cHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjE4KSwgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KSk7XHJcbiAgYm94LXNoYWRvdzogMCAxOHB4IDQwcHggcmdiYSgwLCAwLCAwLCAwLjE0KTtcclxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTBweCk7XHJcbiAgbWF4LXdpZHRoOiAyNjBweDtcclxuICB3aWR0aDogMTAwJTtcclxuICBsZWZ0OiA1MCU7XHJcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKC01MCUpO1xyXG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIFxyXG4gIGltZyB7XHJcbiAgICB3aWR0aDogbWluKDEwMCUsIDI0MHB4KTtcclxuICAgIGhlaWdodDogYXV0bztcclxuICAgIG1heC1oZWlnaHQ6IDE4MHB4O1xyXG4gICAgb2JqZWN0LWZpdDogY29udGFpbjtcclxuICAgIG9iamVjdC1wb3NpdGlvbjogY2VudGVyO1xyXG4gICAgbWFyZ2luOiAwIGF1dG87XHJcbiAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogMjRweDtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsICNmZmZmZmYgMCUsICNmNWZjZmYgMTAwJSk7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDAsIDIyMSwgMjU1LCAwLjIyKTtcclxuICAgIGJveC1zaGFkb3c6IDAgMTRweCAzMnB4IHJnYmEoMCwgMjIxLCAyNTUsIDAuMTgpO1xyXG4gICAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxuXHJcbiAgICAmOmhvdmVyIHtcclxuICAgICAgdHJhbnNmb3JtOiBzY2FsZSgxLjAxNSkgdHJhbnNsYXRlWSgtMnB4KTtcclxuICAgICAgYm94LXNoYWRvdzogMCAxOHB4IDM4cHggcmdiYSgwLCAyMjEsIDI1NSwgMC4yNCk7XHJcbiAgICB9XHJcbiAgfVxyXG59XHJcblxyXG4vLyBIZWFkZXIgU2VjdGlvblxyXG4uaGVhZGVyLXNlY3Rpb24ge1xyXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICBtYXJnaW4tYm90dG9tOiAzMnB4O1xyXG4gIHBhZGRpbmc6IDI0cHggMjJweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDEwLCAxMDgsIDE0MSwgMC45MiksIHJnYmEoOCwgMTUxLCAxOTMsIDAuODgpKTtcclxuICBib3JkZXItcmFkaXVzOiAyNHB4O1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMTYwLCAyNDAsIDI1NSwgMC4zNSk7XHJcbiAgYW5pbWF0aW9uOiBmYWRlSW5Eb3duIDAuNnMgZWFzZS1vdXQ7XHJcbiAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDE4cHgpO1xyXG4gIGJveC1zaGFkb3c6IDAgMThweCAzNnB4IHJnYmEoMCwgNzYsIDEwOSwgMC4yOCk7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcblxyXG4gICY6OmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiAnJztcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIGluc2V0OiBhdXRvIC0zMHB4IC00MHB4IGF1dG87XHJcbiAgICB3aWR0aDogMTYwcHg7XHJcbiAgICBoZWlnaHQ6IDE2MHB4O1xyXG4gICAgYmFja2dyb3VuZDogcmFkaWFsLWdyYWRpZW50KGNpcmNsZSwgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjIyKSwgdHJhbnNwYXJlbnQgNjglKTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICB9XHJcblxyXG4gICY6OmFmdGVyIHtcclxuICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgaW5zZXQ6IDA7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDgpLCB0cmFuc3BhcmVudCA1NSUpO1xyXG4gICAgcG9pbnRlci1ldmVudHM6IG5vbmU7XHJcbiAgfVxyXG5cclxuICBAa2V5ZnJhbWVzIGZhZGVJbkRvd24ge1xyXG4gICAgZnJvbSB7XHJcbiAgICAgIG9wYWNpdHk6IDA7XHJcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMjBweCk7XHJcbiAgICB9XHJcbiAgICB0byB7XHJcbiAgICAgIG9wYWNpdHk6IDE7XHJcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGgyIHtcclxuICAgIGZvbnQtc2l6ZTogMzBweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA5MDA7XHJcbiAgICBjb2xvcjogI2ZmZmZmZjtcclxuICAgIG1hcmdpbjogMCAwIDEwcHggMDtcclxuICAgIGxldHRlci1zcGFjaW5nOiAwLjFweDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIHotaW5kZXg6IDE7XHJcbiAgICB0ZXh0LXNoYWRvdzogMCAzcHggMTJweCByZ2JhKDAsIDAsIDAsIDAuMjgpO1xyXG4gICAgbGluZS1oZWlnaHQ6IDEuMjU7XHJcbiAgfVxyXG5cclxuICBwIHtcclxuICAgIGZvbnQtc2l6ZTogMTVweDtcclxuICAgIGNvbG9yOiByZ2JhKDI0NSwgMjUyLCAyNTUsIDAuOTYpO1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgIHotaW5kZXg6IDE7XHJcbiAgICBtYXgtd2lkdGg6IDQyMHB4O1xyXG4gICAgbWFyZ2luLWlubGluZTogYXV0bztcclxuICAgIGxpbmUtaGVpZ2h0OiAxLjY7XHJcbiAgICB0ZXh0LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwgMCwgMCwgMC4yMik7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBTdW1tYXJ5IFNlY3Rpb25cclxuLnN1bW1hcnktc2VjdGlvbiB7XHJcbiAgZGlzcGxheTogZ3JpZDtcclxuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciAxZnI7XHJcbiAgZ2FwOiAxNnB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDMycHg7XHJcbn1cclxuXHJcbi5zdW1tYXJ5LWNhcmQge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwZjc5MzggMCUsICMxYTlhNGQgMTAwJSk7XHJcbiAgYm9yZGVyLXJhZGl1czogMjBweDtcclxuICBwYWRkaW5nOiAxOHB4IDE2cHg7XHJcbiAgY29sb3I6IHdoaXRlO1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgYm94LXNoYWRvdzogMCAxMHB4IDMwcHggcmdiYSgxNSwgMTIxLCA1NiwgMC4yNSk7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuNHMgY3ViaWMtYmV6aWVyKDAuMzQsIDEuNTYsIDAuNjQsIDEpO1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xKTtcclxuXHJcbiAgJjo6YmVmb3JlIHtcclxuICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgdG9wOiAtNTAlO1xyXG4gICAgcmlnaHQ6IC01MCU7XHJcbiAgICB3aWR0aDogMjAwJTtcclxuICAgIGhlaWdodDogMjAwJTtcclxuICAgIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudChjaXJjbGUsIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xKSAxcHgsIHRyYW5zcGFyZW50IDFweCk7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IDQwcHggNDBweDtcclxuICAgIGFuaW1hdGlvbjogbW92ZVBhdHRlcm4gMjBzIGxpbmVhciBpbmZpbml0ZTtcclxuICB9XHJcblxyXG4gIEBrZXlmcmFtZXMgbW92ZVBhdHRlcm4ge1xyXG4gICAgMCUge1xyXG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAwKTtcclxuICAgIH1cclxuICAgIDEwMCUge1xyXG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSg0MHB4LCA0MHB4KTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC02cHgpO1xyXG4gICAgYm94LXNoYWRvdzogMCAxNnB4IDQwcHggcmdiYSgxNSwgMTIxLCA1NiwgMC4zNSk7XHJcbiAgfVxyXG59XHJcblxyXG4uc3VtbWFyeS1pbmZvIHtcclxuICBmbGV4OiAxO1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICB6LWluZGV4OiAxO1xyXG4gIG1pbi13aWR0aDogMDtcclxufVxyXG5cclxuLnN1bW1hcnktbGFiZWwge1xyXG4gIGZvbnQtc2l6ZTogMTBweDtcclxuICBvcGFjaXR5OiAwLjg4O1xyXG4gIG1hcmdpbjogMCAwIDhweCAwO1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcclxuICBsZXR0ZXItc3BhY2luZzogMC4zNXB4O1xyXG4gIGxpbmUtaGVpZ2h0OiAxLjI1O1xyXG59XHJcblxyXG4uc3VtbWFyeS12YWx1ZSB7XHJcbiAgZm9udC1zaXplOiAyMHB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgbWFyZ2luOiAwO1xyXG4gIGxpbmUtaGVpZ2h0OiAxLjE7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IC0wLjRweDtcclxuICB3b3JkLWJyZWFrOiBrZWVwLWFsbDtcclxuICBvdmVyZmxvdy13cmFwOiBub3JtYWw7XHJcbn1cclxuXHJcbi5zdW1tYXJ5LWljb24ge1xyXG4gIGZvbnQtc2l6ZTogMzhweDtcclxuICBvcGFjaXR5OiAwLjYyO1xyXG4gIG1pbi13aWR0aDogNDBweDtcclxuICB0ZXh0LWFsaWduOiByaWdodDtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgei1pbmRleDogMTtcclxuICBtYXJnaW4tbGVmdDogMTBweDtcclxuICBmbGV4LXNocmluazogMDtcclxufVxyXG5cclxuLy8gRmlsdGVyIFNlY3Rpb25cclxuLmZpbHRlci1zZWN0aW9uIHtcclxuICBtYXJnaW4tYm90dG9tOiAyOHB4O1xyXG59XHJcblxyXG4uZmlsdGVyLWJ1dHRvbnMge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZ2FwOiAxMnB4O1xyXG4gIG92ZXJmbG93LXg6IGF1dG87XHJcbiAgcGFkZGluZzogNHB4IDJweCAxMnB4O1xyXG4gIHBhZGRpbmctYm90dG9tOiAxMnB4O1xyXG4gIHNjcm9sbC1iZWhhdmlvcjogc21vb3RoO1xyXG4gIC13ZWJraXQtb3ZlcmZsb3ctc2Nyb2xsaW5nOiB0b3VjaDtcclxuXHJcbiAgJjo6LXdlYmtpdC1zY3JvbGxiYXIge1xyXG4gICAgaGVpZ2h0OiA2cHg7XHJcbiAgfVxyXG5cclxuICAmOjotd2Via2l0LXNjcm9sbGJhci10cmFjayB7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDAsIDAsIDAsIDAuMDUpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICB9XHJcblxyXG4gICY6Oi13ZWJraXQtc2Nyb2xsYmFyLXRodW1iIHtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMTUsIDEyMSwgNTYsIDAuMyk7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG5cclxuICAgICY6aG92ZXIge1xyXG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDE1LCAxMjEsIDU2LCAwLjUpO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLmFkZC1idG4ge1xyXG4gIGZsZXgtc2hyaW5rOiAwO1xyXG4gIHBhZGRpbmc6IDExcHggMThweDtcclxuICBib3JkZXI6IDJweCBzb2xpZCAjMGY3OTM4O1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwZjc5MzggMCUsICMxYTlhNGQgMTAwJSk7XHJcbiAgY29sb3I6IHdoaXRlO1xyXG4gIGJvcmRlci1yYWRpdXM6IDI0cHg7XHJcbiAgZm9udC1zaXplOiAxNHB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGN1YmljLWJlemllcigwLjM0LCAxLjU2LCAwLjY0LCAxKTtcclxuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xyXG4gIGxldHRlci1zcGFjaW5nOiAwLjRweDtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZ2FwOiA4cHg7XHJcbiAgYm94LXNoYWRvdzogMCA2cHggMThweCByZ2JhKDE1LCAxMjEsIDU2LCAwLjMpO1xyXG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMThweDtcclxuICB9XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYm94LXNoYWRvdzogMCAxMHB4IDI4cHggcmdiYSgxNSwgMTIxLCA1NiwgMC40KTtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICAgIC0tYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzFhOWE0ZCAwJSwgIzBmNzkzOCAxMDAlKTtcclxuICB9XHJcblxyXG4gICY6YWN0aXZlIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTtcclxuICB9XHJcbn1cclxuXHJcbi5maWx0ZXItYnRuIHtcclxuICBmbGV4LXNocmluazogMDtcclxuICBwYWRkaW5nOiAxMHB4IDE4cHg7XHJcbiAgYm9yZGVyOiAycHggc29saWQgIzBmNzkzODtcclxuICBiYWNrZ3JvdW5kOiB3aGl0ZTtcclxuICBjb2xvcjogIzBmNzkzODtcclxuICBib3JkZXItcmFkaXVzOiAyNHB4O1xyXG4gIGZvbnQtc2l6ZTogMTNweDtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xyXG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xyXG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMTUsIDEyMSwgNTYsIDAuMSk7XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgxNSwgMTIxLCA1NiwgMC4wOCk7XHJcbiAgICBib3JkZXItY29sb3I6ICMxYTlhNGQ7XHJcbiAgfVxyXG5cclxuICAmLmFjdGl2ZSB7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMGY3OTM4IDAlLCAjMWE5YTRkIDEwMCUpO1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjMGY3OTM4O1xyXG4gICAgYm94LXNoYWRvdzogMCA2cHggMTZweCByZ2JhKDE1LCAxMjEsIDU2LCAwLjM1KTtcclxuICB9XHJcbn1cclxuXHJcbi8vIExhcG9yYW4gTGlzdFxyXG4ubGFwb3Jhbi1saXN0IHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgZ2FwOiAxNnB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDMwcHg7XHJcbn1cclxuXHJcbi5sYXBvcmFuLWNhcmQge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC45NyksIHJnYmEoMjQ3LCAyNTIsIDI1MywgMC45NSkpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XHJcbiAgcGFkZGluZzogMThweDtcclxuICBib3gtc2hhZG93OiAwIDEycHggMjRweCByZ2JhKDIsIDczLCA5NSwgMC4xNCk7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgxODEsIDIzNCwgMjQyLCAwLjcpO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjRzIGN1YmljLWJlemllcigwLjM0LCAxLjU2LCAwLjY0LCAxKTtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcblxyXG4gICY6OmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiAnJztcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRvcDogMDtcclxuICAgIGxlZnQ6IC0xMDAlO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDEwMCU7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHRyYW5zcGFyZW50LCByZ2JhKDE1LCAxMjEsIDU2LCAwLjA4KSwgdHJhbnNwYXJlbnQpO1xyXG4gICAgdHJhbnNpdGlvbjogbGVmdCAwLjZzIGVhc2U7XHJcbiAgfVxyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIGJveC1zaGFkb3c6IDAgMTZweCAzMHB4IHJnYmEoMiwgMTAyLCAxMzUsIDAuMik7XHJcbiAgICBib3JkZXItY29sb3I6IHJnYmEoMCwgMTg3LCAyMTIsIDAuMzUpO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC00cHgpO1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjk5KTtcclxuXHJcbiAgICAmOjpiZWZvcmUge1xyXG4gICAgICBsZWZ0OiAxMDAlO1xyXG4gICAgfVxyXG5cclxuICAgIC5jYXJkLWljb24ge1xyXG4gICAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMGY3OTM4LCAjMWE5YTRkKTtcclxuICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgICB0cmFuc2Zvcm06IHNjYWxlKDEuMDgpO1xyXG4gICAgfVxyXG5cclxuICAgIC5jYXJkLWFjdGlvbiB7XHJcbiAgICAgIGNvbG9yOiAjMGY3OTM4O1xyXG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoNnB4KTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gICY6YWN0aXZlIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTtcclxuICB9XHJcbn1cclxuXHJcbi5jYXJkLWhlYWRlciB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogMTRweDtcclxuICBtYXJnaW4tYm90dG9tOiAxNHB4O1xyXG59XHJcblxyXG4uY2FyZC1kaXZpZGVyIHtcclxuICBoZWlnaHQ6IDFweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHRyYW5zcGFyZW50LCAjZThlOGU4LCB0cmFuc3BhcmVudCk7XHJcbiAgbWFyZ2luOiAxMnB4IDA7XHJcbn1cclxuXHJcbi5jYXJkLWljb24ge1xyXG4gIG1pbi13aWR0aDogNTZweDtcclxuICB3aWR0aDogNTZweDtcclxuICBoZWlnaHQ6IDU2cHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgcmdiYSgzMSwgMTQzLCA1MywgMC4xNiksIHJnYmEoNDcsIDE4MiwgNzYsIDAuMSkpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDE2cHg7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gIGNvbG9yOiAjMGY3OTM4O1xyXG4gIGZsZXgtc2hyaW5rOiAwO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XHJcbiAgYm94LXNoYWRvdzogMCA4cHggMTZweCByZ2JhKDMxLCAxNDMsIDUzLCAwLjE0KTtcclxuXHJcbiAgaW9uLWljb24ge1xyXG4gICAgZm9udC1zaXplOiAyOHB4O1xyXG4gIH1cclxufVxyXG5cclxuLmNhcmQtaW5mbyB7XHJcbiAgZmxleDogMTtcclxuICBtaW4td2lkdGg6IDA7XHJcbn1cclxuXHJcbi5jYXJkLXRpdGxlLXJvdyB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogMTBweDtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgZmxleC13cmFwOiB3cmFwO1xyXG59XHJcblxyXG4uY2FyZC10eXBlIHtcclxuICBmb250LXNpemU6IDE2cHg7XHJcbiAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICBjb2xvcjogIzBmNzkzODtcclxuICBtYXJnaW46IDAgMCA2cHggMDtcclxuICBsZXR0ZXItc3BhY2luZzogLTAuMnB4O1xyXG4gIGxpbmUtaGVpZ2h0OiAxLjM1O1xyXG4gIGZsZXg6IDE7XHJcbn1cclxuXHJcbi5zdGF0dXMtYmFkZ2Uge1xyXG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgcGFkZGluZzogNnB4IDEycHg7XHJcbiAgYm9yZGVyLXJhZGl1czogMjBweDtcclxuICBmb250LXNpemU6IDExcHg7XHJcbiAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xyXG4gIGxldHRlci1zcGFjaW5nOiAwLjNweDtcclxuICB0ZXh0LXRyYW5zZm9ybTogY2FwaXRhbGl6ZTtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xyXG4gIGJveC1zaGFkb3c6IDAgNHB4IDEycHggcmdiYSgwLCAwLCAwLCAwLjEpO1xyXG5cclxuICAmLnN0YXR1cy1wZW5kaW5nIHtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmZmE1MDAsICNmZmI4NGQpO1xyXG4gICAgY29sb3I6ICNmZmY7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwgMTY1LCAwLCAwLjMpO1xyXG4gIH1cclxuXHJcbiAgJi5zdGF0dXMtZGlwcm9zZXMge1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzNiODJmNiwgIzYwYTVmYSk7XHJcbiAgICBjb2xvcjogI2ZmZjtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoNTksIDEzMCwgMjQ2LCAwLjMpO1xyXG4gIH1cclxuXHJcbiAgJi5zdGF0dXMtc2VsZXNhaSB7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMGY3OTM4LCAjMWE5YTRkKTtcclxuICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgxNSwgMTIxLCA1NiwgMC4zKTtcclxuICB9XHJcbn1cclxuXHJcbi5jYXJkLWRhdGUge1xyXG4gIGZvbnQtc2l6ZTogMTNweDtcclxuICBjb2xvcjogIzk5OTtcclxuICBtYXJnaW46IDA7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogNnB4O1xyXG5cclxuICBpb24taWNvbiB7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcbiAgICBjb2xvcjogI2NjYztcclxuICB9XHJcbn1cclxuXHJcbi5jYXJkLWFjdGlvbiB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGNvbG9yOiAjYmJiO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMjRweDtcclxuICB9XHJcbn1cclxuXHJcbi8vIENhcmQgRGV0YWlsc1xyXG4uY2FyZC1kZXRhaWxzIHtcclxuICBkaXNwbGF5OiBncmlkO1xyXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIDFmcjtcclxuICBnYXA6IDE0cHg7XHJcbiAgcGFkZGluZzogMTJweCAwO1xyXG59XHJcblxyXG4uZGV0YWlsLWl0ZW0ge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICBnYXA6IDVweDtcclxufVxyXG5cclxuLmRldGFpbC1sYWJlbCB7XHJcbiAgZm9udC1zaXplOiAxMXB4O1xyXG4gIGNvbG9yOiAjOTk5O1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcclxuICBsZXR0ZXItc3BhY2luZzogMC40cHg7XHJcbn1cclxuXHJcbi5kZXRhaWwtdmFsdWUge1xyXG4gIGZvbnQtc2l6ZTogMTVweDtcclxuICBjb2xvcjogIzMzMztcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIG92ZXJmbG93LXdyYXA6IGFueXdoZXJlO1xyXG59XHJcblxyXG4vLyBDYXJkIEZvb3RlclxyXG4uY2FyZC1mb290ZXIge1xyXG4gIG1hcmdpbi10b3A6IDEycHg7XHJcbiAgcGFkZGluZy10b3A6IDEycHg7XHJcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNmMGYwZjA7XHJcbn1cclxuXHJcbi5ub3Rlcy1wcmV2aWV3IHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZ2FwOiA3cHg7XHJcbiAgZm9udC1zaXplOiAxM3B4O1xyXG4gIGNvbG9yOiAjMGY3OTM4O1xyXG4gIGZvbnQtd2VpZ2h0OiA3MDA7XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMTZweDtcclxuICB9XHJcbn1cclxuXHJcbi8vIEVtcHR5IFN0YXRlXHJcbi5lbXB0eS1zdGF0ZSB7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIHBhZGRpbmc6IDgwcHggMjBweDtcclxuICBjb2xvcjogIzk5OTtcclxuXHJcbiAgaW9uLWljb24ge1xyXG4gICAgZm9udC1zaXplOiA2NHB4O1xyXG4gICAgY29sb3I6ICNkZGQ7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAxNnB4O1xyXG4gIH1cclxuXHJcbiAgcCB7XHJcbiAgICBmb250LXNpemU6IDE1cHg7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBmb250LXdlaWdodDogNTAwO1xyXG4gIH1cclxufVxyXG5cclxuLy8gTW9kYWwgU3R5bGVzXHJcbi5tb2RhbC1vdmVybGF5IHtcclxuICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgdG9wOiAwO1xyXG4gIGxlZnQ6IDA7XHJcbiAgcmlnaHQ6IDA7XHJcbiAgYm90dG9tOiAwO1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMCwgMCwgMCwgMC41KTtcclxuICB6LWluZGV4OiA5OTk7XHJcbiAgYW5pbWF0aW9uOiBmYWRlSW4gMC4zcyBlYXNlO1xyXG59XHJcblxyXG5Aa2V5ZnJhbWVzIGZhZGVJbiB7XHJcbiAgZnJvbSB7XHJcbiAgICBvcGFjaXR5OiAwO1xyXG4gIH1cclxuICB0byB7XHJcbiAgICBvcGFjaXR5OiAxO1xyXG4gIH1cclxufVxyXG5cclxuLmRldGFpbC1tb2RhbCB7XHJcbiAgcG9zaXRpb246IGZpeGVkO1xyXG4gIGJvdHRvbTogMDtcclxuICBsZWZ0OiAwO1xyXG4gIHJpZ2h0OiAwO1xyXG4gIGJhY2tncm91bmQ6IHdoaXRlO1xyXG4gIGJvcmRlci1yYWRpdXM6IDIwcHggMjBweCAwIDA7XHJcbiAgbWF4LWhlaWdodDogOTB2aDtcclxuICBvdmVyZmxvdy15OiBhdXRvO1xyXG4gIHotaW5kZXg6IDEwMDA7XHJcbiAgYW5pbWF0aW9uOiBzbGlkZVVwIDAuNHMgY3ViaWMtYmV6aWVyKDAuNCwgMCwgMC4yLCAxKTtcclxuXHJcbiAgQG1lZGlhIChtaW4td2lkdGg6IDc2OHB4KSB7XHJcbiAgICBwb3NpdGlvbjogZml4ZWQ7XHJcbiAgICB0b3A6IDUwJTtcclxuICAgIGxlZnQ6IDUwJTtcclxuICAgIHJpZ2h0OiBhdXRvO1xyXG4gICAgYm90dG9tOiBhdXRvO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxNnB4O1xyXG4gICAgbWF4LWhlaWdodDogODB2aDtcclxuICAgIHdpZHRoOiA5MCU7XHJcbiAgICBtYXgtd2lkdGg6IDUwMHB4O1xyXG4gIH1cclxufVxyXG5cclxuQGtleWZyYW1lcyBzbGlkZVVwIHtcclxuICBmcm9tIHtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgxMDAlKTtcclxuICB9XHJcbiAgdG8ge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gIH1cclxufVxyXG5cclxuLm1vZGFsLWNvbnRlbnQge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICBoZWlnaHQ6IDEwMCU7XHJcbn1cclxuXHJcbi5tb2RhbC1oZWFkZXIge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBnYXA6IDE2cHg7XHJcbiAgcGFkZGluZzogMjhweCAyNHB4O1xyXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCByZ2JhKDE1LCAxMjEsIDU2LCAwLjEpO1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDE1LCAxMjEsIDU2LCAwLjA1KSAwJSwgcmdiYSgyNiwgMTU0LCA3NywgMC4wMikgMTAwJSk7XHJcbn1cclxuXHJcbi5tb2RhbC1oZWFkZXItaWNvbiB7XHJcbiAgbWluLXdpZHRoOiA1NnB4O1xyXG4gIHdpZHRoOiA1NnB4O1xyXG4gIGhlaWdodDogNTZweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMGY3OTM4LCAjMWE5YTRkKTtcclxuICBib3JkZXItcmFkaXVzOiAxNHB4O1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICBjb2xvcjogd2hpdGU7XHJcbiAgYm94LXNoYWRvdzogMCA2cHggMThweCByZ2JhKDE1LCAxMjEsIDU2LCAwLjIpO1xyXG5cclxuICBpb24taWNvbiB7XHJcbiAgICBmb250LXNpemU6IDMwcHg7XHJcbiAgfVxyXG59XHJcblxyXG4ubW9kYWwtaGVhZGVyLWluZm8ge1xyXG4gIGZsZXg6IDE7XHJcbiAgbWluLXdpZHRoOiAwO1xyXG5cclxuICBoMyB7XHJcbiAgICBtYXJnaW46IDAgMCA2cHggMDtcclxuICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgICBjb2xvcjogIzBmNzkzODtcclxuICAgIGxldHRlci1zcGFjaW5nOiAtMC40cHg7XHJcbiAgfVxyXG59XHJcblxyXG4ubW9kYWwtZGF0ZSB7XHJcbiAgbWFyZ2luOiAwO1xyXG4gIGZvbnQtc2l6ZTogMTNweDtcclxuICBjb2xvcjogIzg4ODtcclxuICBmb250LXdlaWdodDogNjAwO1xyXG59XHJcblxyXG4ubW9kYWwtY2xvc2Uge1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMTUsIDEyMSwgNTYsIDAuMSk7XHJcbiAgYm9yZGVyOiBub25lO1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICBmb250LXNpemU6IDI0cHg7XHJcbiAgY29sb3I6ICMwZjc5Mzg7XHJcbiAgcGFkZGluZzogMDtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgd2lkdGg6IDQ0cHg7XHJcbiAgaGVpZ2h0OiA0NHB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxuXHJcbiAgJjpob3ZlciB7XHJcbiAgICBjb2xvcjogIzFhOWE0ZDtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMTUsIDEyMSwgNTYsIDAuMTUpO1xyXG4gICAgdHJhbnNmb3JtOiByb3RhdGUoLTkwZGVnKTtcclxuICB9XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xyXG4gIH1cclxufVxyXG5cclxuLm1vZGFsLWJvZHkge1xyXG4gIGZsZXg6IDE7XHJcbiAgb3ZlcmZsb3cteTogYXV0bztcclxuICBwYWRkaW5nOiAyOHB4IDI0cHg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgdHJhbnNwYXJlbnQgMCUsIHJnYmEoMTUsIDEyMSwgNTYsIDAuMDIpIDEwMCUpO1xyXG5cclxuICAmOjotd2Via2l0LXNjcm9sbGJhciB7XHJcbiAgICB3aWR0aDogNnB4O1xyXG4gIH1cclxuXHJcbiAgJjo6LXdlYmtpdC1zY3JvbGxiYXItdHJhY2sge1xyXG4gICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XHJcbiAgfVxyXG5cclxuICAmOjotd2Via2l0LXNjcm9sbGJhci10aHVtYiB7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDE1LCAxMjEsIDU2LCAwLjIpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogM3B4O1xyXG5cclxuICAgICY6aG92ZXIge1xyXG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDE1LCAxMjEsIDU2LCAwLjQpO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLm1vZGFsLXNlY3Rpb24ge1xyXG4gIG1hcmdpbi1ib3R0b206IDI4cHg7XHJcblxyXG4gICY6bGFzdC1jaGlsZCB7XHJcbiAgICBtYXJnaW4tYm90dG9tOiAwO1xyXG4gIH1cclxufVxyXG5cclxuLnNlY3Rpb24tdGl0bGUge1xyXG4gIGZvbnQtc2l6ZTogMTJweDtcclxuICBmb250LXdlaWdodDogOTAwO1xyXG4gIGNvbG9yOiAjMGY3OTM4O1xyXG4gIG1hcmdpbjogMCAwIDE4cHggMDtcclxuICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xyXG4gIGxldHRlci1zcGFjaW5nOiAwLjdweDtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcblxyXG4gICY6OmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiAnJztcclxuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcclxuICAgIHdpZHRoOiA0cHg7XHJcbiAgICBoZWlnaHQ6IDIwcHg7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCAjMGY3OTM4IDAlLCAjMWE5YTRkIDEwMCUpO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMnB4O1xyXG4gICAgbWFyZ2luLXJpZ2h0OiAxMHB4O1xyXG4gIH1cclxufVxyXG5cclxuLmRldGFpbC1yb3cge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgcGFkZGluZzogMTRweCAwO1xyXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZjBmMGYwO1xyXG4gIGdhcDogMTJweDtcclxuXHJcbiAgJjpsYXN0LWNoaWxkIHtcclxuICAgIGJvcmRlci1ib3R0b206IG5vbmU7XHJcbiAgfVxyXG59XHJcblxyXG4uZGV0YWlsLWxhYmVsIHtcclxuICBmb250LXNpemU6IDEycHg7XHJcbiAgY29sb3I6ICM4ODg7XHJcbiAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlO1xyXG4gIGxldHRlci1zcGFjaW5nOiAwLjRweDtcclxufVxyXG5cclxuLmRldGFpbC12YWx1ZS1pbnB1dCB7XHJcbiAgZm9udC1zaXplOiAxNXB4O1xyXG4gIGNvbG9yOiAjMzMzO1xyXG4gIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbn1cclxuXHJcbi5kZXRhaWwtdmFsdWUtYm9sZCB7XHJcbiAgZm9udC1zaXplOiAxNXB4O1xyXG4gIGNvbG9yOiAjMGY3OTM4O1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbn1cclxuXHJcbi5kZXRhaWwtdmFsdWUtYW1vdW50IHtcclxuICBmb250LXNpemU6IDE4cHg7XHJcbiAgY29sb3I6ICMwZjc5Mzg7XHJcbiAgZm9udC13ZWlnaHQ6IDgwMDtcclxufVxyXG5cclxuLnN0YXR1cy1iYWRnZSB7XHJcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xyXG4gIHBhZGRpbmc6IDdweCAxNHB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDIycHg7XHJcbiAgZm9udC1zaXplOiAxMnB4O1xyXG4gIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcclxuICBsZXR0ZXItc3BhY2luZzogMC4zcHg7XHJcblxyXG4gICYuY29tcGxldGVkIHtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMTUsIDEyMSwgNTYsIDAuMTUpLCByZ2JhKDI2LCAxNTQsIDc3LCAwLjEpKTtcclxuICAgIGNvbG9yOiAjMGY3OTM4O1xyXG4gIH1cclxufVxyXG5cclxuLy8gTm90ZXMgU2VjdGlvblxyXG4ubm90ZXMtaW5wdXQge1xyXG4gIHdpZHRoOiAxMDAlO1xyXG4gIHBhZGRpbmc6IDE0cHggMTZweDtcclxuICBib3JkZXI6IDJweCBzb2xpZCAjZTBlZGU4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XHJcbiAgZm9udC1zaXplOiAxNHB4O1xyXG4gIGNvbG9yOiAjMzMzO1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmYWZjZmIgMCUsICNmOGZhZjkgMTAwJSk7XHJcbiAgcmVzaXplOiB2ZXJ0aWNhbDtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBjdWJpYy1iZXppZXIoMC4yNSwgMC40NiwgMC40NSwgMC45NCk7XHJcbiAgZm9udC13ZWlnaHQ6IDUwMDtcclxuXHJcbiAgJjpmb2N1cyB7XHJcbiAgICBib3JkZXItY29sb3I6ICMwZjc5Mzg7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmZmZmZmIDAlLCAjZmFmY2ZiIDEwMCUpO1xyXG4gICAgYm94LXNoYWRvdzogMCAwIDAgM3B4IHJnYmEoMTUsIDEyMSwgNTYsIDAuMTIpO1xyXG4gICAgb3V0bGluZTogbm9uZTtcclxuICB9XHJcblxyXG4gICY6ZGlzYWJsZWQge1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2Y1ZjVmNSAwJSwgI2VjZWNlYyAxMDAlKTtcclxuICAgIGNvbG9yOiAjOTk5O1xyXG4gICAgY3Vyc29yOiBub3QtYWxsb3dlZDtcclxuICAgIGJvcmRlci1jb2xvcjogI2UwZTBlMDtcclxuICB9XHJcblxyXG4gICY6aG92ZXI6bm90KDpkaXNhYmxlZCkge1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjZDBkNWQwO1xyXG4gIH1cclxuXHJcbiAgJjo6cGxhY2Vob2xkZXIge1xyXG4gICAgY29sb3I6ICNhYWE7XHJcbiAgICBvcGFjaXR5OiAwLjg7XHJcbiAgfVxyXG59XHJcblxyXG4ubm90ZXMtaGludCB7XHJcbiAgbWFyZ2luLXRvcDogMTBweDtcclxuICBmb250LXNpemU6IDEycHg7XHJcbiAgY29sb3I6ICM5OTk7XHJcbiAgZm9udC13ZWlnaHQ6IDYwMDtcclxufVxyXG5cclxuLy8gQWRkIE1vZGFsXHJcbi5hZGQtbW9kYWwge1xyXG4gIHBvc2l0aW9uOiBmaXhlZDtcclxuICB0b3A6IDA7XHJcbiAgbGVmdDogMDtcclxuICByaWdodDogMDtcclxuICBib3R0b206IDA7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogZmxleC1lbmQ7XHJcbiAgei1pbmRleDogMTAwMTtcclxuICBhbmltYXRpb246IHNsaWRlVXAgMC40cyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSk7XHJcblxyXG4gIC5tb2RhbC1jb250ZW50IHtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgbWF4LWhlaWdodDogOTB2aDtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmZmZmZmYgMCUsICNmOGZhZjggMTAwJSk7XHJcbiAgICBib3JkZXItcmFkaXVzOiAyNHB4IDI0cHggMCAwO1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICBib3gtc2hhZG93OiAwIC0xNnB4IDQ4cHggcmdiYSgwLCAwLCAwLCAwLjE4KTtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMTUsIDEyMSwgNTYsIDAuMDgpO1xyXG5cclxuICAgIEBtZWRpYSAobWluLXdpZHRoOiA3NjlweCkge1xyXG4gICAgICB3aWR0aDogOTAlO1xyXG4gICAgICBtYXgtd2lkdGg6IDYwMHB4O1xyXG4gICAgICBtYXJnaW46IGF1dG87XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDE4cHg7XHJcbiAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICAgICAgdG9wOiA1MCU7XHJcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtNTAlKTtcclxuICAgICAgYm94LXNoYWRvdzogMCAyMHB4IDYwcHggcmdiYSgwLCAwLCAwLCAwLjIpO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLy8gRm9ybSBTdHlsaW5nIGZvciBBZGQgTW9kYWxcclxuLmZvcm0tZ3JvdXAge1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gIGdhcDogMTBweDtcclxufVxyXG5cclxuLmZvcm0tbGFiZWwge1xyXG4gIGZvbnQtc2l6ZTogMTJweDtcclxuICBmb250LXdlaWdodDogODAwO1xyXG4gIGNvbG9yOiAjMGY3OTM4O1xyXG4gIGRpc3BsYXk6IGJsb2NrO1xyXG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IDAuNXB4O1xyXG59XHJcblxyXG4uZWRpdGFibGUtZmllbGQge1xyXG4gIHdpZHRoOiAxMDAlO1xyXG4gIHBhZGRpbmc6IDE0cHggMTZweDtcclxuICBib3JkZXI6IDJweCBzb2xpZCAjZTBlZGU4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XHJcbiAgZm9udC1zaXplOiAxNXB4O1xyXG4gIGNvbG9yOiAjMzMzO1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmYWZjZmIgMCUsICNmOGZhZjkgMTAwJSk7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgY3ViaWMtYmV6aWVyKDAuMjUsIDAuNDYsIDAuNDUsIDAuOTQpO1xyXG4gIGZvbnQtd2VpZ2h0OiA1MDA7XHJcblxyXG4gICY6OnBsYWNlaG9sZGVyIHtcclxuICAgIGNvbG9yOiAjYWFhO1xyXG4gICAgb3BhY2l0eTogMC44O1xyXG4gIH1cclxuXHJcbiAgJjpmb2N1cyB7XHJcbiAgICBib3JkZXItY29sb3I6ICMwZjc5Mzg7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmZmZmZmIDAlLCAjZmFmY2ZiIDEwMCUpO1xyXG4gICAgYm94LXNoYWRvdzogMCAwIDAgM3B4IHJnYmEoMTUsIDEyMSwgNTYsIDAuMTIpO1xyXG4gICAgb3V0bGluZTogbm9uZTtcclxuICB9XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjZDBkNWQwO1xyXG4gIH1cclxufVxyXG5cclxuLnRleHRhcmVhLWZpZWxkIHtcclxuICByZXNpemU6IHZlcnRpY2FsO1xyXG4gIG1pbi1oZWlnaHQ6IDc1cHg7XHJcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XHJcbn1cclxuXHJcbi5tb2RhbC1mb290ZXIge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZ2FwOiAxMnB4O1xyXG4gIHBhZGRpbmc6IDIwcHggMjRweDtcclxuICBib3JkZXItdG9wOiAxcHggc29saWQgcmdiYSgxNSwgMTIxLCA1NiwgMC4xKTtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmFmY2ZiIDAlLCAjZjBmN2Y0IDEwMCUpO1xyXG59XHJcblxyXG4uYnRuLWRlbGV0ZSxcclxuLmJ0bi1jYW5jZWwsXHJcbi5idG4tc2F2ZSxcclxuLmJ0bi1lZGl0LXRvZ2dsZSB7XHJcbiAgcGFkZGluZzogMTNweCAxOHB4O1xyXG4gIGJvcmRlcjogbm9uZTtcclxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIGZvbnQtc2l6ZTogMTRweDtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSk7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gIGdhcDogOHB4O1xyXG4gIGxldHRlci1zcGFjaW5nOiAwLjNweDtcclxufVxyXG5cclxuLmJ0bi1kZWxldGUge1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMjQ0LCA2NywgNTQsIDAuMTIpO1xyXG4gIGNvbG9yOiAjZjQ0MzM2O1xyXG4gIGZsZXg6IDAuODtcclxuICBib3JkZXI6IDJweCBzb2xpZCByZ2JhKDI0NCwgNjcsIDU0LCAwLjIpO1xyXG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgyNDQsIDY3LCA1NCwgMC4yKTtcclxuICAgIGJvcmRlci1jb2xvcjogI2Y0NDMzNjtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMXB4KTtcclxuICB9XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMTZweDtcclxuICB9XHJcbn1cclxuXHJcbi5idG4tY2FuY2VsIHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZmZmZmZmIDAlLCAjZjhmYWY4IDEwMCUpO1xyXG4gIGNvbG9yOiAjMGY3OTM4O1xyXG4gIGZsZXg6IDE7XHJcbiAgYm9yZGVyOiAycHggc29saWQgI2QwZDBkMDtcclxuICBmb250LXdlaWdodDogODAwO1xyXG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2Y1ZjVmNSAwJSwgI2VjZWNlYyAxMDAlKTtcclxuICAgIGJvcmRlci1jb2xvcjogIzBmNzkzODtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMXB4KTtcclxuICB9XHJcbn1cclxuXHJcbi5idG4tc2F2ZSxcclxuLmJ0bi1lZGl0LXRvZ2dsZSB7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzBmNzkzOCAwJSwgIzFhOWE0ZCAxMDAlKTtcclxuICBjb2xvcjogd2hpdGU7XHJcbiAgZmxleDogMS4yO1xyXG4gIGJveC1zaGFkb3c6IDAgNnB4IDE2cHggcmdiYSgxNSwgMTIxLCA1NiwgMC4zKTtcclxuICBib3JkZXI6IG5vbmU7XHJcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcclxuXHJcbiAgJjpob3ZlciB7XHJcbiAgICBib3gtc2hhZG93OiAwIDEwcHggMjRweCByZ2JhKDE1LCAxMjEsIDU2LCAwLjQpO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xyXG4gIH1cclxuXHJcbiAgJjphY3RpdmUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gIH1cclxuXHJcbiAgaW9uLWljb24ge1xyXG4gICAgZm9udC1zaXplOiAxOHB4O1xyXG4gIH1cclxuXHJcbiAgJi5hY3RpdmUge1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzFhOWE0ZCAwJSwgIzBmNzkzOCAxMDAlKTtcclxuICAgIGJveC1zaGFkb3c6IDAgOHB4IDIwcHggcmdiYSgxNSwgMTIxLCA1NiwgMC4zNSk7XHJcbiAgfVxyXG59XHJcblxyXG4uZWRpdC10b2dnbGUge1xyXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgcGFkZGluZy1ib3R0b206IDIwcHg7XHJcbiAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkICNmMGYwZjA7XHJcbn1cclxuXHJcbi8vIFJlc3BvbnNpdmVcclxuQG1lZGlhIChtYXgtd2lkdGg6IDQ4MHB4KSB7XHJcbiAgLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICAgIHBhZGRpbmc6IDE1cHggMTJweCBjYWxjKDMwcHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpO1xyXG4gIH1cclxuXHJcbiAgLmhlYWRlci1pbWFnZSB7XHJcbiAgICBtYXJnaW46IDAgMCAxNnB4IDA7XHJcbiAgICBwYWRkaW5nOiAxNnB4IDEycHg7XHJcblxyXG4gICAgaW1nIHtcclxuICAgICAgd2lkdGg6IG1pbigxMDAlLCAyMjBweCk7XHJcbiAgICAgIHBhZGRpbmc6IDhweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5oZWFkZXItc2VjdGlvbiB7XHJcbiAgICBwYWRkaW5nOiAyMHB4IDE2cHg7XHJcblxyXG4gICAgaDIge1xyXG4gICAgICBmb250LXNpemU6IDI0cHg7XHJcbiAgICB9XHJcblxyXG4gICAgcCB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5zdW1tYXJ5LXNlY3Rpb24ge1xyXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgMWZyO1xyXG4gICAgZ2FwOiAxMnB4O1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICB9XHJcblxyXG4gIC5zdW1tYXJ5LWNhcmQge1xyXG4gICAgcGFkZGluZzogMTRweCAxMnB4O1xyXG4gICAgYm9yZGVyLXJhZGl1czogMThweDtcclxuICB9XHJcblxyXG4gIC5zdW1tYXJ5LWxhYmVsIHtcclxuICAgIGZvbnQtc2l6ZTogOXB4O1xyXG4gIH1cclxuXHJcbiAgLnN1bW1hcnktdmFsdWUge1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IC0wLjNweDtcclxuICB9XHJcblxyXG4gIC5zdW1tYXJ5LWljb24ge1xyXG4gICAgZm9udC1zaXplOiAzMHB4O1xyXG4gICAgbWluLXdpZHRoOiAzMHB4O1xyXG4gICAgbWFyZ2luLWxlZnQ6IDhweDtcclxuICB9XHJcblxyXG4gIC5sYXBvcmFuLWNhcmQge1xyXG4gICAgcGFkZGluZzogMTRweDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDE4cHg7XHJcbiAgfVxyXG5cclxuICAuY2FyZC1oZWFkZXIge1xyXG4gICAgZ2FwOiAxMHB4O1xyXG4gIH1cclxuXHJcbiAgLmNhcmQtaWNvbiB7XHJcbiAgICB3aWR0aDogNDRweDtcclxuICAgIGhlaWdodDogNDRweDtcclxuXHJcbiAgICBpb24taWNvbiB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMjJweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5jYXJkLWRldGFpbHMge1xyXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XHJcbiAgfVxyXG5cclxuICAuY2FyZC1kYXRlIHtcclxuICAgIGZsZXgtd3JhcDogd3JhcDtcclxuICB9XHJcblxyXG4gIC5kZXRhaWwtbW9kYWwge1xyXG4gICAgbWF4LWhlaWdodDogY2FsYygxMDB2aCAtIDEycHgpO1xyXG4gIH1cclxuXHJcbiAgLm1vZGFsLWhlYWRlciB7XHJcbiAgICBwYWRkaW5nOiAyMHB4IDE2cHg7XHJcbiAgICBnYXA6IDEycHg7XHJcbiAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcclxuICB9XHJcblxyXG4gIC5tb2RhbC1oZWFkZXItaWNvbiB7XHJcbiAgICBtaW4td2lkdGg6IDQ4cHg7XHJcbiAgICB3aWR0aDogNDhweDtcclxuICAgIGhlaWdodDogNDhweDtcclxuXHJcbiAgICBpb24taWNvbiB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMjRweDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5tb2RhbC1ib2R5IHtcclxuICAgIHBhZGRpbmc6IDIwcHggMTZweDtcclxuICB9XHJcblxyXG4gIC5kZXRhaWwtcm93IHtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcclxuICB9XHJcblxyXG4gIC5kZXRhaWwtdmFsdWUtaW5wdXQsXHJcbiAgLmVkaXRhYmxlLWZpZWxkLFxyXG4gIC5ub3Rlcy1pbnB1dCB7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICB9XHJcblxyXG4gIC5tb2RhbC1mb290ZXIge1xyXG4gICAgZmxleC13cmFwOiB3cmFwO1xyXG4gICAgcGFkZGluZzogMTZweDtcclxuICB9XHJcblxyXG4gIC5idG4tZGVsZXRlIHtcclxuICAgIGZsZXg6IDAgMCA0NXB4O1xyXG4gICAgcGFkZGluZzogMTBweDtcclxuXHJcbiAgICBzcGFuIHtcclxuICAgICAgZGlzcGxheTogbm9uZTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC5idG4tY2FuY2VsLFxyXG4gIC5idG4tc2F2ZSB7XHJcbiAgICBmbGV4OiAxO1xyXG4gIH1cclxufVxyXG5cclxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XHJcbiAgLmRldGFpbC1tb2RhbCB7XHJcbiAgICBtYXgtaGVpZ2h0OiA5NXZoO1xyXG4gIH1cclxufVxyXG5cclxuQG1lZGlhIChtaW4td2lkdGg6IDc2OXB4KSB7XHJcbiAgLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICAgIG1heC13aWR0aDogOTAwcHg7XHJcbiAgfVxyXG5cclxuICAuZmlsdGVyLWJ1dHRvbnMge1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgfVxyXG5cclxuICAubGFwb3Jhbi1saXN0IHtcclxuICAgIGdhcDogMTZweDtcclxuICB9XHJcblxyXG4gIC5sYXBvcmFuLWNhcmQge1xyXG4gICAgcGFkZGluZzogMThweDtcclxuICB9XHJcbn1cclxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  }));
}
_staticBlock();

/***/ },

/***/ 9917
/*!*********************************************!*\
  !*** ./src/app/services/laporan.service.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LaporanService: () => (/* binding */ LaporanService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 4205);
var _staticBlock;


class LaporanService {
  constructor() {
    this.DB_KEY = 'zakat_laporan_db';
    this.laporanSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject([]);
    this.laporan$ = this.laporanSubject.asObservable();
    this.categoryMap = {
      'Zakat Fitrah': 'Fitrah',
      'Zakat Maal': 'Mal',
      'Zakat Hewan Ternak': 'Hewan',
      'Zakat Profesi': 'Profesi',
      'Zakat Pertanian': 'Pertanian',
      'Zakat Emas': 'Harta',
      'Zakat Perak': 'Harta',
      'Zakat Tabungan': 'Mal',
      'Zakat Perdagangan': 'Mal',
      'Zakat Investasi': 'Mal',
      'Zakat Rikaz': 'Harta',
      'Zakat Lainnya': 'Lainnya'
    };
    this.iconMap = {
      'Zakat Fitrah': 'gift-outline',
      'Zakat Maal': 'wallet-outline',
      'Zakat Hewan Ternak': 'leaf-outline',
      'Zakat Profesi': 'briefcase-outline',
      'Zakat Pertanian': 'leaf-outline',
      'Zakat Emas': 'diamond-outline',
      'Zakat Perak': 'diamond-outline',
      'Zakat Tabungan': 'piggy-bank-outline',
      'Zakat Perdagangan': 'bag-handle-outline',
      'Zakat Investasi': 'trending-up-outline',
      'Zakat Rikaz': 'treasure-outline',
      'Zakat Lainnya': 'checkmark-circle-outline'
    };
    this.loadData();
  }
  /**
   * Load data dari localStorage
   */
  loadData() {
    const data = localStorage.getItem(this.DB_KEY);
    if (data) {
      try {
        const laporan = JSON.parse(data);
        this.laporanSubject.next(laporan);
      } catch (error) {
        console.error('Error loading laporan data:', error);
        this.initializeDefaultData();
      }
    } else {
      this.initializeDefaultData();
    }
  }
  /**
   * Initialize dengan data default
   */
  initializeDefaultData() {
    const defaultData = [{
      id: 1,
      date: '15 Januari 2024',
      type: 'Zakat Fitrah',
      category: 'Fitrah',
      amount: 2500000,
      status: 'Selesai',
      recipient: '5 Keluarga',
      icon: 'gift-outline',
      description: 'Zakat Fitrah untuk bulan Ramadhan',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }, {
      id: 2,
      date: '20 Desember 2023',
      type: 'Zakat Maal',
      category: 'Mal',
      amount: 5000000,
      status: 'Selesai',
      recipient: 'Panti Asuhan',
      icon: 'wallet-outline',
      description: 'Zakat dari penghasilan bulanan',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }, {
      id: 3,
      date: '10 Desember 2023',
      type: 'Zakat Hewan Ternak',
      category: 'Hewan',
      amount: 1500000,
      status: 'Selesai',
      recipient: 'Pesantren',
      icon: 'leaf-outline',
      description: 'Zakat dari hewan ternak kambing',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }, {
      id: 4,
      date: '05 November 2023',
      type: 'Zakat Profesi',
      category: 'Profesi',
      amount: 3000000,
      status: 'Selesai',
      recipient: 'Yatim Piatu',
      icon: 'briefcase-outline',
      description: 'Zakat dari hasil kerja profesional',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }, {
      id: 5,
      date: '01 Oktober 2023',
      type: 'Zakat Pertanian',
      category: 'Pertanian',
      amount: 8000000,
      status: 'Selesai',
      recipient: 'Fakir Miskin',
      icon: 'leaf-outline',
      description: 'Zakat dari hasil panen padi',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }, {
      id: 6,
      date: '15 September 2023',
      type: 'Zakat Emas',
      category: 'Harta',
      amount: 4000000,
      status: 'Selesai',
      recipient: 'Muhammadiyah',
      icon: 'diamond-outline',
      description: 'Zakat dari emas perhiasan',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }, {
      id: 7,
      date: '16 April 2026',
      type: 'Zakat Perak',
      category: 'Harta',
      amount: 90000000,
      status: 'Pending',
      recipient: 'susilii yatimm',
      icon: 'diamond-outline',
      description: 'Menunggu konfirmasi penerima zakat',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }, {
      id: 8,
      date: '21 April 2026',
      type: 'Zakat Fitrah',
      category: 'Fitrah',
      amount: 200000000,
      status: 'Diproses',
      recipient: 'agus',
      icon: 'gift-outline',
      description: 'Zakat sedang diverifikasi dan diproses',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }, {
      id: 9,
      date: '21 April 2026',
      type: 'Zakat Emas',
      category: 'Harta',
      amount: 49999998,
      status: 'Selesai',
      recipient: 'ayuy',
      icon: 'diamond-outline',
      description: 'Zakat emas telah diserahkan kepada penerima',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }];
    this.saveData(defaultData);
  }
  /**
   * Save data ke localStorage
   */
  saveData(data) {
    try {
      localStorage.setItem(this.DB_KEY, JSON.stringify(data));
      this.laporanSubject.next(data);
    } catch (error) {
      console.error('Error saving laporan data:', error);
    }
  }
  /**
   * Get semua laporan
   */
  getAllLaporan() {
    return this.laporan$;
  }
  /**
   * Get laporan (synchronous)
   */
  getLaporanSync() {
    return this.laporanSubject.getValue();
  }
  /**
   * Get laporan by ID
   */
  getLaporanById(id) {
    return this.laporanSubject.getValue().find(item => item.id === id);
  }
  /**
   * Get laporan by filter category
   */
  getLaporanByCategory(category) {
    if (category === 'Semua') {
      return this.laporanSubject.getValue();
    }
    return this.laporanSubject.getValue().filter(item => item.category === category);
  }
  /**
   * Add new laporan
   */
  addLaporan(data) {
    const currentData = this.laporanSubject.getValue();
    const newId = currentData.length > 0 ? Math.max(...currentData.map(item => item.id)) + 1 : 1;
    const now = new Date().toISOString();
    const newLaporan = {
      ...data,
      id: newId,
      createdAt: now,
      updatedAt: now
    };
    this.saveData([...currentData, newLaporan]);
    return newLaporan;
  }
  /**
   * Update laporan
   */
  updateLaporan(id, updates) {
    const currentData = this.laporanSubject.getValue();
    const index = currentData.findIndex(item => item.id === id);
    if (index === -1) {
      console.error(`Laporan dengan ID ${id} tidak ditemukan`);
      return null;
    }
    const updated = {
      ...currentData[index],
      ...updates,
      id: currentData[index].id,
      createdAt: currentData[index].createdAt,
      updatedAt: new Date().toISOString()
    };
    currentData[index] = updated;
    this.saveData([...currentData]);
    return updated;
  }
  /**
   * Delete laporan
   */
  deleteLaporan(id) {
    const currentData = this.laporanSubject.getValue();
    const filtered = currentData.filter(item => item.id !== id);
    if (filtered.length === currentData.length) {
      console.error(`Laporan dengan ID ${id} tidak ditemukan`);
      return false;
    }
    this.saveData(filtered);
    return true;
  }
  /**
   * Get total zakat
   */
  getTotalZakat() {
    return this.laporanSubject.getValue().reduce((sum, item) => sum + item.amount, 0);
  }
  /**
   * Get total zakat by category
   */
  getTotalZakatByCategory(category) {
    return this.getLaporanByCategory(category).reduce((sum, item) => sum + item.amount, 0);
  }
  /**
   * Get laporan count
   */
  getLaporanCount() {
    return this.laporanSubject.getValue().length;
  }
  /**
   * Get laporan count by category
   */
  getLaporanCountByCategory(category) {
    return this.getLaporanByCategory(category).length;
  }
  /**
   * Get laporan by status
   */
  getLaporanByStatus(status) {
    return this.laporanSubject.getValue().filter(item => item.status === status);
  }
  /**
   * Bulk delete laporan
   */
  bulkDeleteLaporan(ids) {
    const currentData = this.laporanSubject.getValue();
    const filtered = currentData.filter(item => !ids.includes(item.id));
    if (filtered.length === currentData.length) {
      console.error('Tidak ada laporan yang dihapus');
      return false;
    }
    this.saveData(filtered);
    return true;
  }
  /**
   * Get category dari tipe zakat
   */
  getCategoryFromType(type) {
    return this.categoryMap[type] || 'Lainnya';
  }
  /**
   * Get icon dari tipe zakat
   */
  getIconFromType(type) {
    return this.iconMap[type] || 'checkmark-circle-outline';
  }
  /**
   * Clear all data (reset ke default)
   */
  clearAll() {
    this.initializeDefaultData();
  }
  /**
   * Export data as JSON
   */
  exportData() {
    return JSON.stringify(this.laporanSubject.getValue(), null, 2);
  }
  /**
   * Import data from JSON
   */
  importData(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      if (Array.isArray(data)) {
        this.saveData(data);
        return true;
      }
      console.error('Data import harus berupa array');
      return false;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }
  static #_ = _staticBlock = () => (this.ɵfac = function LaporanService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || LaporanService)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
    token: LaporanService,
    factory: LaporanService.ɵfac,
    providedIn: 'root'
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_laporan_laporan_module_ts.js.map