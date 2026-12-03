System.register(["jimu-core","jimu-ui","jimu-ui/basic/color-picker","jimu-ui/advanced/setting-components","jimu-ui/advanced/data-source-selector"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_basic_color_picker__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_basic_color_picker__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui_basic_color_picker__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "jimu-core":
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ }),

/***/ "jimu-ui":
/*!**************************!*\
  !*** external "jimu-ui" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui__;

/***/ }),

/***/ "jimu-ui/advanced/data-source-selector":
/*!********************************************************!*\
  !*** external "jimu-ui/advanced/data-source-selector" ***!
  \********************************************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_data_source_selector__;

/***/ }),

/***/ "jimu-ui/advanced/setting-components":
/*!******************************************************!*\
  !*** external "jimu-ui/advanced/setting-components" ***!
  \******************************************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__;

/***/ }),

/***/ "jimu-ui/basic/color-picker":
/*!*********************************************!*\
  !*** external "jimu-ui/basic/color-picker" ***!
  \*********************************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui_basic_color_picker__;

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other entry modules.
(() => {
/*!******************************************!*\
  !*** ./jimu-core/lib/set-public-path.ts ***!
  \******************************************/
/**
 * Webpack will replace __webpack_public_path__ with __webpack_require__.p to set the public path dynamically.
 * The reason why we can't set the publicPath in webpack config is: we change the publicPath when download.
 * */
__webpack_require__.p = window.jimuConfig.baseUrl;

})();

// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!***********************************************************************************************!*\
  !*** ./your-extensions/widgets/catalogo-camadas-dinamico-editavel-v2/src/setting/setting.tsx ***!
  \***********************************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (/* binding */ Setting)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_ui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-ui */ "jimu-ui");
/* harmony import */ var jimu_ui_basic_color_picker__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-ui/basic/color-picker */ "jimu-ui/basic/color-picker");
/* harmony import */ var jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! jimu-ui/advanced/setting-components */ "jimu-ui/advanced/setting-components");
/* harmony import */ var jimu_ui_advanced_data_source_selector__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! jimu-ui/advanced/data-source-selector */ "jimu-ui/advanced/data-source-selector");





