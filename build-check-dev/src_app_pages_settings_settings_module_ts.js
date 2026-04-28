"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_settings_settings_module_ts"],{

/***/ 3163
/*!***********************************************************!*\
  !*** ./src/app/pages/settings/settings-routing.module.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SettingsPageRoutingModule: () => (/* binding */ SettingsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _settings_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./settings.page */ 4797);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;




const routes = [{
  path: '',
  component: _settings_page__WEBPACK_IMPORTED_MODULE_1__.SettingsPage
}];
class SettingsPageRoutingModule {
  static #_ = _staticBlock = () => (this.ɵfac = function SettingsPageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || SettingsPageRoutingModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
    type: SettingsPageRoutingModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](SettingsPageRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 9242
/*!***************************************************!*\
  !*** ./src/app/pages/settings/settings.module.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SettingsPageModule: () => (/* binding */ SettingsPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _settings_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./settings-routing.module */ 3163);
/* harmony import */ var _settings_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./settings.page */ 4797);
/* harmony import */ var _shared_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../shared/shared.module */ 3887);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 2481);
var _staticBlock;







class SettingsPageModule {
  static #_ = _staticBlock = () => (this.ɵfac = function SettingsPageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || SettingsPageModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineNgModule"]({
    type: SettingsPageModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _settings_routing_module__WEBPACK_IMPORTED_MODULE_3__.SettingsPageRoutingModule, _shared_shared_module__WEBPACK_IMPORTED_MODULE_5__.SharedModule]
  }));
}
_staticBlock();
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵsetNgModuleScope"](SettingsPageModule, {
    declarations: [_settings_page__WEBPACK_IMPORTED_MODULE_4__.SettingsPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonicModule, _settings_routing_module__WEBPACK_IMPORTED_MODULE_3__.SettingsPageRoutingModule, _shared_shared_module__WEBPACK_IMPORTED_MODULE_5__.SharedModule]
  });
})();

/***/ },

/***/ 4797
/*!*************************************************!*\
  !*** ./src/app/pages/settings/settings.page.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SettingsPage: () => (/* binding */ SettingsPage)
/* harmony export */ });
/* harmony import */ var C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 1507);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _pipes_translate_pipe__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../pipes/translate.pipe */ 7314);

var _staticBlock;





function SettingsPage_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function SettingsPage_div_17_Template_div_click_0_listener() {
      const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.handleMenuAction(item_r2.action));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "ion-icon", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](6, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("name", item_r2.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](5, 2, item_r2.titleKey));
  }
}
class SettingsPage {
  constructor(router, toastController) {
    this.router = router;
    this.toastController = toastController;
    this.menuItems = [{
      title: 'Tentang Aplikasi',
      icon: 'information-circle-outline',
      action: 'about',
      titleKey: 'settings.about'
    }, {
      title: 'Kebijakan Privasi',
      icon: 'document-text-outline',
      action: 'privacy',
      titleKey: 'settings.privacy'
    }, {
      title: 'Pusat Bantuan',
      icon: 'help-circle-outline',
      action: 'help',
      titleKey: 'settings.help'
    }];
  }
  ngOnInit() {
    // No initialization needed without profile
  }
  ionViewWillEnter() {
    // Page enter hook (can be used for future enhancements)
  }
  goBack() {
    this.router.navigate(['/home']);
  }
  handleMenuAction(action) {
    switch (action) {
      case 'about':
        this.router.navigate(['/about-app']);
        break;
      case 'privacy':
        this.router.navigate(['/privacy-policy']);
        break;
      case 'help':
        this.router.navigate(['/help-center']);
        break;
    }
  }
  showToast(message) {
    var _this = this;
    return (0,C_Zakat_Zakat_ZakatPintar_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const toast = yield _this.toastController.create({
        message: message,
        duration: 2000,
        position: 'bottom',
        color: 'success'
      });
      yield toast.present();
    })();
  }
  static #_ = _staticBlock = () => (this.ɵfac = function SettingsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || SettingsPage)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ToastController));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: SettingsPage,
    selectors: [["app-settings"]],
    standalone: false,
    decls: 18,
    vars: 9,
    consts: [[3, "translucent"], ["color", "success"], ["slot", "start"], ["defaultHref", "/home", "text", ""], [1, "ion-text-center"], [1, "settings-content", 3, "fullscreen"], [1, "content-container"], [1, "header-image"], ["src", "assets/Pengaturan.png", "alt", "Pengaturan"], [1, "section"], [1, "section-header"], ["name", "menu-outline"], ["class", "menu-item", 3, "click", 4, "ngFor", "ngForOf"], [1, "menu-item", 3, "click"], [1, "item-left"], [3, "name"], ["name", "chevron-forward-outline"]],
    template: function SettingsPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-header", 0)(1, "ion-toolbar", 1)(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "ion-title", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](6, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "ion-content", 5)(8, "div", 6)(9, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](10, "img", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "div", 9)(12, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](13, "ion-icon", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](14, "h3");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](17, SettingsPage_div_17_Template, 7, 4, "div", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("translucent", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](6, 5, "settings.title"));
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](16, 7, "settings.others"));
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx.menuItems);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonBackButton, _pipes_translate_pipe__WEBPACK_IMPORTED_MODULE_6__.TranslatePipe],
    styles: ["ion-content[_ngcontent-%COMP%] {\n  --background: linear-gradient(135deg, #070707 0%, #00ddff 50%, #111312 100%) !important;\n  --padding-top: 16px;\n  --padding-bottom: 0;\n  position: relative;\n  overflow: hidden;\n}\nion-content[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background: radial-gradient(circle, rgba(255, 255, 255, 0.08) 1px, transparent 1px);\n  background-size: 50px 50px;\n  animation: _ngcontent-%COMP%_moveBackground 20s linear infinite;\n  z-index: 0;\n}\n\n@keyframes _ngcontent-%COMP%_moveBackground {\n  0% {\n    transform: translate(0, 0);\n  }\n  100% {\n    transform: translate(50px, 50px);\n  }\n}\n.settings-content[_ngcontent-%COMP%] {\n  --background: transparent;\n  --padding: 0;\n}\n\n.content-container[_ngcontent-%COMP%] {\n  padding: 0;\n  position: relative;\n  z-index: 1;\n  box-sizing: border-box;\n}\n\n.header-image[_ngcontent-%COMP%] {\n  text-align: center;\n  margin: 16px auto;\n  padding: 16px;\n  background: rgba(255, 255, 255, 0.92);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  z-index: 1;\n  border-radius: 20px;\n  box-shadow: 0 8px 24px rgba(0, 221, 255, 0.15);\n  border: 1px solid rgba(0, 221, 255, 0.2);\n  margin-left: 12px;\n  margin-right: 12px;\n  max-width: 280px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-width: 100%;\n  width: 100%;\n  max-height: 200px;\n  height: auto;\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n  border: none;\n  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:hover {\n  transform: scale(1.03);\n  box-shadow: 0 8px 20px rgba(0, 221, 255, 0.2);\n}\n\n.section[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.98);\n  margin: 12px 12px;\n  padding: 18px;\n  border-radius: 18px;\n  border: 1px solid rgba(0, 221, 255, 0.2);\n  box-shadow: 0 8px 24px rgba(0, 221, 255, 0.15);\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n  position: relative;\n  z-index: 1;\n}\n.section[_ngcontent-%COMP%]:first-child {\n  margin-top: 12px;\n}\n.section.logout-section[_ngcontent-%COMP%] {\n  margin: 24px 12px 20px 12px;\n}\n.section[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 12px 32px rgba(0, 221, 255, 0.25);\n  border-color: rgba(0, 221, 255, 0.4);\n  transform: translateY(-3px);\n}\n\n.section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 18px;\n  padding-bottom: 14px;\n  border-bottom: 2px solid rgba(15, 121, 56, 0.2);\n  min-width: 0;\n}\n.section-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 26px;\n  color: #0f7938;\n  transition: all 0.3s ease;\n}\n.section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 800;\n  color: #0d5a2f;\n  margin: 0;\n  letter-spacing: 0.3px;\n  min-width: 0;\n}\n\n.profile-card[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(0, 50, 80, 0.3), rgba(0, 100, 150, 0.3));\n  border: 1px solid rgba(0, 221, 255, 0.2);\n  border-radius: 12px;\n  padding: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n}\n.profile-card[_ngcontent-%COMP%]:hover {\n  background: linear-gradient(135deg, rgba(0, 50, 80, 0.4), rgba(0, 100, 150, 0.4));\n  border-color: rgba(0, 221, 255, 0.4);\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(0, 221, 255, 0.15);\n}\n\n.profile-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.profile-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: #0d5a2f;\n  margin: 0 0 4px 0;\n  letter-spacing: 0.2px;\n}\n.profile-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #555;\n  margin: 2px 0;\n}\n.profile-info[_ngcontent-%COMP%]   p.phone[_ngcontent-%COMP%] {\n  color: #666;\n}\n\n.name-display[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  padding: 4px;\n  border-radius: 4px;\n  transition: background 0.2s ease;\n}\n.name-display[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 221, 255, 0.05);\n}\n.name-display[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 800;\n  color: #0d5a2f;\n  margin: 0;\n  letter-spacing: 0.2px;\n}\n.name-display[_ngcontent-%COMP%]   .edit-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #0f7938;\n  opacity: 0.7;\n}\n\n.name-edit[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.name-edit[_ngcontent-%COMP%]   ion-input[_ngcontent-%COMP%] {\n  --padding-start: 10px;\n  --padding-end: 10px;\n  --padding-top: 8px;\n  --padding-bottom: 8px;\n}\n.name-edit[_ngcontent-%COMP%]   .edit-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.name-edit[_ngcontent-%COMP%]   .edit-actions[_ngcontent-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  --padding-start: 0;\n  --padding-end: 0;\n  flex: 1;\n}\n\n.settings-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 0;\n  border-bottom: 1px solid rgba(0, 221, 255, 0.1);\n  cursor: pointer;\n  transition: background 0.2s ease;\n}\n.settings-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n  padding-bottom: 0;\n}\n.settings-item[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 221, 255, 0.05);\n  border-radius: 4px;\n  padding: 14px 8px;\n  margin: 0 -8px;\n}\n\n.item-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\n.item-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: #0d5a2f;\n  margin: 0;\n  letter-spacing: 0.2px;\n}\n\n.item-description[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #888;\n  margin: 4px 0 0 0;\n  font-weight: 500;\n}\n\n.toggle-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  width: 48px;\n  height: 28px;\n  margin-left: auto;\n}\n\n.toggle-input[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.toggle-track[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: #ddd;\n  border-radius: 14px;\n  transition: background 0.3s ease;\n  cursor: pointer;\n  border: 1px solid #ccc;\n}\n\n.toggle-thumb[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 24px;\n  height: 24px;\n  background: #fff;\n  border-radius: 50%;\n  transition: left 0.3s ease;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);\n  cursor: pointer;\n}\n\n.toggle-input[_ngcontent-%COMP%]:checked    + .toggle-track[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #0f7938 0%, #1a9a4d 100%);\n  border-color: #0f7938;\n}\n\n.toggle-input[_ngcontent-%COMP%]:checked    ~ .toggle-thumb[_ngcontent-%COMP%] {\n  left: 22px;\n}\n\n.language-selector[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  padding-top: 16px;\n  border-top: 1px solid rgba(0, 221, 255, 0.1);\n}\n\n.language-options[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 10px;\n  margin-top: 10px;\n}\n\n.language-btn[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1px solid rgba(0, 221, 255, 0.15);\n  background: rgba(255, 255, 255, 0.5);\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #555;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  -webkit-backdrop-filter: blur(10px);\n          backdrop-filter: blur(10px);\n}\n.language-btn[_ngcontent-%COMP%]:hover {\n  border-color: rgba(0, 221, 255, 0.3);\n  background: rgba(255, 255, 255, 0.7);\n  box-shadow: 0 4px 12px rgba(0, 221, 255, 0.1);\n}\n.language-btn.active[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #0f7938 0%, #1a9a4d 100%);\n  color: #fff;\n  border-color: #0f7938;\n  box-shadow: 0 6px 16px rgba(15, 121, 56, 0.2);\n}\n\n.menu-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 0;\n  border-bottom: 1px solid rgba(0, 221, 255, 0.1);\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.menu-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.menu-item[_ngcontent-%COMP%]:hover {\n  background: rgba(0, 221, 255, 0.05);\n  border-radius: 4px;\n  padding: 14px 8px;\n  margin: 0 -8px;\n}\n\n.item-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex: 1;\n  min-width: 0;\n}\n.item-left[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #0f7938;\n  min-width: 28px;\n  transition: all 0.3s ease;\n}\n.item-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: #0d5a2f;\n  margin: 0;\n  letter-spacing: 0.2px;\n  line-height: 1.5;\n}\n\n.logout-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px;\n  background: linear-gradient(135deg, #dc3545 0%, #e74c3c 100%);\n  border: none;\n  border-radius: 10px;\n  color: #fff;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  transition: all 0.3s ease;\n  box-shadow: 0 2px 8px rgba(220, 53, 69, 0.2);\n}\n.logout-btn[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.logout-btn[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);\n}\n.logout-btn[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n\n@media (max-width: 576px) {\n  .section[_ngcontent-%COMP%] {\n    margin: 10px 16px;\n    padding: 14px;\n  }\n  .header-image[_ngcontent-%COMP%] {\n    padding: 12px 16px;\n  }\n  .header-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    max-height: 200px;\n  }\n  .section-header[_ngcontent-%COMP%] {\n    margin-bottom: 12px;\n    padding-bottom: 10px;\n  }\n  .section-header[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .section-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 13px;\n    font-weight: 800;\n  }\n  .profile-card[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .profile-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n  .profile-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n  .item-title[_ngcontent-%COMP%] {\n    font-size: 13px;\n  }\n  .item-description[_ngcontent-%COMP%] {\n    font-size: 11px;\n  }\n  .toggle-wrapper[_ngcontent-%COMP%] {\n    width: 44px;\n    height: 26px;\n  }\n  .toggle-thumb[_ngcontent-%COMP%] {\n    width: 22px;\n    height: 22px;\n  }\n  .toggle-input[_ngcontent-%COMP%]:checked    ~ .toggle-thumb[_ngcontent-%COMP%] {\n    left: 20px;\n  }\n  .language-btn[_ngcontent-%COMP%] {\n    padding: 8px 10px;\n    font-size: 12px;\n  }\n  .logout-btn[_ngcontent-%COMP%] {\n    padding: 12px;\n    font-size: 13px;\n  }\n  .menu-item[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    gap: 10px;\n  }\n  .item-left[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n  .menu-item[_ngcontent-%COMP%]    > ion-icon[_ngcontent-%COMP%]:last-child {\n    margin-top: 2px;\n    flex-shrink: 0;\n  }\n}\n@media (min-width: 577px) and (max-width: 768px) {\n  .content-container[_ngcontent-%COMP%] {\n    max-width: 600px;\n    margin: 0 auto;\n  }\n  .language-options[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n@media (min-width: 769px) {\n  .content-container[_ngcontent-%COMP%] {\n    max-width: 800px;\n    margin: 0 auto;\n    padding: 20px;\n  }\n  .section[_ngcontent-%COMP%] {\n    margin: 16px 0;\n    border-radius: 12px;\n    border: 1px solid #e0e0e0;\n  }\n  .language-options[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr 1fr;\n  }\n  .logout-btn[_ngcontent-%COMP%] {\n    max-width: 300px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvc2V0dGluZ3Mvc2V0dGluZ3MucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsdUZBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtBQUNGO0FBRUU7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxTQUFBO0VBQ0EsVUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsbUZBQUE7RUFDQSwwQkFBQTtFQUNBLDZDQUFBO0VBQ0EsVUFBQTtBQUFKOztBQUlBO0VBQ0U7SUFDRSwwQkFBQTtFQURGO0VBR0E7SUFDRSxnQ0FBQTtFQURGO0FBQ0Y7QUFJQTtFQUNFLHlCQUFBO0VBQ0EsWUFBQTtBQUZGOztBQUtBO0VBQ0UsVUFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtFQUNBLHNCQUFBO0FBRkY7O0FBS0E7RUFDRSxrQkFBQTtFQUNBLGlCQUFBO0VBQ0EsYUFBQTtFQUNBLHFDQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsdUJBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7RUFDQSxtQkFBQTtFQUNBLDhDQUFBO0VBQ0Esd0NBQUE7RUFDQSxpQkFBQTtFQUNBLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxpQkFBQTtFQUNBLGtCQUFBO0FBRkY7QUFJRTtFQUNFLGVBQUE7RUFDQSxXQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSx5Q0FBQTtFQUNBLFlBQUE7RUFDQSxzREFBQTtBQUZKO0FBSUk7RUFDRSxzQkFBQTtFQUNBLDZDQUFBO0FBRk47O0FBT0E7RUFDRSxxQ0FBQTtFQUNBLGlCQUFBO0VBQ0EsYUFBQTtFQUNBLG1CQUFBO0VBQ0Esd0NBQUE7RUFDQSw4Q0FBQTtFQUNBLG1DQUFBO1VBQUEsMkJBQUE7RUFDQSxzREFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQUpGO0FBTUU7RUFDRSxnQkFBQTtBQUpKO0FBT0U7RUFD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Q0Esb0JBQUE7RUFsQ0Y7RUFvQ0U7SUFDRSxlQUFBO0VBbENKO0VBcUNFO0lBQ0UsZUFBQTtJQUNBLGdCQUFBO0VBbkNKO0VBdUNBO0lBQ0UsYUFBQTtFQXJDRjtFQXlDRTtJQUNFLGVBQUE7RUF2Q0o7RUEwQ0U7SUFDRSxlQUFBO0VBeENKO0VBNENBO0lBQ0UsZUFBQTtFQTFDRjtFQTZDQTtJQUNFLGVBQUE7RUEzQ0Y7RUE4Q0E7SUFDRSxXQUFBO0lBQ0EsWUFBQTtFQTVDRjtFQStDQTtJQUNFLFdBQUE7SUFDQSxZQUFBO0VBN0NGO0VBZ0RBO0lBQ0UsVUFBQTtFQTlDRjtFQWlEQTtJQUNFLGlCQUFBO0lBQ0EsZUFBQTtFQS9DRjtFQWtEQTtJQUNFLGFBQUE7SUFDQSxlQUFBO0VBaERGO0VBbURBO0lBQ0UsdUJBQUE7SUFDQSxTQUFBO0VBakRGO0VBb0RBO0lBQ0UsdUJBQUE7RUFsREY7RUFxREE7SUFDRSxlQUFBO0lBQ0EsY0FBQTtFQW5ERjtBQUNGO0FBc0RBO0VBQ0U7SUFDRSxnQkFBQTtJQUNBLGNBQUE7RUFwREY7RUF1REE7SUFDRSw4QkFBQTtFQXJERjtBQUNGO0FBd0RBO0VBQ0U7SUFDRSxnQkFBQTtJQUNBLGNBQUE7SUFDQSxhQUFBO0VBdERGO0VBeURBO0lBQ0UsY0FBQTtJQUNBLG1CQUFBO0lBQ0EseUJBQUE7RUF2REY7RUEwREE7SUFDRSxrQ0FBQTtFQXhERjtFQTJEQTtJQUNFLGdCQUFBO0VBekRGO0FBQ0YiLCJzb3VyY2VzQ29udGVudCI6WyJpb24tY29udGVudCB7XHJcbiAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMDcwNzA3IDAlLCAjMDBkZGZmIDUwJSwgIzExMTMxMiAxMDAlKSAhaW1wb3J0YW50O1xyXG4gIC0tcGFkZGluZy10b3A6IDE2cHg7XHJcbiAgLS1wYWRkaW5nLWJvdHRvbTogMDtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuXHJcbiAgLy8gQW5pbWF0ZWQgYmFja2dyb3VuZFxyXG4gICY6OmJlZm9yZSB7XHJcbiAgICBjb250ZW50OiAnJztcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHRvcDogLTUwJTtcclxuICAgIGxlZnQ6IC01MCU7XHJcbiAgICB3aWR0aDogMjAwJTtcclxuICAgIGhlaWdodDogMjAwJTtcclxuICAgIGJhY2tncm91bmQ6IHJhZGlhbC1ncmFkaWVudChjaXJjbGUsIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCkgMXB4LCB0cmFuc3BhcmVudCAxcHgpO1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiA1MHB4IDUwcHg7XHJcbiAgICBhbmltYXRpb246IG1vdmVCYWNrZ3JvdW5kIDIwcyBsaW5lYXIgaW5maW5pdGU7XHJcbiAgICB6LWluZGV4OiAwO1xyXG4gIH1cclxufVxyXG5cclxuQGtleWZyYW1lcyBtb3ZlQmFja2dyb3VuZCB7XHJcbiAgMCUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgMCk7XHJcbiAgfVxyXG4gIDEwMCUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoNTBweCwgNTBweCk7XHJcbiAgfVxyXG59XHJcblxyXG4uc2V0dGluZ3MtY29udGVudCB7XHJcbiAgLS1iYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcclxuICAtLXBhZGRpbmc6IDA7XHJcbn1cclxuXHJcbi5jb250ZW50LWNvbnRhaW5lciB7XHJcbiAgcGFkZGluZzogMDtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgei1pbmRleDogMTtcclxuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xyXG59XHJcblxyXG4uaGVhZGVyLWltYWdlIHtcclxuICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgbWFyZ2luOiAxNnB4IGF1dG87XHJcbiAgcGFkZGluZzogMTZweDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTIpO1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgei1pbmRleDogMTtcclxuICBib3JkZXItcmFkaXVzOiAyMHB4O1xyXG4gIGJveC1zaGFkb3c6IDAgOHB4IDI0cHggcmdiYSgwLCAyMjEsIDI1NSwgMC4xNSk7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgwLCAyMjEsIDI1NSwgMC4yKTtcclxuICBtYXJnaW4tbGVmdDogMTJweDtcclxuICBtYXJnaW4tcmlnaHQ6IDEycHg7XHJcbiAgbWF4LXdpZHRoOiAyODBweDtcclxuICBtYXJnaW4tbGVmdDogYXV0bztcclxuICBtYXJnaW4tcmlnaHQ6IGF1dG87XHJcbiAgXHJcbiAgaW1nIHtcclxuICAgIG1heC13aWR0aDogMTAwJTtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgbWF4LWhlaWdodDogMjAwcHg7XHJcbiAgICBoZWlnaHQ6IGF1dG87XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDAsIDAsIDAsIDAuMSk7XHJcbiAgICBib3JkZXI6IG5vbmU7XHJcbiAgICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBjdWJpYy1iZXppZXIoMC4zNCwgMS41NiwgMC42NCwgMSk7XHJcblxyXG4gICAgJjpob3ZlciB7XHJcbiAgICAgIHRyYW5zZm9ybTogc2NhbGUoMS4wMyk7XHJcbiAgICAgIGJveC1zaGFkb3c6IDAgOHB4IDIwcHggcmdiYSgwLCAyMjEsIDI1NSwgMC4yKTtcclxuICAgIH1cclxuICB9XHJcbn1cclxuXHJcbi5zZWN0aW9uIHtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTgpO1xyXG4gIG1hcmdpbjogMTJweCAxMnB4O1xyXG4gIHBhZGRpbmc6IDE4cHg7XHJcbiAgYm9yZGVyLXJhZGl1czogMThweDtcclxuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDAsIDIyMSwgMjU1LCAwLjIpO1xyXG4gIGJveC1zaGFkb3c6IDAgOHB4IDI0cHggcmdiYSgwLCAyMjEsIDI1NSwgMC4xNSk7XHJcbiAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDEwcHgpO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjRzIGN1YmljLWJlemllcigwLjM0LCAxLjU2LCAwLjY0LCAxKTtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgei1pbmRleDogMTtcclxuXHJcbiAgJjpmaXJzdC1jaGlsZCB7XHJcbiAgICBtYXJnaW4tdG9wOiAxMnB4O1xyXG4gIH1cclxuXHJcbiAgJi5sb2dvdXQtc2VjdGlvbiB7XHJcbiAgICBtYXJnaW46IDI0cHggMTJweCAyMHB4IDEycHg7XHJcbiAgfVxyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIGJveC1zaGFkb3c6IDAgMTJweCAzMnB4IHJnYmEoMCwgMjIxLCAyNTUsIDAuMjUpO1xyXG4gICAgYm9yZGVyLWNvbG9yOiByZ2JhKDAsIDIyMSwgMjU1LCAwLjQpO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0zcHgpO1xyXG4gIH1cclxufVxyXG5cclxuLnNlY3Rpb24taGVhZGVyIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZ2FwOiAxMnB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDE4cHg7XHJcbiAgcGFkZGluZy1ib3R0b206IDE0cHg7XHJcbiAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkIHJnYmEoMTUsIDEyMSwgNTYsIDAuMik7XHJcbiAgbWluLXdpZHRoOiAwO1xyXG5cclxuICBpb24taWNvbiB7XHJcbiAgICBmb250LXNpemU6IDI2cHg7XHJcbiAgICBjb2xvcjogIzBmNzkzODtcclxuICAgIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XHJcbiAgfVxyXG5cclxuICBoMyB7XHJcbiAgICBmb250LXNpemU6IDE1cHg7XHJcbiAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgY29sb3I6ICMwZDVhMmY7XHJcbiAgICBtYXJnaW46IDA7XHJcbiAgICBsZXR0ZXItc3BhY2luZzogMC4zcHg7XHJcbiAgICBtaW4td2lkdGg6IDA7XHJcbiAgfVxyXG59XHJcblxyXG4ucHJvZmlsZS1jYXJkIHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDAsIDUwLCA4MCwgMC4zKSwgcmdiYSgwLCAxMDAsIDE1MCwgMC4zKSk7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgwLCAyMjEsIDI1NSwgMC4yKTtcclxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gIHBhZGRpbmc6IDE0cHg7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTBweCk7XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgcmdiYSgwLCA1MCwgODAsIDAuNCksIHJnYmEoMCwgMTAwLCAxNTAsIDAuNCkpO1xyXG4gICAgYm9yZGVyLWNvbG9yOiByZ2JhKDAsIDIyMSwgMjU1LCAwLjQpO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xyXG4gICAgYm94LXNoYWRvdzogMCA4cHggMjBweCByZ2JhKDAsIDIyMSwgMjU1LCAwLjE1KTtcclxuICB9XHJcbn1cclxuXHJcbi5wcm9maWxlLWluZm8ge1xyXG4gIGZsZXg6IDE7XHJcblxyXG4gIGg0IHtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgICBjb2xvcjogIzBkNWEyZjtcclxuICAgIG1hcmdpbjogMCAwIDRweCAwO1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMnB4O1xyXG4gIH1cclxuXHJcbiAgcCB7XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbiAgICBjb2xvcjogIzU1NTtcclxuICAgIG1hcmdpbjogMnB4IDA7XHJcblxyXG4gICAgJi5waG9uZSB7XHJcbiAgICAgIGNvbG9yOiAjNjY2O1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLm5hbWUtZGlzcGxheSB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogOHB4O1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICBwYWRkaW5nOiA0cHg7XHJcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xyXG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQgMC4ycyBlYXNlO1xyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMCwgMjIxLCAyNTUsIDAuMDUpO1xyXG4gIH1cclxuXHJcbiAgaDQge1xyXG4gICAgZm9udC1zaXplOiAxNHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICAgIGNvbG9yOiAjMGQ1YTJmO1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gICAgbGV0dGVyLXNwYWNpbmc6IDAuMnB4O1xyXG4gIH1cclxuXHJcbiAgLmVkaXQtaWNvbiB7XHJcbiAgICBmb250LXNpemU6IDE2cHg7XHJcbiAgICBjb2xvcjogIzBmNzkzODtcclxuICAgIG9wYWNpdHk6IDAuNztcclxuICB9XHJcbn1cclxuXHJcbi5uYW1lLWVkaXQge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICBnYXA6IDhweDtcclxuXHJcbiAgaW9uLWlucHV0IHtcclxuICAgIC0tcGFkZGluZy1zdGFydDogMTBweDtcclxuICAgIC0tcGFkZGluZy1lbmQ6IDEwcHg7XHJcbiAgICAtLXBhZGRpbmctdG9wOiA4cHg7XHJcbiAgICAtLXBhZGRpbmctYm90dG9tOiA4cHg7XHJcbiAgfVxyXG5cclxuICAuZWRpdC1hY3Rpb25zIHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBnYXA6IDhweDtcclxuXHJcbiAgICBpb24tYnV0dG9uIHtcclxuICAgICAgLS1wYWRkaW5nLXN0YXJ0OiAwO1xyXG4gICAgICAtLXBhZGRpbmctZW5kOiAwO1xyXG4gICAgICBmbGV4OiAxO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuLnNldHRpbmdzLWl0ZW0ge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgcGFkZGluZzogMTRweCAwO1xyXG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCByZ2JhKDAsIDIyMSwgMjU1LCAwLjEpO1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kIDAuMnMgZWFzZTtcclxuXHJcbiAgJjpsYXN0LWNoaWxkIHtcclxuICAgIGJvcmRlci1ib3R0b206IG5vbmU7XHJcbiAgICBwYWRkaW5nLWJvdHRvbTogMDtcclxuICB9XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgwLCAyMjEsIDI1NSwgMC4wNSk7XHJcbiAgICBib3JkZXItcmFkaXVzOiA0cHg7XHJcbiAgICBwYWRkaW5nOiAxNHB4IDhweDtcclxuICAgIG1hcmdpbjogMCAtOHB4O1xyXG4gIH1cclxufVxyXG5cclxuLml0ZW0taW5mbyB7XHJcbiAgZmxleDogMTtcclxufVxyXG5cclxuLml0ZW0tdGl0bGUge1xyXG4gIGZvbnQtc2l6ZTogMTRweDtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIGNvbG9yOiAjMGQ1YTJmO1xyXG4gIG1hcmdpbjogMDtcclxuICBsZXR0ZXItc3BhY2luZzogMC4ycHg7XHJcbn1cclxuXHJcbi5pdGVtLWRlc2NyaXB0aW9uIHtcclxuICBmb250LXNpemU6IDEycHg7XHJcbiAgY29sb3I6ICM4ODg7XHJcbiAgbWFyZ2luOiA0cHggMCAwIDA7XHJcbiAgZm9udC13ZWlnaHQ6IDUwMDtcclxufVxyXG5cclxuLy8gQ3VzdG9tIFRvZ2dsZSBTd2l0Y2hcclxuLnRvZ2dsZS13cmFwcGVyIHtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgd2lkdGg6IDQ4cHg7XHJcbiAgaGVpZ2h0OiAyOHB4O1xyXG4gIG1hcmdpbi1sZWZ0OiBhdXRvO1xyXG59XHJcblxyXG4udG9nZ2xlLWlucHV0IHtcclxuICBkaXNwbGF5OiBub25lO1xyXG59XHJcblxyXG4udG9nZ2xlLXRyYWNrIHtcclxuICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgdG9wOiAwO1xyXG4gIGxlZnQ6IDA7XHJcbiAgcmlnaHQ6IDA7XHJcbiAgYm90dG9tOiAwO1xyXG4gIGJhY2tncm91bmQ6ICNkZGQ7XHJcbiAgYm9yZGVyLXJhZGl1czogMTRweDtcclxuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kIDAuM3MgZWFzZTtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcclxufVxyXG5cclxuLnRvZ2dsZS10aHVtYiB7XHJcbiAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gIHRvcDogMnB4O1xyXG4gIGxlZnQ6IDJweDtcclxuICB3aWR0aDogMjRweDtcclxuICBoZWlnaHQ6IDI0cHg7XHJcbiAgYmFja2dyb3VuZDogI2ZmZjtcclxuICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgdHJhbnNpdGlvbjogbGVmdCAwLjNzIGVhc2U7XHJcbiAgYm94LXNoYWRvdzogMCAycHggNHB4IHJnYmEoMCwgMCwgMCwgMC4yKTtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbn1cclxuXHJcbi50b2dnbGUtaW5wdXQ6Y2hlY2tlZCArIC50b2dnbGUtdHJhY2sge1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwZjc5MzggMCUsICMxYTlhNGQgMTAwJSk7XHJcbiAgYm9yZGVyLWNvbG9yOiAjMGY3OTM4O1xyXG59XHJcblxyXG4udG9nZ2xlLWlucHV0OmNoZWNrZWQgfiAudG9nZ2xlLXRodW1iIHtcclxuICBsZWZ0OiAyMnB4O1xyXG59XHJcblxyXG4ubGFuZ3VhZ2Utc2VsZWN0b3Ige1xyXG4gIG1hcmdpbi10b3A6IDE2cHg7XHJcbiAgcGFkZGluZy10b3A6IDE2cHg7XHJcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHJnYmEoMCwgMjIxLCAyNTUsIDAuMSk7XHJcbn1cclxuXHJcbi5sYW5ndWFnZS1vcHRpb25zIHtcclxuICBkaXNwbGF5OiBncmlkO1xyXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyO1xyXG4gIGdhcDogMTBweDtcclxuICBtYXJnaW4tdG9wOiAxMHB4O1xyXG59XHJcblxyXG4ubGFuZ3VhZ2UtYnRuIHtcclxuICBwYWRkaW5nOiAxMHB4IDEycHg7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgwLCAyMjEsIDI1NSwgMC4xNSk7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICBmb250LXNpemU6IDEzcHg7XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBjb2xvcjogIzU1NTtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcclxuICBiYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTBweCk7XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgYm9yZGVyLWNvbG9yOiByZ2JhKDAsIDIyMSwgMjU1LCAwLjMpO1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjcpO1xyXG4gICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDAsIDIyMSwgMjU1LCAwLjEpO1xyXG4gIH1cclxuXHJcbiAgJi5hY3RpdmUge1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzBmNzkzOCAwJSwgIzFhOWE0ZCAxMDAlKTtcclxuICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjMGY3OTM4O1xyXG4gICAgYm94LXNoYWRvdzogMCA2cHggMTZweCByZ2JhKDE1LCAxMjEsIDU2LCAwLjIpO1xyXG4gIH1cclxufVxyXG5cclxuLm1lbnUtaXRlbSB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBwYWRkaW5nOiAxNHB4IDA7XHJcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIHJnYmEoMCwgMjIxLCAyNTUsIDAuMSk7XHJcbiAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjJzIGVhc2U7XHJcblxyXG4gICY6bGFzdC1jaGlsZCB7XHJcbiAgICBib3JkZXItYm90dG9tOiBub25lO1xyXG4gIH1cclxuXHJcbiAgJjpob3ZlciB7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDAsIDIyMSwgMjU1LCAwLjA1KTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDRweDtcclxuICAgIHBhZGRpbmc6IDE0cHggOHB4O1xyXG4gICAgbWFyZ2luOiAwIC04cHg7XHJcbiAgfVxyXG59XHJcblxyXG4uaXRlbS1sZWZ0IHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZ2FwOiAxMnB4O1xyXG4gIGZsZXg6IDE7XHJcbiAgbWluLXdpZHRoOiAwO1xyXG5cclxuICBpb24taWNvbiB7XHJcbiAgICBmb250LXNpemU6IDI0cHg7XHJcbiAgICBjb2xvcjogIzBmNzkzODtcclxuICAgIG1pbi13aWR0aDogMjhweDtcclxuICAgIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XHJcbiAgfVxyXG5cclxuICBwIHtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICBjb2xvcjogIzBkNWEyZjtcclxuICAgIG1hcmdpbjogMDtcclxuICAgIGxldHRlci1zcGFjaW5nOiAwLjJweDtcclxuICAgIGxpbmUtaGVpZ2h0OiAxLjU7XHJcbiAgfVxyXG59XHJcblxyXG4ubG9nb3V0LWJ0biB7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbiAgcGFkZGluZzogMTRweDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZGMzNTQ1IDAlLCAjZTc0YzNjIDEwMCUpO1xyXG4gIGJvcmRlcjogbm9uZTtcclxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIGNvbG9yOiAjZmZmO1xyXG4gIGZvbnQtc2l6ZTogMTRweDtcclxuICBmb250LXdlaWdodDogNzAwO1xyXG4gIGN1cnNvcjogcG9pbnRlcjtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgZ2FwOiAxMHB4O1xyXG4gIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMjIwLCA1MywgNjksIDAuMik7XHJcblxyXG4gIGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICB9XHJcblxyXG4gICY6aG92ZXIge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xyXG4gICAgYm94LXNoYWRvdzogMCA0cHggMTJweCByZ2JhKDIyMCwgNTMsIDY5LCAwLjMpO1xyXG4gIH1cclxuXHJcbiAgJjphY3RpdmUge1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApO1xyXG4gIH1cclxufVxyXG5cclxuQG1lZGlhIChtYXgtd2lkdGg6IDU3NnB4KSB7XHJcbiAgLnNlY3Rpb24ge1xyXG4gICAgbWFyZ2luOiAxMHB4IDE2cHg7XHJcbiAgICBwYWRkaW5nOiAxNHB4O1xyXG4gIH1cclxuXHJcbiAgLmhlYWRlci1pbWFnZSB7XHJcbiAgICBwYWRkaW5nOiAxMnB4IDE2cHg7XHJcblxyXG4gICAgaW1nIHtcclxuICAgICAgbWF4LWhlaWdodDogMjAwcHg7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAuc2VjdGlvbi1oZWFkZXIge1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMTJweDtcclxuICAgIHBhZGRpbmctYm90dG9tOiAxMHB4O1xyXG5cclxuICAgIGlvbi1pY29uIHtcclxuICAgICAgZm9udC1zaXplOiAyMHB4O1xyXG4gICAgfVxyXG5cclxuICAgIGgzIHtcclxuICAgICAgZm9udC1zaXplOiAxM3B4O1xyXG4gICAgICBmb250LXdlaWdodDogODAwO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLnByb2ZpbGUtY2FyZCB7XHJcbiAgICBwYWRkaW5nOiAxMnB4O1xyXG4gIH1cclxuXHJcbiAgLnByb2ZpbGUtaW5mbyB7XHJcbiAgICBoNCB7XHJcbiAgICAgIGZvbnQtc2l6ZTogMTNweDtcclxuICAgIH1cclxuXHJcbiAgICBwIHtcclxuICAgICAgZm9udC1zaXplOiAxMXB4O1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLml0ZW0tdGl0bGUge1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gIH1cclxuXHJcbiAgLml0ZW0tZGVzY3JpcHRpb24ge1xyXG4gICAgZm9udC1zaXplOiAxMXB4O1xyXG4gIH1cclxuXHJcbiAgLnRvZ2dsZS13cmFwcGVyIHtcclxuICAgIHdpZHRoOiA0NHB4O1xyXG4gICAgaGVpZ2h0OiAyNnB4O1xyXG4gIH1cclxuXHJcbiAgLnRvZ2dsZS10aHVtYiB7XHJcbiAgICB3aWR0aDogMjJweDtcclxuICAgIGhlaWdodDogMjJweDtcclxuICB9XHJcblxyXG4gIC50b2dnbGUtaW5wdXQ6Y2hlY2tlZCB+IC50b2dnbGUtdGh1bWIge1xyXG4gICAgbGVmdDogMjBweDtcclxuICB9XHJcblxyXG4gIC5sYW5ndWFnZS1idG4ge1xyXG4gICAgcGFkZGluZzogOHB4IDEwcHg7XHJcbiAgICBmb250LXNpemU6IDEycHg7XHJcbiAgfVxyXG5cclxuICAubG9nb3V0LWJ0biB7XHJcbiAgICBwYWRkaW5nOiAxMnB4O1xyXG4gICAgZm9udC1zaXplOiAxM3B4O1xyXG4gIH1cclxuXHJcbiAgLm1lbnUtaXRlbSB7XHJcbiAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcclxuICAgIGdhcDogMTBweDtcclxuICB9XHJcblxyXG4gIC5pdGVtLWxlZnQge1xyXG4gICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XHJcbiAgfVxyXG5cclxuICAubWVudS1pdGVtID4gaW9uLWljb246bGFzdC1jaGlsZCB7XHJcbiAgICBtYXJnaW4tdG9wOiAycHg7XHJcbiAgICBmbGV4LXNocmluazogMDtcclxuICB9XHJcbn1cclxuXHJcbkBtZWRpYSAobWluLXdpZHRoOiA1NzdweCkgYW5kIChtYXgtd2lkdGg6IDc2OHB4KSB7XHJcbiAgLmNvbnRlbnQtY29udGFpbmVyIHtcclxuICAgIG1heC13aWR0aDogNjAwcHg7XHJcbiAgICBtYXJnaW46IDAgYXV0bztcclxuICB9XHJcblxyXG4gIC5sYW5ndWFnZS1vcHRpb25zIHtcclxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIDFmcjtcclxuICB9XHJcbn1cclxuXHJcbkBtZWRpYSAobWluLXdpZHRoOiA3NjlweCkge1xyXG4gIC5jb250ZW50LWNvbnRhaW5lciB7XHJcbiAgICBtYXgtd2lkdGg6IDgwMHB4O1xyXG4gICAgbWFyZ2luOiAwIGF1dG87XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gIH1cclxuXHJcbiAgLnNlY3Rpb24ge1xyXG4gICAgbWFyZ2luOiAxNnB4IDA7XHJcbiAgICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgI2UwZTBlMDtcclxuICB9XHJcblxyXG4gIC5sYW5ndWFnZS1vcHRpb25zIHtcclxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIDFmciAxZnI7XHJcbiAgfVxyXG5cclxuICAubG9nb3V0LWJ0biB7XHJcbiAgICBtYXgtd2lkdGg6IDMwMHB4O1xyXG4gIH1cclxufVxyXG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_app_pages_settings_settings_module_ts.js.map