const SUPPORTED_TYPES = jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable.from([jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceTypes.FeatureLayer]);
function Setting(props) {
    var _a;
    const cfg = props.config || {};
    const atualizarConfig = (campo, valor) => {
        const configAtual = props.config || jimu_core__WEBPACK_IMPORTED_MODULE_0__.Immutable.from({});
        props.onSettingChange({
            id: props.id,
            config: configAtual.set ? configAtual.set(campo, valor) : Object.assign(Object.assign({}, configAtual), { [campo]: valor })
        });
    };
    const onDataSourceChange = (useDataSources) => {
        props.onSettingChange({
            id: props.id,
            useDataSources: useDataSources
        });
    };
    const onMapSelected = (useMapWidgetIds) => {
        props.onSettingChange({
            id: props.id,
            useMapWidgetIds: useMapWidgetIds
        });
    };
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", null,
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingSection, { title: "Tabela do Cat\u00E1logo" },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingRow, null,
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_data_source_selector__WEBPACK_IMPORTED_MODULE_4__.DataSourceSelector, { mustUseDataSource: true, types: SUPPORTED_TYPES, useDataSources: props.useDataSources, onChange: onDataSourceChange, widgetId: props.id })),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingRow, { label: "Recolher Grupos" },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Switch, { checked: !!cfg.startCollapsed, onChange: (e, checked) => { var _a; return atualizarConfig('startCollapsed', typeof checked === 'boolean' ? checked : !!((_a = e === null || e === void 0 ? void 0 : e.target) === null || _a === void 0 ? void 0 : _a.checked)); } })),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingRow, { label: "Dar zoom ao adicionar" },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Switch, { checked: !!cfg.zoomOnAdd, onChange: (e, checked) => { var _a; return atualizarConfig('zoomOnAdd', typeof checked === 'boolean' ? checked : !!((_a = e === null || e === void 0 ? void 0 : e.target) === null || _a === void 0 ? void 0 : _a.checked)); } }))),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingSection, { title: "Mapa de Destino" },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingRow, null,
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.MapWidgetSelector, { useMapWidgetIds: props.useMapWidgetIds, onSelect: onMapSelected }))),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingSection, { title: "Apar\u00EAncia do Texto" },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingRow, { label: "Tipo de letra", flow: "wrap" },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Select, { size: "sm", value: cfg.fontFamily || 'inherit', onChange: (e) => atualizarConfig('fontFamily', e.target.value) },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Option, { value: "inherit" }, "Padr\u00E3o do Tema"),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Option, { value: "'Avenir Next', sans-serif" }, "Avenir Next"),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Option, { value: "Arial, sans-serif" }, "Arial"),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Option, { value: "'Segoe UI', sans-serif" }, "Segoe UI"),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Option, { value: "Roboto, sans-serif" }, "Roboto"),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Option, { value: "Verdana, sans-serif" }, "Verdana"),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Option, { value: "Georgia, serif" }, "Georgia"),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Option, { value: "'Courier New', monospace" }, "Courier New"))),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingRow, { label: "Tamanho (px)" },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.NumericInput, { size: "sm", style: { width: 80 }, min: 9, max: 32, value: (_a = cfg.fontSize) !== null && _a !== void 0 ? _a : 13, onChange: (val) => atualizarConfig('fontSize', Number(val) || 13) })),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingRow, { label: "Cor do texto" },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 6 } },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_basic_color_picker__WEBPACK_IMPORTED_MODULE_2__.ColorPicker, { color: cfg.fontColor || undefined, onChange: (color) => atualizarConfig('fontColor', color) }),
                    cfg.fontColor && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Button, { size: "sm", type: "tertiary", title: "Voltar para cor padr\u00E3o do tema", onClick: () => atualizarConfig('fontColor', '') }, "Padr\u00E3o")))),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingRow, { label: "Fundo do t\u00EDtulo" },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 6 } },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_basic_color_picker__WEBPACK_IMPORTED_MODULE_2__.ColorPicker, { color: cfg.headerBgColor || undefined, onChange: (color) => atualizarConfig('headerBgColor', color) }),
                    cfg.headerBgColor && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Button, { size: "sm", type: "tertiary", title: "Seguir a paleta do tema", onClick: () => atualizarConfig('headerBgColor', '') }, "Padr\u00E3o")))),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingRow, { label: "Efeitos", flow: "wrap" },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { display: 'flex', gap: 4, flexWrap: 'wrap' } },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Button, { size: "sm", type: cfg.bold ? 'primary' : 'default', title: "Negrito", onClick: () => atualizarConfig('bold', !cfg.bold) },
                        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("b", null, "B")),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Button, { size: "sm", type: cfg.italic ? 'primary' : 'default', title: "It\u00E1lico", onClick: () => atualizarConfig('italic', !cfg.italic) },
                        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("i", null, "I")),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Button, { size: "sm", type: cfg.underline ? 'primary' : 'default', title: "Sublinhado", onClick: () => atualizarConfig('underline', !cfg.underline) },
                        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("u", null, "U")),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Button, { size: "sm", type: cfg.uppercase ? 'primary' : 'default', title: "Tudo em mai\u00FAsculas", onClick: () => atualizarConfig('uppercase', !cfg.uppercase) }, "AA"),
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Button, { size: "sm", type: cfg.textShadow ? 'primary' : 'default', title: "Sombra no texto", onClick: () => atualizarConfig('textShadow', !cfg.textShadow) }, "Sombra"))),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_3__.SettingRow, { label: "Cor da sombra" },
                jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 6 } },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui_basic_color_picker__WEBPACK_IMPORTED_MODULE_2__.ColorPicker, { color: cfg.shadowColor || '#000000', onChange: (color) => atualizarConfig('shadowColor', color) }),
                    cfg.shadowColor && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_1__.Button, { size: "sm", type: "tertiary", title: "Voltar para sombra padr\u00E3o", onClick: () => atualizarConfig('shadowColor', '') }, "Padr\u00E3o")))))));
}
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9jYXRhbG9nby1jYW1hZGFzLWRpbmFtaWNvLWVkaXRhdmVsLXYyL2Rpc3Qvc2V0dGluZy9zZXR0aW5nLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBOzs7Ozs7Ozs7OztBQ0FBOzs7Ozs7Ozs7OztBQ0FBOzs7Ozs7Ozs7OztBQ0FBOzs7Ozs7Ozs7OztBQ0FBOzs7Ozs7VUNBQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOzs7OztXQ3RCQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLHlDQUF5Qyx3Q0FBd0M7V0FDakY7V0FDQTtXQUNBOzs7OztXQ1BBOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RDs7Ozs7V0NOQTs7Ozs7Ozs7OztBQ0FBOzs7S0FHSztBQUNMLHFCQUF1QixHQUFHLE1BQU0sQ0FBQyxVQUFVLENBQUMsT0FBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNKMEI7QUFFTjtBQUNkO0FBQzJDO0FBQ3pCO0FBRTNFLE1BQU0sZUFBZSxHQUFHLGdEQUFTLENBQUMsSUFBSSxDQUFDLENBQUMsc0RBQWUsQ0FBQyxZQUFZLENBQUMsQ0FBQyxDQUFDO0FBRXhELFNBQVMsT0FBTyxDQUFDLEtBQWlDOztJQUMvRCxNQUFNLEdBQUcsR0FBRyxLQUFLLENBQUMsTUFBTSxJQUFJLEVBQUUsQ0FBQztJQUUvQixNQUFNLGVBQWUsR0FBRyxDQUFDLEtBQWEsRUFBRSxLQUFVLEVBQUUsRUFBRTtRQUNwRCxNQUFNLFdBQVcsR0FBRyxLQUFLLENBQUMsTUFBTSxJQUFJLGdEQUFTLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQ3ZELEtBQUssQ0FBQyxlQUFlLENBQUM7WUFDcEIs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RUFBRSxHQUFHLEVBQUUsQ0FBQyxlQUFlLENBQUMsWUFBWSxFQUFFLENBQUMsR0FBRyxDQUFDLFVBQVUsQ0FBQyxhQUd0RCxDQUNMLENBQ0s7WUFDYiwyREFBQywyRUFBVSxJQUFDLEtBQUssRUFBQyxlQUFlO2dCQUMvQixvRUFBSyxLQUFLLEVBQUUsRUFBRSxPQUFPLEVBQUUsTUFBTSxFQUFFLFVBQVUsRUFBRSxRQUFRLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRTtvQkFDM0QsMkRBQUMsbUVBQVcsSUFDVixLQUFLLEVBQUUsR0FBRyxDQUFDLFdBQVcsSUFBSSxTQUFTLEVBQ25DLFFBQVEsRUFBRSxDQUFDLEtBQWEsRUFBRSxFQUFFLENBQUMsZUFBZSxDQUFDLGFBQWEsRUFBRSxLQUFLLENBQUMsR0FDbEU7b0JBQ0QsR0FBRyxDQUFDLFdBQVcsSUFBSSxDQUNsQiwyREFBQywyQ0FBTSxJQUNMLElBQUksRUFBQyxJQUFJLEVBQ1QsSUFBSSxFQUFDLFVBQVUsRUFDZixLQUFLLEVBQUMsZ0NBQTJCLEVBQ2pDLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQyxlQUFlLENBQUMsYUFBYSxFQUFFLEVBQUUsQ0FBQyxrQkFHMUMsQ0FDVixDQUNHLENBQ0ssQ0FDRSxDQUNiLENBQ1AsQ0FBQztBQUNKLENBQUM7QUFDTyxTQUFTLDJCQUEyQixDQUFDLEdBQUcsSUFBSSxxQkFBdUIsR0FBRyxHQUFHLEVBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXVpXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXVpL2FkdmFuY2VkL2RhdGEtc291cmNlLXNlbGVjdG9yXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXVpL2FkdmFuY2VkL3NldHRpbmctY29tcG9uZW50c1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS11aS9iYXNpYy9jb2xvci1waWNrZXJcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2NhdGFsb2dvLWNhbWFkYXMtZGluYW1pY28tZWRpdGF2ZWwtdjIvc3JjL3NldHRpbmcvc2V0dGluZy50c3giXSwic291cmNlc0NvbnRlbnQiOlsibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X3VpX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfdWlfYWR2YW5jZWRfZGF0YV9zb3VyY2Vfc2VsZWN0b3JfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV91aV9hZHZhbmNlZF9zZXR0aW5nX2NvbXBvbmVudHNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV91aV9iYXNpY19jb2xvcl9waWNrZXJfXzsiLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCJpbXBvcnQgeyBSZWFjdCwgSW1tdXRhYmxlLCBEYXRhU291cmNlVHlwZXMsIFVzZURhdGFTb3VyY2UgfSBmcm9tICdqaW11LWNvcmUnO1xyXG5pbXBvcnQgeyBBbGxXaWRnZXRTZXR0aW5nUHJvcHMgfSBmcm9tICdqaW11LWZvci1idWlsZGVyJztcclxuaW1wb3J0IHsgU2VsZWN0LCBPcHRpb24sIE51bWVyaWNJbnB1dCwgQnV0dG9uLCBTd2l0Y2ggfSBmcm9tICdqaW11LXVpJztcclxuaW1wb3J0IHsgQ29sb3JQaWNrZXIgfSBmcm9tICdqaW11LXVpL2Jhc2ljL2NvbG9yLXBpY2tlcic7XHJcbmltcG9ydCB7IE1hcFdpZGdldFNlbGVjdG9yLCBTZXR0aW5nU2VjdGlvbiwgU2V0dGluZ1JvdyB9IGZyb20gJ2ppbXUtdWkvYWR2YW5jZWQvc2V0dGluZy1jb21wb25lbnRzJztcclxuaW1wb3J0IHsgRGF0YVNvdXJjZVNlbGVjdG9yIH0gZnJvbSAnamltdS11aS9hZHZhbmNlZC9kYXRhLXNvdXJjZS1zZWxlY3Rvcic7XHJcblxyXG5jb25zdCBTVVBQT1JURURfVFlQRVMgPSBJbW11dGFibGUuZnJvbShbRGF0YVNvdXJjZVR5cGVzLkZlYXR1cmVMYXllcl0pO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gU2V0dGluZyhwcm9wczogQWxsV2lkZ2V0U2V0dGluZ1Byb3BzPGFueT4pIHtcclxuICBjb25zdCBjZmcgPSBwcm9wcy5jb25maWcgfHwge307XHJcblxyXG4gIGNvbnN0IGF0dWFsaXphckNvbmZpZyA9IChjYW1wbzogc3RyaW5nLCB2YWxvcjogYW55KSA9PiB7XHJcbiAgICBjb25zdCBjb25maWdBdHVhbCA9IHByb3BzLmNvbmZpZyB8fCBJbW11dGFibGUuZnJvbSh7fSk7XHJcbiAgICBwcm9wcy5vblNldHRpbmdDaGFuZ2Uoe1xyXG4gICAgICBpZDogcHJvcHMuaWQsXHJcbiAgICAgIGNvbmZpZzogY29uZmlnQXR1YWwuc2V0ID8gY29uZmlnQXR1YWwuc2V0KGNhbXBvLCB2YWxvcikgOiB7IC4uLmNvbmZpZ0F0dWFsLCBbY2FtcG9dOiB2YWxvciB9XHJcbiAgICB9KTtcclxuICB9O1xyXG5cclxuICBjb25zdCBvbkRhdGFTb3VyY2VDaGFuZ2UgPSAodXNlRGF0YVNvdXJjZXM6IFVzZURhdGFTb3VyY2VbXSkgPT4ge1xyXG4gICAgcHJvcHMub25TZXR0aW5nQ2hhbmdlKHtcclxuICAgICAgaWQ6IHByb3BzLmlkLFxyXG4gICAgICB1c2VEYXRhU291cmNlczogdXNlRGF0YVNvdXJjZXNcclxuICAgIH0pO1xyXG4gIH07XHJcblxyXG4gIGNvbnN0IG9uTWFwU2VsZWN0ZWQgPSAodXNlTWFwV2lkZ2V0SWRzOiBzdHJpbmdbXSkgPT4ge1xyXG4gICAgcHJvcHMub25TZXR0aW5nQ2hhbmdlKHtcclxuICAgICAgaWQ6IHByb3BzLmlkLFxyXG4gICAgICB1c2VNYXBXaWRnZXRJZHM6IHVzZU1hcFdpZGdldElkc1xyXG4gICAgfSk7XHJcbiAgfTtcclxuXHJcbiAgcmV0dXJuIChcclxuICAgIDxkaXY+XHJcbiAgICAgIDxTZXR0aW5nU2VjdGlvbiB0aXRsZT1cIlRhYmVsYSBkbyBDYXTDoWxvZ29cIj5cclxuICAgICAgICA8U2V0dGluZ1Jvdz5cclxuICAgICAgICAgIDxEYXRhU291cmNlU2VsZWN0b3JcclxuICAgICAgICAgICAgbXVzdFVzZURhdGFTb3VyY2VcclxuICAgICAgICAgICAgdHlwZXM9e1NVUFBPUlRFRF9UWVBFU31cclxuICAgICAgICAgICAgdXNlRGF0YVNvdXJjZXM9e3Byb3BzLnVzZURhdGFTb3VyY2VzfVxyXG4gICAgICAgICAgICBvbkNoYW5nZT17b25EYXRhU291cmNlQ2hhbmdlfVxyXG4gICAgICAgICAgICB3aWRnZXRJZD17cHJvcHMuaWR9XHJcbiAgICAgICAgICAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuXHJcbiAgICAgICAgPFNldHRpbmdSb3cgbGFiZWw9XCJSZWNvbGhlciBHcnVwb3NcIj5cclxuICAgICAgICAgIDxTd2l0Y2hcclxuICAgICAgICAgICAgY2hlY2tlZD17ISFjZmcuc3RhcnRDb2xsYXBzZWR9XHJcbiAgICAgICAgICAgIG9uQ2hhbmdlPXsoZTogYW55LCBjaGVja2VkPzogYm9vbGVhbikgPT5cclxuICAgICAgICAgICAgICBhdHVhbGl6YXJDb25maWcoJ3N0YXJ0Q29sbGFwc2VkJywgdHlwZW9mIGNoZWNrZWQgPT09ICdib29sZWFuJyA/IGNoZWNrZWQgOiAhIWU/LnRhcmdldD8uY2hlY2tlZClcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcblxyXG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiRGFyIHpvb20gYW8gYWRpY2lvbmFyXCI+XHJcbiAgICAgICAgICA8U3dpdGNoXHJcbiAgICAgICAgICAgIGNoZWNrZWQ9eyEhY2ZnLnpvb21PbkFkZH1cclxuICAgICAgICAgICAgb25DaGFuZ2U9eyhlOiBhbnksIGNoZWNrZWQ/OiBib29sZWFuKSA9PlxyXG4gICAgICAgICAgICAgIGF0dWFsaXphckNvbmZpZygnem9vbU9uQWRkJywgdHlwZW9mIGNoZWNrZWQgPT09ICdib29sZWFuJyA/IGNoZWNrZWQgOiAhIWU/LnRhcmdldD8uY2hlY2tlZClcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcbiAgICAgIDwvU2V0dGluZ1NlY3Rpb24+XHJcblxyXG4gICAgICA8U2V0dGluZ1NlY3Rpb24gdGl0bGU9XCJNYXBhIGRlIERlc3Rpbm9cIj5cclxuICAgICAgICA8U2V0dGluZ1Jvdz5cclxuICAgICAgICAgIDxNYXBXaWRnZXRTZWxlY3RvclxyXG4gICAgICAgICAgICB1c2VNYXBXaWRnZXRJZHM9e3Byb3BzLnVzZU1hcFdpZGdldElkc31cclxuICAgICAgICAgICAgb25TZWxlY3Q9e29uTWFwU2VsZWN0ZWR9XHJcbiAgICAgICAgICAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cclxuXHJcbiAgICAgIDxTZXR0aW5nU2VjdGlvbiB0aXRsZT1cIkFwYXLDqm5jaWEgZG8gVGV4dG9cIj5cclxuICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIlRpcG8gZGUgbGV0cmFcIiBmbG93PVwid3JhcFwiPlxyXG4gICAgICAgICAgPFNlbGVjdFxyXG4gICAgICAgICAgICBzaXplPVwic21cIlxyXG4gICAgICAgICAgICB2YWx1ZT17Y2ZnLmZvbnRGYW1pbHkgfHwgJ2luaGVyaXQnfVxyXG4gICAgICAgICAgICBvbkNoYW5nZT17KGU6IGFueSkgPT4gYXR1YWxpemFyQ29uZmlnKCdmb250RmFtaWx5JywgZS50YXJnZXQudmFsdWUpfVxyXG4gICAgICAgICAgPlxyXG4gICAgICAgICAgICA8T3B0aW9uIHZhbHVlPVwiaW5oZXJpdFwiPlBhZHLDo28gZG8gVGVtYTwvT3B0aW9uPlxyXG4gICAgICAgICAgICA8T3B0aW9uIHZhbHVlPVwiJ0F2ZW5pciBOZXh0Jywgc2Fucy1zZXJpZlwiPkF2ZW5pciBOZXh0PC9PcHRpb24+XHJcbiAgICAgICAgICAgIDxPcHRpb24gdmFsdWU9XCJBcmlhbCwgc2Fucy1zZXJpZlwiPkFyaWFsPC9PcHRpb24+XHJcbiAgICAgICAgICAgIDxPcHRpb24gdmFsdWU9XCInU2Vnb2UgVUknLCBzYW5zLXNlcmlmXCI+U2Vnb2UgVUk8L09wdGlvbj5cclxuICAgICAgICAgICAgPE9wdGlvbiB2YWx1ZT1cIlJvYm90bywgc2Fucy1zZXJpZlwiPlJvYm90bzwvT3B0aW9uPlxyXG4gICAgICAgICAgICA8T3B0aW9uIHZhbHVlPVwiVmVyZGFuYSwgc2Fucy1zZXJpZlwiPlZlcmRhbmE8L09wdGlvbj5cclxuICAgICAgICAgICAgPE9wdGlvbiB2YWx1ZT1cIkdlb3JnaWEsIHNlcmlmXCI+R2VvcmdpYTwvT3B0aW9uPlxyXG4gICAgICAgICAgICA8T3B0aW9uIHZhbHVlPVwiJ0NvdXJpZXIgTmV3JywgbW9ub3NwYWNlXCI+Q291cmllciBOZXc8L09wdGlvbj5cclxuICAgICAgICAgIDwvU2VsZWN0PlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuXHJcbiAgICAgICAgPFNldHRpbmdSb3cgbGFiZWw9XCJUYW1hbmhvIChweClcIj5cclxuICAgICAgICAgIDxOdW1lcmljSW5wdXRcclxuICAgICAgICAgICAgc2l6ZT1cInNtXCJcclxuICAgICAgICAgICAgc3R5bGU9e3sgd2lkdGg6IDgwIH19XHJcbiAgICAgICAgICAgIG1pbj17OX1cclxuICAgICAgICAgICAgbWF4PXszMn1cclxuICAgICAgICAgICAgdmFsdWU9e2NmZy5mb250U2l6ZSA/PyAxM31cclxuICAgICAgICAgICAgb25DaGFuZ2U9eyh2YWw6IG51bWJlcikgPT4gYXR1YWxpemFyQ29uZmlnKCdmb250U2l6ZScsIE51bWJlcih2YWwpIHx8IDEzKX1cclxuICAgICAgICAgIC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG5cclxuICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIkNvciBkbyB0ZXh0b1wiPlxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGFsaWduSXRlbXM6ICdjZW50ZXInLCBnYXA6IDYgfX0+XHJcbiAgICAgICAgICAgIDxDb2xvclBpY2tlclxyXG4gICAgICAgICAgICAgIGNvbG9yPXtjZmcuZm9udENvbG9yIHx8IHVuZGVmaW5lZH1cclxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGNvbG9yOiBzdHJpbmcpID0+IGF0dWFsaXphckNvbmZpZygnZm9udENvbG9yJywgY29sb3IpfVxyXG4gICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICB7Y2ZnLmZvbnRDb2xvciAmJiAoXHJcbiAgICAgICAgICAgICAgPEJ1dHRvblxyXG4gICAgICAgICAgICAgICAgc2l6ZT1cInNtXCJcclxuICAgICAgICAgICAgICAgIHR5cGU9XCJ0ZXJ0aWFyeVwiXHJcbiAgICAgICAgICAgICAgICB0aXRsZT1cIlZvbHRhciBwYXJhIGNvciBwYWRyw6NvIGRvIHRlbWFcIlxyXG4gICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gYXR1YWxpemFyQ29uZmlnKCdmb250Q29sb3InLCAnJyl9XHJcbiAgICAgICAgICAgICAgPlxyXG4gICAgICAgICAgICAgICAgUGFkcsOjb1xyXG4gICAgICAgICAgICAgIDwvQnV0dG9uPlxyXG4gICAgICAgICAgICApfVxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG5cclxuICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIkZ1bmRvIGRvIHTDrXR1bG9cIj5cclxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiA2IH19PlxyXG4gICAgICAgICAgICA8Q29sb3JQaWNrZXJcclxuICAgICAgICAgICAgICBjb2xvcj17Y2ZnLmhlYWRlckJnQ29sb3IgfHwgdW5kZWZpbmVkfVxyXG4gICAgICAgICAgICAgIG9uQ2hhbmdlPXsoY29sb3I6IHN0cmluZykgPT4gYXR1YWxpemFyQ29uZmlnKCdoZWFkZXJCZ0NvbG9yJywgY29sb3IpfVxyXG4gICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICB7Y2ZnLmhlYWRlckJnQ29sb3IgJiYgKFxyXG4gICAgICAgICAgICAgIDxCdXR0b25cclxuICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXHJcbiAgICAgICAgICAgICAgICB0eXBlPVwidGVydGlhcnlcIlxyXG4gICAgICAgICAgICAgICAgdGl0bGU9XCJTZWd1aXIgYSBwYWxldGEgZG8gdGVtYVwiXHJcbiAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBhdHVhbGl6YXJDb25maWcoJ2hlYWRlckJnQ29sb3InLCAnJyl9XHJcbiAgICAgICAgICAgICAgPlxyXG4gICAgICAgICAgICAgICAgUGFkcsOjb1xyXG4gICAgICAgICAgICAgIDwvQnV0dG9uPlxyXG4gICAgICAgICAgICApfVxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG5cclxuICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIkVmZWl0b3NcIiBmbG93PVwid3JhcFwiPlxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNCwgZmxleFdyYXA6ICd3cmFwJyB9fT5cclxuICAgICAgICAgICAgPEJ1dHRvblxyXG4gICAgICAgICAgICAgIHNpemU9XCJzbVwiXHJcbiAgICAgICAgICAgICAgdHlwZT17Y2ZnLmJvbGQgPyAncHJpbWFyeScgOiAnZGVmYXVsdCd9XHJcbiAgICAgICAgICAgICAgdGl0bGU9XCJOZWdyaXRvXCJcclxuICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBhdHVhbGl6YXJDb25maWcoJ2JvbGQnLCAhY2ZnLmJvbGQpfVxyXG4gICAgICAgICAgICA+XHJcbiAgICAgICAgICAgICAgPGI+QjwvYj5cclxuICAgICAgICAgICAgPC9CdXR0b24+XHJcbiAgICAgICAgICAgIDxCdXR0b25cclxuICAgICAgICAgICAgICBzaXplPVwic21cIlxyXG4gICAgICAgICAgICAgIHR5cGU9e2NmZy5pdGFsaWMgPyAncHJpbWFyeScgOiAnZGVmYXVsdCd9XHJcbiAgICAgICAgICAgICAgdGl0bGU9XCJJdMOhbGljb1wiXHJcbiAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gYXR1YWxpemFyQ29uZmlnKCdpdGFsaWMnLCAhY2ZnLml0YWxpYyl9XHJcbiAgICAgICAgICAgID5cclxuICAgICAgICAgICAgICA8aT5JPC9pPlxyXG4gICAgICAgICAgICA8L0J1dHRvbj5cclxuICAgICAgICAgICAgPEJ1dHRvblxyXG4gICAgICAgICAgICAgIHNpemU9XCJzbVwiXHJcbiAgICAgICAgICAgICAgdHlwZT17Y2ZnLnVuZGVybGluZSA/ICdwcmltYXJ5JyA6ICdkZWZhdWx0J31cclxuICAgICAgICAgICAgICB0aXRsZT1cIlN1YmxpbmhhZG9cIlxyXG4gICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IGF0dWFsaXphckNvbmZpZygndW5kZXJsaW5lJywgIWNmZy51bmRlcmxpbmUpfVxyXG4gICAgICAgICAgICA+XHJcbiAgICAgICAgICAgICAgPHU+VTwvdT5cclxuICAgICAgICAgICAgPC9CdXR0b24+XHJcbiAgICAgICAgICAgIDxCdXR0b25cclxuICAgICAgICAgICAgICBzaXplPVwic21cIlxyXG4gICAgICAgICAgICAgIHR5cGU9e2NmZy51cHBlcmNhc2UgPyAncHJpbWFyeScgOiAnZGVmYXVsdCd9XHJcbiAgICAgICAgICAgICAgdGl0bGU9XCJUdWRvIGVtIG1hacO6c2N1bGFzXCJcclxuICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBhdHVhbGl6YXJDb25maWcoJ3VwcGVyY2FzZScsICFjZmcudXBwZXJjYXNlKX1cclxuICAgICAgICAgICAgPlxyXG4gICAgICAgICAgICAgIEFBXHJcbiAgICAgICAgICAgIDwvQnV0dG9uPlxyXG4gICAgICAgICAgICA8QnV0dG9uXHJcbiAgICAgICAgICAgICAgc2l6ZT1cInNtXCJcclxuICAgICAgICAgICAgICB0eXBlPXtjZmcudGV4dFNoYWRvdyA/ICdwcmltYXJ5JyA6ICdkZWZhdWx0J31cclxuICAgICAgICAgICAgICB0aXRsZT1cIlNvbWJyYSBubyB0ZXh0b1wiXHJcbiAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gYXR1YWxpemFyQ29uZmlnKCd0ZXh0U2hhZG93JywgIWNmZy50ZXh0U2hhZG93KX1cclxuICAgICAgICAgICAgPlxyXG4gICAgICAgICAgICAgIFNvbWJyYVxyXG4gICAgICAgICAgICA8L0J1dHRvbj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIkNvciBkYSBzb21icmFcIj5cclxuICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZGlzcGxheTogJ2ZsZXgnLCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZ2FwOiA2IH19PlxyXG4gICAgICAgICAgICA8Q29sb3JQaWNrZXJcclxuICAgICAgICAgICAgICBjb2xvcj17Y2ZnLnNoYWRvd0NvbG9yIHx8ICcjMDAwMDAwJ31cclxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGNvbG9yOiBzdHJpbmcpID0+IGF0dWFsaXphckNvbmZpZygnc2hhZG93Q29sb3InLCBjb2xvcil9XHJcbiAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgIHtjZmcuc2hhZG93Q29sb3IgJiYgKFxyXG4gICAgICAgICAgICAgIDxCdXR0b25cclxuICAgICAgICAgICAgICAgIHNpemU9XCJzbVwiXHJcbiAgICAgICAgICAgICAgICB0eXBlPVwidGVydGlhcnlcIlxyXG4gICAgICAgICAgICAgICAgdGl0bGU9XCJWb2x0YXIgcGFyYSBzb21icmEgcGFkcsOjb1wiXHJcbiAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiBhdHVhbGl6YXJDb25maWcoJ3NoYWRvd0NvbG9yJywgJycpfVxyXG4gICAgICAgICAgICAgID5cclxuICAgICAgICAgICAgICAgIFBhZHLDo29cclxuICAgICAgICAgICAgICA8L0J1dHRvbj5cclxuICAgICAgICAgICAgKX1cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cclxuICAgIDwvZGl2PlxyXG4gICk7XHJcbn1cbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9