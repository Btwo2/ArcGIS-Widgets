System.register(["jimu-core","jimu-theme","jimu-arcgis","jimu-ui","esri/layers/Layer","esri/portal/PortalItem"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_theme__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui__ = {};
	var __WEBPACK_EXTERNAL_MODULE__arcgis_core_layers_Layer__ = {};
	var __WEBPACK_EXTERNAL_MODULE__arcgis_core_portal_PortalItem__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_theme__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__arcgis_core_layers_Layer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__arcgis_core_portal_PortalItem__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_theme__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_arcgis__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE__arcgis_core_layers_Layer__[key] = module[key];
				});
			},
			function(module) {
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE__arcgis_core_portal_PortalItem__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./jimu-icons/svg/outlined/editor/plus.svg":
/*!*************************************************!*\
  !*** ./jimu-icons/svg/outlined/editor/plus.svg ***!
  \*************************************************/
/***/ ((module) => {

module.exports = "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 16 16\"><path fill=\"#000\" d=\"M7.5 0a.5.5 0 0 0-.5.5V7H.5a.5.5 0 0 0 0 1H7v6.5a.5.5 0 0 0 1 0V8h6.5a.5.5 0 0 0 0-1H8V.5a.5.5 0 0 0-.5-.5\"></path></svg>"

/***/ }),

/***/ "./jimu-icons/svg/outlined/editor/search.svg":
/*!***************************************************!*\
  !*** ./jimu-icons/svg/outlined/editor/search.svg ***!
  \***************************************************/
/***/ ((module) => {

module.exports = "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 16 16\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0m-1.27 4.936a6.5 6.5 0 1 1 .707-.707l4.136 4.137a.5.5 0 1 1-.707.707z\" clip-rule=\"evenodd\"></path></svg>"

/***/ }),

/***/ "./jimu-icons/svg/outlined/editor/trash.svg":
/*!**************************************************!*\
  !*** ./jimu-icons/svg/outlined/editor/trash.svg ***!
  \**************************************************/
/***/ ((module) => {

module.exports = "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 16 16\"><path fill=\"#000\" d=\"M6 6.5a.5.5 0 0 1 1 0v6a.5.5 0 0 1-1 0zM9.5 6a.5.5 0 0 0-.5.5v6a.5.5 0 0 0 1 0v-6a.5.5 0 0 0-.5-.5\"></path><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M11 0H5a1 1 0 0 0-1 1v2H.5a.5.5 0 0 0 0 1h1.6l.81 11.1a1 1 0 0 0 .995.9h8.19a1 1 0 0 0 .995-.9L13.9 4h1.6a.5.5 0 0 0 0-1H12V1a1 1 0 0 0-1-1m0 3V1H5v2zm1.895 1h-9.79l.8 11h8.19z\" clip-rule=\"evenodd\"></path></svg>"

/***/ }),

/***/ "./jimu-icons/outlined/editor/plus.tsx":
/*!*********************************************!*\
  !*** ./jimu-icons/outlined/editor/plus.tsx ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PlusOutlined: () => (/* binding */ PlusOutlined)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var _svg_outlined_editor_plus_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../svg/outlined/editor/plus.svg */ "./jimu-icons/svg/outlined/editor/plus.svg");
/* harmony import */ var _svg_outlined_editor_plus_svg__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_svg_outlined_editor_plus_svg__WEBPACK_IMPORTED_MODULE_1__);
var __rest = (undefined && undefined.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};


const PlusOutlined = (props) => {
    const SVG = window.SVG;
    const { className } = props, others = __rest(props, ["className"]);
    const classes = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.classNames)('jimu-icon jimu-icon-component', className);
    if (!SVG)
        return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("svg", Object.assign({ className: classes }, others));
    return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(SVG, Object.assign({ className: classes, src: (_svg_outlined_editor_plus_svg__WEBPACK_IMPORTED_MODULE_1___default()) }, others));
};


/***/ }),

/***/ "./jimu-icons/outlined/editor/search.tsx":
/*!***********************************************!*\
  !*** ./jimu-icons/outlined/editor/search.tsx ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SearchOutlined: () => (/* binding */ SearchOutlined)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var _svg_outlined_editor_search_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../svg/outlined/editor/search.svg */ "./jimu-icons/svg/outlined/editor/search.svg");
/* harmony import */ var _svg_outlined_editor_search_svg__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_svg_outlined_editor_search_svg__WEBPACK_IMPORTED_MODULE_1__);
var __rest = (undefined && undefined.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};


const SearchOutlined = (props) => {
    const SVG = window.SVG;
    const { className } = props, others = __rest(props, ["className"]);
    const classes = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.classNames)('jimu-icon jimu-icon-component', className);
    if (!SVG)
        return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("svg", Object.assign({ className: classes }, others));
    return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(SVG, Object.assign({ className: classes, src: (_svg_outlined_editor_search_svg__WEBPACK_IMPORTED_MODULE_1___default()) }, others));
};


/***/ }),

/***/ "./jimu-icons/outlined/editor/trash.tsx":
/*!**********************************************!*\
  !*** ./jimu-icons/outlined/editor/trash.tsx ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TrashOutlined: () => (/* binding */ TrashOutlined)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var _svg_outlined_editor_trash_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../svg/outlined/editor/trash.svg */ "./jimu-icons/svg/outlined/editor/trash.svg");
/* harmony import */ var _svg_outlined_editor_trash_svg__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_svg_outlined_editor_trash_svg__WEBPACK_IMPORTED_MODULE_1__);
var __rest = (undefined && undefined.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};


const TrashOutlined = (props) => {
    const SVG = window.SVG;
    const { className } = props, others = __rest(props, ["className"]);
    const classes = (0,jimu_core__WEBPACK_IMPORTED_MODULE_0__.classNames)('jimu-icon jimu-icon-component', className);
    if (!SVG)
        return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("svg", Object.assign({ className: classes }, others));
    return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(SVG, Object.assign({ className: classes, src: (_svg_outlined_editor_trash_svg__WEBPACK_IMPORTED_MODULE_1___default()) }, others));
};


/***/ }),

/***/ "@arcgis/core/layers/Layer":
/*!************************************!*\
  !*** external "esri/layers/Layer" ***!
  \************************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__arcgis_core_layers_Layer__;

/***/ }),

/***/ "@arcgis/core/portal/PortalItem":
/*!*****************************************!*\
  !*** external "esri/portal/PortalItem" ***!
  \*****************************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__arcgis_core_portal_PortalItem__;

/***/ }),

/***/ "jimu-arcgis":
/*!******************************!*\
  !*** external "jimu-arcgis" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_arcgis__;

/***/ }),

/***/ "jimu-core":
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ }),

/***/ "jimu-theme":
/*!*****************************!*\
  !*** external "jimu-theme" ***!
  \*****************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_theme__;

/***/ }),

/***/ "jimu-ui":
/*!**************************!*\
  !*** external "jimu-ui" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui__;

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
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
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
/*!**********************************************************************************************!*\
  !*** ./your-extensions/widgets/catalogo-camadas-dinamico-editavel-v2/src/runtime/widget.tsx ***!
  \**********************************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (/* binding */ WidgetCatalogoCamadas)
/* harmony export */ });
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_theme__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-theme */ "jimu-theme");
/* harmony import */ var jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-arcgis */ "jimu-arcgis");
/* harmony import */ var jimu_ui__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! jimu-ui */ "jimu-ui");
/* harmony import */ var jimu_icons_outlined_editor_plus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! jimu-icons/outlined/editor/plus */ "./jimu-icons/outlined/editor/plus.tsx");
/* harmony import */ var jimu_icons_outlined_editor_trash__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! jimu-icons/outlined/editor/trash */ "./jimu-icons/outlined/editor/trash.tsx");
/* harmony import */ var jimu_icons_outlined_editor_search__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! jimu-icons/outlined/editor/search */ "./jimu-icons/outlined/editor/search.tsx");
/* harmony import */ var _arcgis_core_layers_Layer__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @arcgis/core/layers/Layer */ "@arcgis/core/layers/Layer");
/* harmony import */ var _arcgis_core_portal_PortalItem__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @arcgis/core/portal/PortalItem */ "@arcgis/core/portal/PortalItem");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};









function pegarCampo(attrs, candidatos) {
    const chaves = Object.keys(attrs || {});
    for (const candidato of candidatos) {
        const encontrada = chaves.find(k => k.toLowerCase() === candidato.toLowerCase());
        if (encontrada && attrs[encontrada] !== null && attrs[encontrada] !== undefined) {
            return String(attrs[encontrada]).trim();
        }
    }
    return '';
}
function normalizarTexto(texto) {
    return (texto || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}
function limparNomeCamada(nome) {
    return nome.replace(/\s*\((Vector Tiles|Tiles)\)\s*$/i, '').trim();
}
function montarArvore(records) {
    const raiz = [];
    records.forEach((record, idx) => {
        const attrs = record.getData();
        const n1 = pegarCampo(attrs, ['nivel_1', 'nivel1', 'nivel 1']);
        const n2 = pegarCampo(attrs, ['nivel_2', 'nivel2', 'nivel 2']);
        const n3 = pegarCampo(attrs, ['nivel_3', 'nivel3', 'nivel 3']);
        const nomeBruto = pegarCampo(attrs, ['nome', 'titulo']);
        const origemBruta = pegarCampo(attrs, ['id', 'item_id', 'url_ou_item_id', 'url']);
        const nome = limparNomeCamada(nomeBruto);
        const origensLinha = origemBruta
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);
        const niveis = [n1, n2, n3].filter(Boolean);
        let listaAtual = raiz;
        let caminho = '';
        niveis.forEach(nomePasta => {
            caminho += '/' + nomePasta;
            let pasta = listaAtual.find(n => n.tipo === 'pasta' && n.titulo === nomePasta);
            if (!pasta) {
                pasta = {
                    chave: caminho,
                    titulo: nomePasta,
                    tipo: 'pasta',
                    filhos: []
                };
                listaAtual.push(pasta);
            }
            listaAtual = pasta.filhos;
        });
        if (nome && origensLinha.length > 0) {
            const camadaExistente = listaAtual.find(n => n.tipo === 'camada' && n.titulo.toLowerCase() === nome.toLowerCase());
            if (camadaExistente) {
                camadaExistente.origens = camadaExistente.origens || [];
                origensLinha.forEach(o => {
                    if (!camadaExistente.origens.includes(o)) {
                        camadaExistente.origens.push(o);
                    }
                });
            }
            else {
                listaAtual.push({
                    chave: `${caminho}/camada-${idx}-${nome}`,
                    titulo: nome,
                    tipo: 'camada',
                    origens: origensLinha,
                    filhos: []
                });
            }
        }
    });
    return raiz;
}
function filtrarArvore(nos, termoNorm) {
    if (!termoNorm)
        return nos;
    const resultado = [];
    nos.forEach((no) => {
        if (no.tipo === 'camada') {
            if (normalizarTexto(no.titulo).includes(termoNorm)) {
                resultado.push(no);
            }
        }
        else {
            // Se o nome da pasta/categoria corresponder à busca, mostra ela inteira com todos os filhos
            if (normalizarTexto(no.titulo).includes(termoNorm)) {
                resultado.push(no);
            }
            else {
                const filhosFiltrados = filtrarArvore(no.filhos, termoNorm);
                if (filhosFiltrados.length > 0) {
                    resultado.push(Object.assign(Object.assign({}, no), { filhos: filhosFiltrados }));
                }
            }
        }
    });
    return resultado;
}
function camadaCorresponde(layer, origem) {
    var _a, _b;
    if (!layer || !origem)
        return false;
    if (layer.__catalogoOrigem === origem)
        return true;
    const origemNorm = origem.trim().replace(/\/+$/, '').toLowerCase();
    const portalId = (_b = (_a = layer.portalItem) === null || _a === void 0 ? void 0 : _a.id) === null || _b === void 0 ? void 0 : _b.toLowerCase();
    if (portalId && portalId === origemNorm)
        return true;
    const layerUrl = (layer.url || '').trim().replace(/\/+$/, '').toLowerCase();
    if (layerUrl) {
        if (layerUrl === origemNorm)
            return true;
        if (typeof layer.layerId === 'number' && `${layerUrl}/${layer.layerId}` === origemNorm) {
            return true;
        }
    }
    return false;
}
function WidgetCatalogoCamadas(props) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
    const [jimuMapView, setJimuMapView] = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useState(null);
    const [pastasFechadas, setPastasFechadas] = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useState({});
    const [carregandoCamada, setCarregandoCamada] = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useState(null);
    const [termoBusca, setTermoBusca] = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useState('');
    const [, setVersaoMapa] = jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useState(0);
    const temTabelaSelecionada = !!(props.useDataSources && props.useDataSources.length > 0);
    const termoNormalizado = normalizarTexto(termoBusca.trim());
    const buscaAtiva = termoNormalizado.length > 0;
    const buscaClasse = `catalogo-busca-${String(props.id || '0').replace(/[^a-zA-Z0-9_-]/g, '')}`;
    // Configurações editadas no painel lateral
    const cfg = props.config || {};
    const iniciarRecolhido = !!cfg.startCollapsed;
    const tamanhoBase = Number(cfg.fontSize) || 13;
    const corSombra = cfg.shadowColor || 'rgba(0, 0, 0, 0.65)';
    const estiloTextoComum = {
        fontFamily: cfg.fontFamily && cfg.fontFamily !== 'inherit' ? cfg.fontFamily : undefined,
        color: cfg.fontColor || undefined,
        fontStyle: cfg.italic ? 'italic' : 'normal',
        textDecoration: cfg.underline ? 'underline' : 'none',
        textTransform: cfg.uppercase ? 'uppercase' : 'none',
        textShadow: cfg.textShadow ? `1px 1px 2px ${corSombra}` : 'none'
    };
    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useEffect(() => {
        setPastasFechadas({});
    }, [iniciarRecolhido]);
    const obterJimuMapViewAtivo = () => {
        if (jimuMapView === null || jimuMapView === void 0 ? void 0 : jimuMapView.view) {
            return jimuMapView;
        }
        const todasViews = jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.MapViewManager.getInstance().getAllJimuMapViews();
        const primeiraView = Object.values(todasViews || {})[0];
        return primeiraView || null;
    };
    const obterMapaAtivo = () => { var _a, _b; return (_b = (_a = obterJimuMapViewAtivo()) === null || _a === void 0 ? void 0 : _a.view) === null || _b === void 0 ? void 0 : _b.map; };
    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.useEffect(() => {
        const mapa = obterMapaAtivo();
        if (!mapa)
            return;
        const atualizar = () => setVersaoMapa((v) => v + 1);
        atualizar();
        const handle = mapa.allLayers.on('change', atualizar);
        return () => {
            handle.remove();
        };
    }, [jimuMapView]);
    const encontrarCamadasNoMapa = (origens) => {
        const mapaAtual = obterMapaAtivo();
        if (!mapaAtual || !origens || origens.length === 0)
            return [];
        const encontradas = [];
        mapaAtual.allLayers.forEach((layer) => {
            var _a, _b, _c, _d;
            const noBasemap = ((_b = (_a = mapaAtual.basemap) === null || _a === void 0 ? void 0 : _a.baseLayers) === null || _b === void 0 ? void 0 : _b.includes(layer)) ||
                ((_d = (_c = mapaAtual.basemap) === null || _c === void 0 ? void 0 : _c.referenceLayers) === null || _d === void 0 ? void 0 : _d.includes(layer));
            if (!noBasemap && origens.some((o) => camadaCorresponde(layer, o))) {
                encontradas.push(layer);
            }
        });
        return encontradas;
    };
    const alternarPasta = (chave) => {
        setPastasFechadas(prev => {
            const atual = prev[chave] !== undefined ? prev[chave] : iniciarRecolhido;
            return Object.assign(Object.assign({}, prev), { [chave]: !atual });
        });
    };
    function adicionarAoMapa(chave, origens) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const jmv = obterJimuMapViewAtivo();
            const mapaAtual = (_a = jmv === null || jmv === void 0 ? void 0 : jmv.view) === null || _a === void 0 ? void 0 : _a.map;
            if (!mapaAtual) {
                alert('Nenhum mapa encontrado na tela. Selecione o widget de Mapa nas configurações.');
                return;
            }
            if (!origens || origens.length === 0)
                return;
            setCarregandoCamada(chave);
            try {
                const jaNoMapa = encontrarCamadasNoMapa(origens);
                let extensaoZoom = null;
                for (const origem of origens) {
                    if (jaNoMapa.some((l) => camadaCorresponde(l, origem)))
                        continue;
                    let novaCamada;
                    if (origem.startsWith('http')) {
                        novaCamada = yield _arcgis_core_layers_Layer__WEBPACK_IMPORTED_MODULE_7__["default"].fromArcGISServerUrl({ url: origem });
                    }
                    else {
                        novaCamada = yield _arcgis_core_layers_Layer__WEBPACK_IMPORTED_MODULE_7__["default"].fromPortalItem({
                            portalItem: new _arcgis_core_portal_PortalItem__WEBPACK_IMPORTED_MODULE_8__["default"]({ id: origem })
                        });
                    }
                    novaCamada.__catalogoOrigem = origem;
                    if (novaCamada.type === 'tile' || cfg.zoomOnAdd) {
                        yield novaCamada.load();
                    }
                    // Se for camada de Tiles, habilita pop-ups nas subcamadas
                    if (novaCamada.type === 'tile') {
                        const sublayers = novaCamada.allSublayers || novaCamada.sublayers;
                        if (sublayers && typeof sublayers.forEach === 'function') {
                            const promessas = [];
                            sublayers.forEach((sub) => {
                                sub.popupEnabled = true;
                                if (!sub.popupTemplate) {
                                    const p = (typeof sub.load === 'function' ? sub.load() : Promise.resolve())
                                        .then(() => {
                                        if (!sub.popupTemplate && typeof sub.createPopupTemplate === 'function') {
                                            sub.popupTemplate = sub.createPopupTemplate();
                                        }
                                    })
                                        .catch(() => { });
                                    promessas.push(p);
                                }
                            });
                            yield Promise.all(promessas);
                        }
                    }
                    mapaAtual.add(novaCamada);
                    // Captura a extensão da camada para dar zoom
                    if (cfg.zoomOnAdd && !extensaoZoom) {
                        if (novaCamada.fullExtent) {
                            extensaoZoom = novaCamada.fullExtent;
                        }
                        else if (typeof novaCamada.queryExtent === 'function') {
                            const extRes = yield novaCamada.queryExtent().catch(() => null);
                            if (extRes === null || extRes === void 0 ? void 0 : extRes.extent)
                                extensaoZoom = extRes.extent;
                        }
                    }
                }
                if (cfg.zoomOnAdd && extensaoZoom && (jmv === null || jmv === void 0 ? void 0 : jmv.view)) {
                    jmv.view.goTo(extensaoZoom).catch(() => { });
                }
            }
            catch (err) {
                console.error('Erro ao adicionar camada:', err);
                alert('Erro ao adicionar a camada ao mapa. Verifique o console (F12).');
            }
            finally {
                setCarregandoCamada(null);
            }
        });
    }
    function removerDoMapa(camadas) {
        const mapaAtual = obterMapaAtivo();
        if (!mapaAtual || !camadas || camadas.length === 0)
            return;
        camadas.forEach((camada) => {
            if (mapaAtual.layers.includes(camada)) {
                mapaAtual.remove(camada);
            }
            else if (camada.parent && typeof camada.parent.remove === 'function') {
                camada.parent.remove(camada);
            }
        });
    }
    function renderizarNos(nos, nivel = 0) {
        const estiloBotaoAcao = {
            width: '34px',
            minWidth: '34px',
            height: '24px',
            padding: 0,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            lineHeight: 1
        };
        return nos.map((no) => {
            const recuo = nivel * 16;
            if (no.tipo === 'pasta') {
                const estaFechada = pastasFechadas[no.chave] !== undefined ? pastasFechadas[no.chave] : iniciarRecolhido;
                const fechada = !buscaAtiva && estaFechada;
                return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { key: no.chave },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { onClick: () => alternarPasta(no.chave), style: Object.assign(Object.assign({}, estiloTextoComum), { fontSize: `${tamanhoBase}px`, fontWeight: cfg.bold ? 700 : 600, padding: '6px 8px', paddingLeft: `${8 + recuo}px`, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', userSelect: 'none', borderBottom: '1px solid rgba(128,128,128,0.15)' }) },
                        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("span", null, fechada ? '▸' : '▾'),
                        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("span", null, no.titulo)),
                    !fechada && no.filhos.length > 0 && renderizarNos(no.filhos, nivel + 1)));
            }
            else {
                const carregando = carregandoCamada === no.chave;
                const camadasNoMapa = encontrarCamadasNoMapa(no.origens);
                return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { key: no.chave, style: Object.assign(Object.assign({}, estiloTextoComum), { fontSize: `${Math.max(9, tamanhoBase - 1)}px`, fontWeight: cfg.bold ? 700 : 400, padding: '5px 8px', paddingLeft: `${8 + recuo}px`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', borderBottom: '1px solid rgba(128,128,128,0.1)' }) },
                    jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("span", { style: { wordBreak: 'break-word' } }, no.titulo),
                    camadasNoMapa.length > 0 ? (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.Button, { icon: true, size: "sm", type: "danger", title: "Remover do Mapa", style: estiloBotaoAcao, onClick: () => removerDoMapa(camadasNoMapa) },
                        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_icons_outlined_editor_trash__WEBPACK_IMPORTED_MODULE_5__.TrashOutlined, { size: 14, style: { margin: 0 } }))) : (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.Button, { icon: true, size: "sm", type: "primary", disabled: carregando, title: "Adicionar ao Mapa", style: estiloBotaoAcao, onClick: () => {
                            void adicionarAoMapa(no.chave, no.origens || []);
                        } }, carregando ? '...' : jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_icons_outlined_editor_plus__WEBPACK_IMPORTED_MODULE_4__.PlusOutlined, { size: 14, style: { margin: 0 } })))));
            }
        });
    }
    const dataRender = (ds) => {
        if (!ds) {
            return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { padding: 8, fontSize: 12 } }, "Aguardando tabela...");
        }
        const status = ds.getStatus();
        if (status === jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceStatus.Loading || status === jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceStatus.Unloaded) {
            return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { padding: 8, fontSize: 12 } }, "Carregando cat\u00E1logo...");
        }
        if (status === jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceStatus.LoadError) {
            return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { padding: 8, color: '#ef4444', fontSize: 12 } }, "Erro ao carregar os registros da tabela.");
        }
        const records = ds.getRecords();
        if (!records || records.length === 0) {
            return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { padding: 8, color: '#f59e0b', fontSize: 12 } }, "Tabela conectada, mas retornou 0 linhas.");
        }
        const arvore = montarArvore(records);
        if (arvore.length === 0) {
            return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { padding: 8, color: '#f59e0b', fontSize: 12 } },
                "Linhas lidas (",
                records.length,
                "), mas os campos Nome/ID n\u00E3o foram encontrados.");
        }
        const arvoreFiltrada = filtrarArvore(arvore, termoNormalizado);
        if (buscaAtiva && arvoreFiltrada.length === 0) {
            return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { padding: 8, opacity: 0.75, fontSize: 12 } },
                "Nenhuma camada encontrada para \"",
                termoBusca.trim(),
                "\"."));
        }
        return jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", null, renderizarNos(arvoreFiltrada));
    };
    const temMapaSelecionado = !!(props.useMapWidgetIds && props.useMapWidgetIds.length > 0);
    const mapaDisponivel = !!obterMapaAtivo();
    const mostrarAvisoMapa = !temMapaSelecionado && !mapaDisponivel && !!((_a = window.jimuConfig) === null || _a === void 0 ? void 0 : _a.isBuilder);
    const theme = (0,jimu_theme__WEBPACK_IMPORTED_MODULE_1__.useTheme)();
    const corBase = (((_d = (_c = (_b = theme === null || theme === void 0 ? void 0 : theme.colors) === null || _b === void 0 ? void 0 : _b.palette) === null || _c === void 0 ? void 0 : _c.light) === null || _d === void 0 ? void 0 : _d[100]) || '').toLowerCase();
    const temaEscuro = corBase.startsWith('#0') || corBase.startsWith('#1') || corBase.startsWith('#2');
    const c400 = (_g = (_f = (_e = theme === null || theme === void 0 ? void 0 : theme.colors) === null || _e === void 0 ? void 0 : _e.palette) === null || _f === void 0 ? void 0 : _f.light) === null || _g === void 0 ? void 0 : _g[400];
    const c500 = (_k = (_j = (_h = theme === null || theme === void 0 ? void 0 : theme.colors) === null || _h === void 0 ? void 0 : _h.palette) === null || _j === void 0 ? void 0 : _j.light) === null || _k === void 0 ? void 0 : _k[500];
    const fundoCabecalhoTema = temaEscuro
        ? (c400 && c500 ? `color-mix(in srgb, ${c400} 90%, ${c500})` : 'rgba(255, 255, 255, 0.08)')
        : (((_o = (_m = (_l = theme === null || theme === void 0 ? void 0 : theme.colors) === null || _l === void 0 ? void 0 : _l.palette) === null || _m === void 0 ? void 0 : _m.light) === null || _o === void 0 ? void 0 : _o[200]) || 'rgba(0, 0, 0, 0.04)');
    const fundoCabecalho = cfg.headerBgColor || fundoCabecalhoTema;
    return (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { display: 'flex', flexDirection: 'column', height: '100%' } },
        props.useMapWidgetIds && props.useMapWidgetIds.length === 1 && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_arcgis__WEBPACK_IMPORTED_MODULE_2__.JimuMapViewComponent, { useMapWidgetId: props.useMapWidgetIds[0], onActiveViewChange: (jmv) => setJimuMapView(jmv) })),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '5px 12px',
                backgroundColor: fundoCabecalho,
                borderBottom: '1px solid rgba(128, 128, 128, 0.25)',
                flexShrink: 0
            } },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("span", { style: Object.assign(Object.assign({}, estiloTextoComum), { fontSize: `${tamanhoBase + 3}px`, fontWeight: cfg.bold ? 700 : 500 }) }, "Camadas")),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { className: buscaClasse, style: { padding: '6px 8px 0 8px', flexShrink: 0 } },
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("style", null, `
          .${buscaClasse} .jimu-input {
            height: auto !important;
            min-height: ${Math.max(28, tamanhoBase + 16)}px !important;
          }
          .${buscaClasse} input {
            font-size: ${tamanhoBase}px !important;
            line-height: 1.4 !important;
            height: auto !important;
            ${cfg.fontFamily && cfg.fontFamily !== 'inherit' ? `font-family: ${cfg.fontFamily} !important;` : ''}
          }
        `),
            jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextInput, { type: "text", size: "sm", placeholder: "Pesquisar camada...", value: termoBusca, onChange: (e) => setTermoBusca(e.target.value), prefix: jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_icons_outlined_editor_search__WEBPACK_IMPORTED_MODULE_6__.SearchOutlined, { size: Math.max(12, tamanhoBase) }), allowClear: true })),
        jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { flex: 1, overflowY: 'auto', padding: '6px' } },
            mostrarAvisoMapa && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { padding: 8, color: '#f59e0b', fontSize: 12 } }, "\u26A0\uFE0F Selecione o widget de Mapa nas configura\u00E7\u00F5es laterais.")),
            !temTabelaSelecionada && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement("div", { style: { padding: 8, color: '#f59e0b', fontSize: 12 } }, "\u26A0\uFE0F Selecione a tabela do cat\u00E1logo nas configura\u00E7\u00F5es laterais.")),
            temTabelaSelecionada && (jimu_core__WEBPACK_IMPORTED_MODULE_0__.React.createElement(jimu_core__WEBPACK_IMPORTED_MODULE_0__.DataSourceComponent, { key: props.useDataSources[0].dataSourceId, useDataSource: props.useDataSources[0], query: { where: '1=1', outFields: ['*'], returnGeometry: false, pageSize: 1000 }, widgetId: props.id }, dataRender)))));
}
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9jYXRhbG9nby1jYW1hZGFzLWRpbmFtaWNvLWVkaXRhdmVsLXYyL2Rpc3QvcnVudGltZS93aWRnZXQuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7Ozs7Ozs7Ozs7QUNBQTs7Ozs7Ozs7OztBQ0FBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ0E2QztBQUVPO0FBRTdDLE1BQU0sWUFBWSxHQUFHLENBQUMsS0FBd0IsRUFBRSxFQUFFO0lBQ3ZELE1BQU0sR0FBRyxHQUFHLE1BQU0sQ0FBQyxHQUFHO0lBQ3RCLE1BQU0sRUFBRSxTQUFTLEtBQWdCLEtBQUssRUFBaEIsTUFBTSxVQUFLLEtBQUssRUFBaEMsYUFBd0IsQ0FBUTtJQUV0QyxNQUFNLE9BQU8sR0FBRyxxREFBVSxDQUFDLCtCQUErQixFQUFFLFNBQVMsQ0FBQztJQUN0RSxJQUFJLENBQUMsR0FBRztRQUFFLE9BQU8sa0ZBQUssU0FBUyxFQUFFLE9BQU8sSUFBTSxNQUFhLEVBQUk7SUFDL0QsT0FBTywyREFBQyxHQUFHLGtCQUFDLFNBQVMsRUFBRSxPQUFPLEVBQUUsR0FBRyxFQUFFLHNFQUFHLElBQU0sTUFBTSxFQUFJO0FBQzFELENBQUM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ1g0QztBQUVTO0FBRS9DLE1BQU0sY0FBYyxHQUFHLENBQUMsS0FBd0IsRUFBRSxFQUFFO0lBQ3pELE1BQU0sR0FBRyxHQUFHLE1BQU0sQ0FBQyxHQUFHO0lBQ3RCLE1BQU0sRUFBRSxTQUFTLEtBQWdCLEtBQUssRUFBaEIsTUFBTSxVQUFLLEtBQUssRUFBaEMsYUFBd0IsQ0FBUTtJQUV0QyxNQUFNLE9BQU8sR0FBRyxxREFBVSxDQUFDLCtCQUErQixFQUFFLFNBQVMsQ0FBQztJQUN0RSxJQUFJLENBQUMsR0FBRztRQUFFLE9BQU8sa0ZBQUssU0FBUyxFQUFFLE9BQU8sSUFBTSxNQUFhLEVBQUk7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LDJEQUFDLDZFQUFjLElBQUMsSUFBSSxFQUFFLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxFQUFFLFdBQVcsQ0FBQyxHQUFJLEVBQzNELFVBQVUsU0FDVixDQUNFO1FBR04sb0VBQUssS0FBSyxFQUFFLEVBQUUsSUFBSSxFQUFFLENBQUMsRUFBRSxTQUFTLEVBQUUsTUFBTSxFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUU7WUFDdkQsZ0JBQWdCLElBQUksQ0FDbkIsb0VBQUssS0FBSyxFQUFFLEVBQUUsT0FBTyxFQUFFLENBQUMsRUFBRSxLQUFLLEVBQUUsU0FBUyxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsb0ZBRXBELENBQ1A7WUFFQSxDQUFDLG9CQUFvQixJQUFJLENBQ3hCLG9FQUFLLEtBQUssRUFBRSxFQUFFLE9BQU8sRUFBRSxDQUFDLEVBQUUsS0FBSyxFQUFFLFNBQVMsRUFBRSxRQUFRLEVBQUUsRUFBRSxFQUFFLDZGQUVwRCxDQUNQO1lBRUEsb0JBQW9CLElBQUksQ0FDdkIsMkRBQUMsMERBQW1CLElBQ2xCLEdBQUcsRUFBRSxLQUFLLENBQUMsY0FBYyxDQUFDLENBQUMsQ0FBQyxDQUFDLFlBQVksRUFDekMsYUFBYSxFQUFFLEtBQUssQ0FBQyxjQUFjLENBQUMsQ0FBQyxDQUFDLEVBQ3RDLEtBQUssRUFBRSxFQUFFLEtBQUssRUFBRSxLQUFLLEVBQUUsU0FBUyxFQUFFLENBQUMsR0FBRyxDQUFDLEVBQUUsY0FBYyxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsSUFBSSxFQUE2QixFQUMzRyxRQUFRLEVBQUUsS0FBSyxDQUFDLEVBQUUsSUFFakIsVUFBVSxDQUNTLENBQ3ZCLENBQ0csQ0FDRixDQUNQLENBQUM7QUFDSixDQUFDO0FBQ08sU0FBUywyQkFBMkIsQ0FBQyxHQUFHLElBQUkscUJBQXVCLEdBQUcsR0FBRyxFQUFDLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1pY29ucy9zdmcvb3V0bGluZWQvZWRpdG9yL3BsdXMuc3ZnIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi9qaW11LWljb25zL3N2Zy9vdXRsaW5lZC9lZGl0b3Ivc2VhcmNoLnN2ZyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1pY29ucy9zdmcvb3V0bGluZWQvZWRpdG9yL3RyYXNoLnN2ZyIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1pY29ucy9vdXRsaW5lZC9lZGl0b3IvcGx1cy50c3giLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtaWNvbnMvb3V0bGluZWQvZWRpdG9yL3NlYXJjaC50c3giLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtaWNvbnMvb3V0bGluZWQvZWRpdG9yL3RyYXNoLnRzeCIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvbGF5ZXJzL0xheWVyXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL3BvcnRhbC9Qb3J0YWxJdGVtXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWFyY2dpc1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXRoZW1lXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LXVpXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9jb21wYXQgZ2V0IGRlZmF1bHQgZXhwb3J0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2NhdGFsb2dvLWNhbWFkYXMtZGluYW1pY28tZWRpdGF2ZWwtdjIvc3JjL3J1bnRpbWUvd2lkZ2V0LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJtb2R1bGUuZXhwb3J0cyA9IFwiPHN2ZyB4bWxucz1cXFwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcXFwiIGZpbGw9XFxcIm5vbmVcXFwiIHZpZXdCb3g9XFxcIjAgMCAxNiAxNlxcXCI+PHBhdGggZmlsbD1cXFwiIzAwMFxcXCIgZD1cXFwiTTcuNSAwYS41LjUgMCAwIDAtLjUuNVY3SC41YS41LjUgMCAwIDAgMCAxSDd2Ni41YS41LjUgMCAwIDAgMSAwVjhoNi41YS41LjUgMCAwIDAgMC0xSDhWLjVhLjUuNSAwIDAgMC0uNS0uNVxcXCI+PC9wYXRoPjwvc3ZnPlwiIiwibW9kdWxlLmV4cG9ydHMgPSBcIjxzdmcgeG1sbnM9XFxcImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXFxcIiBmaWxsPVxcXCJub25lXFxcIiB2aWV3Qm94PVxcXCIwIDAgMTYgMTZcXFwiPjxwYXRoIGZpbGw9XFxcIiMwMDBcXFwiIGZpbGwtcnVsZT1cXFwiZXZlbm9kZFxcXCIgZD1cXFwiTTEyIDYuNWE1LjUgNS41IDAgMSAxLTExIDAgNS41IDUuNSAwIDAgMSAxMSAwbS0xLjI3IDQuOTM2YTYuNSA2LjUgMCAxIDEgLjcwNy0uNzA3bDQuMTM2IDQuMTM3YS41LjUgMCAxIDEtLjcwNy43MDd6XFxcIiBjbGlwLXJ1bGU9XFxcImV2ZW5vZGRcXFwiPjwvcGF0aD48L3N2Zz5cIiIsIm1vZHVsZS5leHBvcnRzID0gXCI8c3ZnIHhtbG5zPVxcXCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1xcXCIgZmlsbD1cXFwibm9uZVxcXCIgdmlld0JveD1cXFwiMCAwIDE2IDE2XFxcIj48cGF0aCBmaWxsPVxcXCIjMDAwXFxcIiBkPVxcXCJNNiA2LjVhLjUuNSAwIDAgMSAxIDB2NmEuNS41IDAgMCAxLTEgMHpNOS41IDZhLjUuNSAwIDAgMC0uNS41djZhLjUuNSAwIDAgMCAxIDB2LTZhLjUuNSAwIDAgMC0uNS0uNVxcXCI+PC9wYXRoPjxwYXRoIGZpbGw9XFxcIiMwMDBcXFwiIGZpbGwtcnVsZT1cXFwiZXZlbm9kZFxcXCIgZD1cXFwiTTExIDBINWExIDEgMCAwIDAtMSAxdjJILjVhLjUuNSAwIDAgMCAwIDFoMS42bC44MSAxMS4xYTEgMSAwIDAgMCAuOTk1LjloOC4xOWExIDEgMCAwIDAgLjk5NS0uOUwxMy45IDRoMS42YS41LjUgMCAwIDAgMC0xSDEyVjFhMSAxIDAgMCAwLTEtMW0wIDNWMUg1djJ6bTEuODk1IDFoLTkuNzlsLjggMTFoOC4xOXpcXFwiIGNsaXAtcnVsZT1cXFwiZXZlbm9kZFxcXCI+PC9wYXRoPjwvc3ZnPlwiIiwiaW1wb3J0IHsgUmVhY3QsIGNsYXNzTmFtZXMgfSBmcm9tICdqaW11LWNvcmUnXHJcbmltcG9ydCB0eXBlIHsgU1ZHQ29tcG9uZW50UHJvcHMgfSBmcm9tICdqaW11LXVpJ1xyXG5pbXBvcnQgc3JjIGZyb20gJy4uLy4uL3N2Zy9vdXRsaW5lZC9lZGl0b3IvcGx1cy5zdmcnXHJcblxyXG5leHBvcnQgY29uc3QgUGx1c091dGxpbmVkID0gKHByb3BzOiBTVkdDb21wb25lbnRQcm9wcykgPT4ge1xyXG4gIGNvbnN0IFNWRyA9IHdpbmRvdy5TVkdcclxuICBjb25zdCB7IGNsYXNzTmFtZSwgLi4ub3RoZXJzIH0gPSBwcm9wc1xyXG5cclxuICBjb25zdCBjbGFzc2VzID0gY2xhc3NOYW1lcygnamltdS1pY29uIGppbXUtaWNvbi1jb21wb25lbnQnLCBjbGFzc05hbWUpXHJcbiAgaWYgKCFTVkcpIHJldHVybiA8c3ZnIGNsYXNzTmFtZT17Y2xhc3Nlc30gey4uLm90aGVycyBhcyBhbnl9IC8+XHJcbiAgcmV0dXJuIDxTVkcgY2xhc3NOYW1lPXtjbGFzc2VzfSBzcmM9e3NyY30gey4uLm90aGVyc30gLz5cclxufVxyXG4iLCJpbXBvcnQgeyBSZWFjdCwgY2xhc3NOYW1lcyB9IGZyb20gJ2ppbXUtY29yZSdcclxuaW1wb3J0IHR5cGUgeyBTVkdDb21wb25lbnRQcm9wcyB9IGZyb20gJ2ppbXUtdWknXHJcbmltcG9ydCBzcmMgZnJvbSAnLi4vLi4vc3ZnL291dGxpbmVkL2VkaXRvci9zZWFyY2guc3ZnJ1xyXG5cclxuZXhwb3J0IGNvbnN0IFNlYXJjaE91dGxpbmVkID0gKHByb3BzOiBTVkdDb21wb25lbnRQcm9wcykgPT4ge1xyXG4gIGNvbnN0IFNWRyA9IHdpbmRvdy5TVkdcclxuICBjb25zdCB7IGNsYXNzTmFtZSwgLi4ub3RoZXJzIH0gPSBwcm9wc1xyXG5cclxuICBjb25zdCBjbGFzc2VzID0gY2xhc3NOYW1lcygnamltdS1pY29uIGppbXUtaWNvbi1jb21wb25lbnQnLCBjbGFzc05hbWUpXHJcbiAgaWYgKCFTVkcpIHJldHVybiA8c3ZnIGNsYXNzTmFtZT17Y2xhc3Nlc30gey4uLm90aGVycyBhcyBhbnl9IC8+XHJcbiAgcmV0dXJuIDxTVkcgY2xhc3NOYW1lPXtjbGFzc2VzfSBzcmM9e3NyY30gey4uLm90aGVyc30gLz5cclxufVxyXG4iLCJpbXBvcnQgeyBSZWFjdCwgY2xhc3NOYW1lcyB9IGZyb20gJ2ppbXUtY29yZSdcclxuaW1wb3J0IHR5cGUgeyBTVkdDb21wb25lbnRQcm9wcyB9IGZyb20gJ2ppbXUtdWknXHJcbmltcG9ydCBzcmMgZnJvbSAnLi4vLi4vc3ZnL291dGxpbmVkL2VkaXRvci90cmFzaC5zdmcnXHJcblxyXG5leHBvcnQgY29uc3QgVHJhc2hPdXRsaW5lZCA9IChwcm9wczogU1ZHQ29tcG9uZW50UHJvcHMpID0+IHtcclxuICBjb25zdCBTVkcgPSB3aW5kb3cuU1ZHXHJcbiAgY29uc3QgeyBjbGFzc05hbWUsIC4uLm90aGVycyB9ID0gcHJvcHNcclxuXHJcbiAgY29uc3QgY2xhc3NlcyA9IGNsYXNzTmFtZXMoJ2ppbXUtaWNvbiBqaW11LWljb24tY29tcG9uZW50JywgY2xhc3NOYW1lKVxyXG4gIGlmICghU1ZHKSByZXR1cm4gPHN2ZyBjbGFzc05hbWU9e2NsYXNzZXN9IHsuLi5vdGhlcnMgYXMgYW55fSAvPlxyXG4gIHJldHVybiA8U1ZHIGNsYXNzTmFtZT17Y2xhc3Nlc30gc3JjPXtzcmN9IHsuLi5vdGhlcnN9IC8+XHJcbn1cclxuIiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX19hcmNnaXNfY29yZV9sYXllcnNfTGF5ZXJfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfX2FyY2dpc19jb3JlX3BvcnRhbF9Qb3J0YWxJdGVtX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfYXJjZ2lzX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X3RoZW1lX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfdWlfXzsiLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbl9fd2VicGFja19yZXF1aXJlX18ubiA9IChtb2R1bGUpID0+IHtcblx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG5cdFx0KCkgPT4gKG1vZHVsZVsnZGVmYXVsdCddKSA6XG5cdFx0KCkgPT4gKG1vZHVsZSk7XG5cdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsIHsgYTogZ2V0dGVyIH0pO1xuXHRyZXR1cm4gZ2V0dGVyO1xufTsiLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsImltcG9ydCB7XHJcbiAgUmVhY3QsXHJcbiAgQWxsV2lkZ2V0UHJvcHMsXHJcbiAgRGF0YVNvdXJjZUNvbXBvbmVudCxcclxuICBEYXRhU291cmNlLFxyXG4gIERhdGFTb3VyY2VTdGF0dXMsXHJcbiAgRmVhdHVyZUxheWVyUXVlcnlQYXJhbXMsXHJcbiAgRGF0YVJlY29yZFxyXG59IGZyb20gJ2ppbXUtY29yZSc7XHJcbmltcG9ydCB7IHVzZVRoZW1lIH0gZnJvbSAnamltdS10aGVtZSc7XHJcbmltcG9ydCB7IEppbXVNYXBWaWV3Q29tcG9uZW50LCBKaW11TWFwVmlldywgTWFwVmlld01hbmFnZXIgfSBmcm9tICdqaW11LWFyY2dpcyc7XHJcbmltcG9ydCB7IEJ1dHRvbiwgVGV4dElucHV0IH0gZnJvbSAnamltdS11aSc7XHJcbmltcG9ydCB7IFBsdXNPdXRsaW5lZCB9IGZyb20gJ2ppbXUtaWNvbnMvb3V0bGluZWQvZWRpdG9yL3BsdXMnO1xyXG5pbXBvcnQgeyBUcmFzaE91dGxpbmVkIH0gZnJvbSAnamltdS1pY29ucy9vdXRsaW5lZC9lZGl0b3IvdHJhc2gnO1xyXG5pbXBvcnQgeyBTZWFyY2hPdXRsaW5lZCB9IGZyb20gJ2ppbXUtaWNvbnMvb3V0bGluZWQvZWRpdG9yL3NlYXJjaCc7XHJcbmltcG9ydCBMYXllciBmcm9tICdAYXJjZ2lzL2NvcmUvbGF5ZXJzL0xheWVyJztcclxuaW1wb3J0IFBvcnRhbEl0ZW0gZnJvbSAnQGFyY2dpcy9jb3JlL3BvcnRhbC9Qb3J0YWxJdGVtJztcclxuXHJcbmludGVyZmFjZSBOb0Fydm9yZSB7XHJcbiAgY2hhdmU6IHN0cmluZztcclxuICB0aXR1bG86IHN0cmluZztcclxuICB0aXBvOiAncGFzdGEnIHwgJ2NhbWFkYSc7XHJcbiAgb3JpZ2Vucz86IHN0cmluZ1tdO1xyXG4gIGZpbGhvczogTm9BcnZvcmVbXTtcclxufVxyXG5cclxuZnVuY3Rpb24gcGVnYXJDYW1wbyhhdHRyczogUmVjb3JkPHN0cmluZywgYW55PiwgY2FuZGlkYXRvczogc3RyaW5nW10pOiBzdHJpbmcge1xyXG4gIGNvbnN0IGNoYXZlcyA9IE9iamVjdC5rZXlzKGF0dHJzIHx8IHt9KTtcclxuICBmb3IgKGNvbnN0IGNhbmRpZGF0byBvZiBjYW5kaWRhdG9zKSB7XHJcbiAgICBjb25zdCBlbmNvbnRyYWRhID0gY2hhdmVzLmZpbmQoayA9PiBrLnRvTG93ZXJDYXNlKCkgPT09IGNhbmRpZGF0by50b0xvd2VyQ2FzZSgpKTtcclxuICAgIGlmIChlbmNvbnRyYWRhICYmIGF0dHJzW2VuY29udHJhZGFdICE9PSBudWxsICYmIGF0dHJzW2VuY29udHJhZGFdICE9PSB1bmRlZmluZWQpIHtcclxuICAgICAgcmV0dXJuIFN0cmluZyhhdHRyc1tlbmNvbnRyYWRhXSkudHJpbSgpO1xyXG4gICAgfVxyXG4gIH1cclxuICByZXR1cm4gJyc7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIG5vcm1hbGl6YXJUZXh0byh0ZXh0bzogc3RyaW5nKTogc3RyaW5nIHtcclxuICByZXR1cm4gKHRleHRvIHx8ICcnKVxyXG4gICAgLm5vcm1hbGl6ZSgnTkZEJylcclxuICAgIC5yZXBsYWNlKC9bXFx1MDMwMC1cXHUwMzZmXS9nLCAnJylcclxuICAgIC50b0xvd2VyQ2FzZSgpO1xyXG59XHJcblxyXG5mdW5jdGlvbiBsaW1wYXJOb21lQ2FtYWRhKG5vbWU6IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgcmV0dXJuIG5vbWUucmVwbGFjZSgvXFxzKlxcKChWZWN0b3IgVGlsZXN8VGlsZXMpXFwpXFxzKiQvaSwgJycpLnRyaW0oKTtcclxufVxyXG5cclxuZnVuY3Rpb24gbW9udGFyQXJ2b3JlKHJlY29yZHM6IERhdGFSZWNvcmRbXSk6IE5vQXJ2b3JlW10ge1xyXG4gIGNvbnN0IHJhaXo6IE5vQXJ2b3JlW10gPSBbXTtcclxuXHJcbiAgcmVjb3Jkcy5mb3JFYWNoKChyZWNvcmQsIGlkeCkgPT4ge1xyXG4gICAgY29uc3QgYXR0cnMgPSByZWNvcmQuZ2V0RGF0YSgpO1xyXG5cclxuICAgIGNvbnN0IG4xID0gcGVnYXJDYW1wbyhhdHRycywgWyduaXZlbF8xJywgJ25pdmVsMScsICduaXZlbCAxJ10pO1xyXG4gICAgY29uc3QgbjIgPSBwZWdhckNhbXBvKGF0dHJzLCBbJ25pdmVsXzInLCAnbml2ZWwyJywgJ25pdmVsIDInXSk7XHJcbiAgICBjb25zdCBuMyA9IHBlZ2FyQ2FtcG8oYXR0cnMsIFsnbml2ZWxfMycsICduaXZlbDMnLCAnbml2ZWwgMyddKTtcclxuICAgIGNvbnN0IG5vbWVCcnV0byA9IHBlZ2FyQ2FtcG8oYXR0cnMsIFsnbm9tZScsICd0aXR1bG8nXSk7XHJcbiAgICBjb25zdCBvcmlnZW1CcnV0YSA9IHBlZ2FyQ2FtcG8oYXR0cnMsIFsnaWQnLCAnaXRlbV9pZCcsICd1cmxfb3VfaXRlbV9pZCcsICd1cmwnXSk7XHJcblxyXG4gICAgY29uc3Qgbm9tZSA9IGxpbXBhck5vbWVDYW1hZGEobm9tZUJydXRvKTtcclxuICAgIGNvbnN0IG9yaWdlbnNMaW5oYSA9IG9yaWdlbUJydXRhXHJcbiAgICAgIC5zcGxpdCgnLCcpXHJcbiAgICAgIC5tYXAocyA9PiBzLnRyaW0oKSlcclxuICAgICAgLmZpbHRlcihCb29sZWFuKTtcclxuXHJcbiAgICBjb25zdCBuaXZlaXMgPSBbbjEsIG4yLCBuM10uZmlsdGVyKEJvb2xlYW4pO1xyXG4gICAgbGV0IGxpc3RhQXR1YWwgPSByYWl6O1xyXG4gICAgbGV0IGNhbWluaG8gPSAnJztcclxuXHJcbiAgICBuaXZlaXMuZm9yRWFjaChub21lUGFzdGEgPT4ge1xyXG4gICAgICBjYW1pbmhvICs9ICcvJyArIG5vbWVQYXN0YTtcclxuICAgICAgbGV0IHBhc3RhID0gbGlzdGFBdHVhbC5maW5kKG4gPT4gbi50aXBvID09PSAncGFzdGEnICYmIG4udGl0dWxvID09PSBub21lUGFzdGEpO1xyXG5cclxuICAgICAgaWYgKCFwYXN0YSkge1xyXG4gICAgICAgIHBhc3RhID0ge1xyXG4gICAgICAgICAgY2hhdmU6IGNhbWluaG8sXHJcbiAgICAgICAgICB0aXR1bG86IG5vbWVQYXN0YSxcclxuICAgICAgICAgIHRpcG86ICdwYXN0YScsXHJcbiAgICAgICAgICBmaWxob3M6IFtdXHJcbiAgICAgICAgfTtcclxuICAgICAgICBsaXN0YUF0dWFsLnB1c2gocGFzdGEpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBsaXN0YUF0dWFsID0gcGFzdGEuZmlsaG9zO1xyXG4gICAgfSk7XHJcblxyXG4gICAgaWYgKG5vbWUgJiYgb3JpZ2Vuc0xpbmhhLmxlbmd0aCA+IDApIHtcclxuICAgICAgY29uc3QgY2FtYWRhRXhpc3RlbnRlID0gbGlzdGFBdHVhbC5maW5kKFxyXG4gICAgICAgIG4gPT4gbi50aXBvID09PSAnY2FtYWRhJyAmJiBuLnRpdHVsby50b0xvd2VyQ2FzZSgpID09PSBub21lLnRvTG93ZXJDYXNlKClcclxuICAgICAgKTtcclxuXHJcbiAgICAgIGlmIChjYW1hZGFFeGlzdGVudGUpIHtcclxuICAgICAgICBjYW1hZGFFeGlzdGVudGUub3JpZ2VucyA9IGNhbWFkYUV4aXN0ZW50ZS5vcmlnZW5zIHx8IFtdO1xyXG4gICAgICAgIG9yaWdlbnNMaW5oYS5mb3JFYWNoKG8gPT4ge1xyXG4gICAgICAgICAgaWYgKCFjYW1hZGFFeGlzdGVudGUub3JpZ2VucyEuaW5jbHVkZXMobykpIHtcclxuICAgICAgICAgICAgY2FtYWRhRXhpc3RlbnRlLm9yaWdlbnMhLnB1c2gobyk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgbGlzdGFBdHVhbC5wdXNoKHtcclxuICAgICAgICAgIGNoYXZlOiBgJHtjYW1pbmhvfS9jYW1hZGEtJHtpZHh9LSR7bm9tZX1gLFxyXG4gICAgICAgICAgdGl0dWxvOiBub21lLFxyXG4gICAgICAgICAgdGlwbzogJ2NhbWFkYScsXHJcbiAgICAgICAgICBvcmlnZW5zOiBvcmlnZW5zTGluaGEsXHJcbiAgICAgICAgICBmaWxob3M6IFtdXHJcbiAgICAgICAgfSk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9KTtcclxuXHJcbiAgcmV0dXJuIHJhaXo7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGZpbHRyYXJBcnZvcmUobm9zOiBOb0Fydm9yZVtdLCB0ZXJtb05vcm06IHN0cmluZyk6IE5vQXJ2b3JlW10ge1xyXG4gIGlmICghdGVybW9Ob3JtKSByZXR1cm4gbm9zO1xyXG5cclxuICBjb25zdCByZXN1bHRhZG86IE5vQXJ2b3JlW10gPSBbXTtcclxuICBub3MuZm9yRWFjaCgobm86IE5vQXJ2b3JlKTogdm9pZCA9PiB7XHJcbiAgICBpZiAobm8udGlwbyA9PT0gJ2NhbWFkYScpIHtcclxuICAgICAgaWYgKG5vcm1hbGl6YXJUZXh0byhuby50aXR1bG8pLmluY2x1ZGVzKHRlcm1vTm9ybSkpIHtcclxuICAgICAgICByZXN1bHRhZG8ucHVzaChubyk7XHJcbiAgICAgIH1cclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIC8vIFNlIG8gbm9tZSBkYSBwYXN0YS9jYXRlZ29yaWEgY29ycmVzcG9uZGVyIMOgIGJ1c2NhLCBtb3N0cmEgZWxhIGludGVpcmEgY29tIHRvZG9zIG9zIGZpbGhvc1xyXG4gICAgICBpZiAobm9ybWFsaXphclRleHRvKG5vLnRpdHVsbykuaW5jbHVkZXModGVybW9Ob3JtKSkge1xyXG4gICAgICAgIHJlc3VsdGFkby5wdXNoKG5vKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICBjb25zdCBmaWxob3NGaWx0cmFkb3MgPSBmaWx0cmFyQXJ2b3JlKG5vLmZpbGhvcywgdGVybW9Ob3JtKTtcclxuICAgICAgICBpZiAoZmlsaG9zRmlsdHJhZG9zLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgIHJlc3VsdGFkby5wdXNoKHsgLi4ubm8sIGZpbGhvczogZmlsaG9zRmlsdHJhZG9zIH0pO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH0pO1xyXG5cclxuICByZXR1cm4gcmVzdWx0YWRvO1xyXG59XHJcblxyXG5mdW5jdGlvbiBjYW1hZGFDb3JyZXNwb25kZShsYXllcjogYW55LCBvcmlnZW06IHN0cmluZyk6IGJvb2xlYW4ge1xyXG4gIGlmICghbGF5ZXIgfHwgIW9yaWdlbSkgcmV0dXJuIGZhbHNlO1xyXG4gIGlmIChsYXllci5fX2NhdGFsb2dvT3JpZ2VtID09PSBvcmlnZW0pIHJldHVybiB0cnVlO1xyXG5cclxuICBjb25zdCBvcmlnZW1Ob3JtID0gb3JpZ2VtLnRyaW0oKS5yZXBsYWNlKC9cXC8rJC8sICcnKS50b0xvd2VyQ2FzZSgpO1xyXG5cclxuICBjb25zdCBwb3J0YWxJZCA9IGxheWVyLnBvcnRhbEl0ZW0/LmlkPy50b0xvd2VyQ2FzZSgpO1xyXG4gIGlmIChwb3J0YWxJZCAmJiBwb3J0YWxJZCA9PT0gb3JpZ2VtTm9ybSkgcmV0dXJuIHRydWU7XHJcblxyXG4gIGNvbnN0IGxheWVyVXJsID0gKGxheWVyLnVybCB8fCAnJykudHJpbSgpLnJlcGxhY2UoL1xcLyskLywgJycpLnRvTG93ZXJDYXNlKCk7XHJcbiAgaWYgKGxheWVyVXJsKSB7XHJcbiAgICBpZiAobGF5ZXJVcmwgPT09IG9yaWdlbU5vcm0pIHJldHVybiB0cnVlO1xyXG4gICAgaWYgKHR5cGVvZiBsYXllci5sYXllcklkID09PSAnbnVtYmVyJyAmJiBgJHtsYXllclVybH0vJHtsYXllci5sYXllcklkfWAgPT09IG9yaWdlbU5vcm0pIHtcclxuICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICByZXR1cm4gZmFsc2U7XHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFdpZGdldENhdGFsb2dvQ2FtYWRhcyhwcm9wczogQWxsV2lkZ2V0UHJvcHM8YW55Pik6IFJlYWN0LlJlYWN0RWxlbWVudCB7XHJcbiAgY29uc3QgW2ppbXVNYXBWaWV3LCBzZXRKaW11TWFwVmlld10gPSBSZWFjdC51c2VTdGF0ZTxKaW11TWFwVmlldyB8IG51bGw+KG51bGwpO1xyXG4gIGNvbnN0IFtwYXN0YXNGZWNoYWRhcywgc2V0UGFzdGFzRmVjaGFkYXNdID0gUmVhY3QudXNlU3RhdGU8UmVjb3JkPHN0cmluZywgYm9vbGVhbj4+KHt9KTtcclxuICBjb25zdCBbY2FycmVnYW5kb0NhbWFkYSwgc2V0Q2FycmVnYW5kb0NhbWFkYV0gPSBSZWFjdC51c2VTdGF0ZTxzdHJpbmcgfCBudWxsPihudWxsKTtcclxuICBjb25zdCBbdGVybW9CdXNjYSwgc2V0VGVybW9CdXNjYV0gPSBSZWFjdC51c2VTdGF0ZTxzdHJpbmc+KCcnKTtcclxuICBjb25zdCBbLCBzZXRWZXJzYW9NYXBhXSA9IFJlYWN0LnVzZVN0YXRlPG51bWJlcj4oMCk7XHJcblxyXG4gIGNvbnN0IHRlbVRhYmVsYVNlbGVjaW9uYWRhID0gISEocHJvcHMudXNlRGF0YVNvdXJjZXMgJiYgcHJvcHMudXNlRGF0YVNvdXJjZXMubGVuZ3RoID4gMCk7XHJcbiAgY29uc3QgdGVybW9Ob3JtYWxpemFkbyA9IG5vcm1hbGl6YXJUZXh0byh0ZXJtb0J1c2NhLnRyaW0oKSk7XHJcbiAgY29uc3QgYnVzY2FBdGl2YSA9IHRlcm1vTm9ybWFsaXphZG8ubGVuZ3RoID4gMDtcclxuICBjb25zdCBidXNjYUNsYXNzZSA9IGBjYXRhbG9nby1idXNjYS0ke1N0cmluZyhwcm9wcy5pZCB8fCAnMCcpLnJlcGxhY2UoL1teYS16QS1aMC05Xy1dL2csICcnKX1gO1xyXG5cclxuICAvLyBDb25maWd1cmHDp8O1ZXMgZWRpdGFkYXMgbm8gcGFpbmVsIGxhdGVyYWxcclxuICBjb25zdCBjZmcgPSBwcm9wcy5jb25maWcgfHwge307XHJcbiAgY29uc3QgaW5pY2lhclJlY29saGlkbyA9ICEhY2ZnLnN0YXJ0Q29sbGFwc2VkO1xyXG4gIGNvbnN0IHRhbWFuaG9CYXNlID0gTnVtYmVyKGNmZy5mb250U2l6ZSkgfHwgMTM7XHJcbiAgY29uc3QgY29yU29tYnJhID0gY2ZnLnNoYWRvd0NvbG9yIHx8ICdyZ2JhKDAsIDAsIDAsIDAuNjUpJztcclxuICBjb25zdCBlc3RpbG9UZXh0b0NvbXVtOiBSZWFjdC5DU1NQcm9wZXJ0aWVzID0ge1xyXG4gICAgZm9udEZhbWlseTogY2ZnLmZvbnRGYW1pbHkgJiYgY2ZnLmZvbnRGYW1pbHkgIT09ICdpbmhlcml0JyA/IGNmZy5mb250RmFtaWx5IDogdW5kZWZpbmVkLFxyXG4gICAgY29sb3I6IGNmZy5mb250Q29sb3IgfHwgdW5kZWZpbmVkLFxyXG4gICAgZm9udFN0eWxlOiBjZmcuaXRhbGljID8gJ2l0YWxpYycgOiAnbm9ybWFsJyxcclxuICAgIHRleHREZWNvcmF0aW9uOiBjZmcudW5kZXJsaW5lID8gJ3VuZGVybGluZScgOiAnbm9uZScsXHJcbiAgICB0ZXh0VHJhbnNmb3JtOiBjZmcudXBwZXJjYXNlID8gJ3VwcGVyY2FzZScgOiAnbm9uZScsXHJcbiAgICB0ZXh0U2hhZG93OiBjZmcudGV4dFNoYWRvdyA/IGAxcHggMXB4IDJweCAke2NvclNvbWJyYX1gIDogJ25vbmUnXHJcbiAgfTtcclxuXHJcbiAgUmVhY3QudXNlRWZmZWN0KCgpOiB2b2lkID0+IHtcclxuICAgIHNldFBhc3Rhc0ZlY2hhZGFzKHt9KTtcclxuICB9LCBbaW5pY2lhclJlY29saGlkb10pO1xyXG5cclxuICBjb25zdCBvYnRlckppbXVNYXBWaWV3QXRpdm8gPSAoKTogSmltdU1hcFZpZXcgfCBudWxsID0+IHtcclxuICAgIGlmIChqaW11TWFwVmlldz8udmlldykge1xyXG4gICAgICByZXR1cm4gamltdU1hcFZpZXc7XHJcbiAgICB9XHJcbiAgICBjb25zdCB0b2Rhc1ZpZXdzID0gTWFwVmlld01hbmFnZXIuZ2V0SW5zdGFuY2UoKS5nZXRBbGxKaW11TWFwVmlld3MoKTtcclxuICAgIGNvbnN0IHByaW1laXJhVmlldyA9IE9iamVjdC52YWx1ZXModG9kYXNWaWV3cyB8fCB7fSlbMF07XHJcbiAgICByZXR1cm4gKHByaW1laXJhVmlldyBhcyBKaW11TWFwVmlldykgfHwgbnVsbDtcclxuICB9O1xyXG5cclxuICBjb25zdCBvYnRlck1hcGFBdGl2byA9ICgpOiBhbnkgPT4gb2J0ZXJKaW11TWFwVmlld0F0aXZvKCk/LnZpZXc/Lm1hcDtcclxuXHJcbiAgUmVhY3QudXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGNvbnN0IG1hcGEgPSBvYnRlck1hcGFBdGl2bygpO1xyXG4gICAgaWYgKCFtYXBhKSByZXR1cm47XHJcblxyXG4gICAgY29uc3QgYXR1YWxpemFyID0gKCk6IHZvaWQgPT4gc2V0VmVyc2FvTWFwYSgodjogbnVtYmVyKTogbnVtYmVyID0+IHYgKyAxKTtcclxuICAgIGF0dWFsaXphcigpO1xyXG5cclxuICAgIGNvbnN0IGhhbmRsZSA9IG1hcGEuYWxsTGF5ZXJzLm9uKCdjaGFuZ2UnLCBhdHVhbGl6YXIpO1xyXG4gICAgcmV0dXJuICgpOiB2b2lkID0+IHtcclxuICAgICAgaGFuZGxlLnJlbW92ZSgpO1xyXG4gICAgfTtcclxuICB9LCBbamltdU1hcFZpZXddKTtcclxuXHJcbiAgY29uc3QgZW5jb250cmFyQ2FtYWRhc05vTWFwYSA9IChvcmlnZW5zPzogc3RyaW5nW10pOiBMYXllcltdID0+IHtcclxuICAgIGNvbnN0IG1hcGFBdHVhbCA9IG9idGVyTWFwYUF0aXZvKCk7XHJcbiAgICBpZiAoIW1hcGFBdHVhbCB8fCAhb3JpZ2VucyB8fCBvcmlnZW5zLmxlbmd0aCA9PT0gMCkgcmV0dXJuIFtdO1xyXG5cclxuICAgIGNvbnN0IGVuY29udHJhZGFzOiBMYXllcltdID0gW107XHJcbiAgICBtYXBhQXR1YWwuYWxsTGF5ZXJzLmZvckVhY2goKGxheWVyOiBhbnkpOiB2b2lkID0+IHtcclxuICAgICAgY29uc3Qgbm9CYXNlbWFwID1cclxuICAgICAgICBtYXBhQXR1YWwuYmFzZW1hcD8uYmFzZUxheWVycz8uaW5jbHVkZXMobGF5ZXIpIHx8XHJcbiAgICAgICAgbWFwYUF0dWFsLmJhc2VtYXA/LnJlZmVyZW5jZUxheWVycz8uaW5jbHVkZXMobGF5ZXIpO1xyXG4gICAgICBpZiAoIW5vQmFzZW1hcCAmJiBvcmlnZW5zLnNvbWUoKG86IHN0cmluZyk6IGJvb2xlYW4gPT4gY2FtYWRhQ29ycmVzcG9uZGUobGF5ZXIsIG8pKSkge1xyXG4gICAgICAgIGVuY29udHJhZGFzLnB1c2gobGF5ZXIgYXMgTGF5ZXIpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICByZXR1cm4gZW5jb250cmFkYXM7XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgYWx0ZXJuYXJQYXN0YSA9IChjaGF2ZTogc3RyaW5nKTogdm9pZCA9PiB7XHJcbiAgICBzZXRQYXN0YXNGZWNoYWRhcyhwcmV2ID0+IHtcclxuICAgICAgY29uc3QgYXR1YWwgPSBwcmV2W2NoYXZlXSAhPT0gdW5kZWZpbmVkID8gcHJldltjaGF2ZV0gOiBpbmljaWFyUmVjb2xoaWRvO1xyXG4gICAgICByZXR1cm4geyAuLi5wcmV2LCBbY2hhdmVdOiAhYXR1YWwgfTtcclxuICAgIH0pO1xyXG4gIH07XHJcblxyXG4gIGFzeW5jIGZ1bmN0aW9uIGFkaWNpb25hckFvTWFwYShjaGF2ZTogc3RyaW5nLCBvcmlnZW5zOiBzdHJpbmdbXSk6IFByb21pc2U8dm9pZD4ge1xyXG4gICAgY29uc3Qgam12ID0gb2J0ZXJKaW11TWFwVmlld0F0aXZvKCk7XHJcbiAgICBjb25zdCBtYXBhQXR1YWwgPSBqbXY/LnZpZXc/Lm1hcDtcclxuXHJcbiAgICBpZiAoIW1hcGFBdHVhbCkge1xyXG4gICAgICBhbGVydCgnTmVuaHVtIG1hcGEgZW5jb250cmFkbyBuYSB0ZWxhLiBTZWxlY2lvbmUgbyB3aWRnZXQgZGUgTWFwYSBuYXMgY29uZmlndXJhw6fDtWVzLicpO1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKCFvcmlnZW5zIHx8IG9yaWdlbnMubGVuZ3RoID09PSAwKSByZXR1cm47XHJcblxyXG4gICAgc2V0Q2FycmVnYW5kb0NhbWFkYShjaGF2ZSk7XHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCBqYU5vTWFwYSA9IGVuY29udHJhckNhbWFkYXNOb01hcGEob3JpZ2Vucyk7XHJcbiAgICAgIGxldCBleHRlbnNhb1pvb206IGFueSA9IG51bGw7XHJcblxyXG4gICAgICBmb3IgKGNvbnN0IG9yaWdlbSBvZiBvcmlnZW5zKSB7XHJcbiAgICAgICAgaWYgKGphTm9NYXBhLnNvbWUoKGw6IExheWVyKTogYm9vbGVhbiA9PiBjYW1hZGFDb3JyZXNwb25kZShsLCBvcmlnZW0pKSkgY29udGludWU7XHJcblxyXG4gICAgICAgIGxldCBub3ZhQ2FtYWRhOiBMYXllcjtcclxuICAgICAgICBpZiAob3JpZ2VtLnN0YXJ0c1dpdGgoJ2h0dHAnKSkge1xyXG4gICAgICAgICAgbm92YUNhbWFkYSA9IGF3YWl0IExheWVyLmZyb21BcmNHSVNTZXJ2ZXJVcmwoeyB1cmw6IG9yaWdlbSB9KTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgbm92YUNhbWFkYSA9IGF3YWl0IExheWVyLmZyb21Qb3J0YWxJdGVtKHtcclxuICAgICAgICAgICAgcG9ydGFsSXRlbTogbmV3IFBvcnRhbEl0ZW0oeyBpZDogb3JpZ2VtIH0pXHJcbiAgICAgICAgICB9KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIChub3ZhQ2FtYWRhIGFzIGFueSkuX19jYXRhbG9nb09yaWdlbSA9IG9yaWdlbTtcclxuXHJcbiAgICAgICAgaWYgKG5vdmFDYW1hZGEudHlwZSA9PT0gJ3RpbGUnIHx8IGNmZy56b29tT25BZGQpIHtcclxuICAgICAgICAgIGF3YWl0IG5vdmFDYW1hZGEubG9hZCgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gU2UgZm9yIGNhbWFkYSBkZSBUaWxlcywgaGFiaWxpdGEgcG9wLXVwcyBuYXMgc3ViY2FtYWRhc1xyXG4gICAgICAgIGlmIChub3ZhQ2FtYWRhLnR5cGUgPT09ICd0aWxlJykge1xyXG4gICAgICAgICAgY29uc3Qgc3VibGF5ZXJzID0gKG5vdmFDYW1hZGEgYXMgYW55KS5hbGxTdWJsYXllcnMgfHwgKG5vdmFDYW1hZGEgYXMgYW55KS5zdWJsYXllcnM7XHJcblxyXG4gICAgICAgICAgaWYgKHN1YmxheWVycyAmJiB0eXBlb2Ygc3VibGF5ZXJzLmZvckVhY2ggPT09ICdmdW5jdGlvbicpIHtcclxuICAgICAgICAgICAgY29uc3QgcHJvbWVzc2FzOiBQcm9taXNlPGFueT5bXSA9IFtdO1xyXG4gICAgICAgICAgICBzdWJsYXllcnMuZm9yRWFjaCgoc3ViOiBhbnkpOiB2b2lkID0+IHtcclxuICAgICAgICAgICAgICBzdWIucG9wdXBFbmFibGVkID0gdHJ1ZTtcclxuICAgICAgICAgICAgICBpZiAoIXN1Yi5wb3B1cFRlbXBsYXRlKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBwID0gKHR5cGVvZiBzdWIubG9hZCA9PT0gJ2Z1bmN0aW9uJyA/IHN1Yi5sb2FkKCkgOiBQcm9taXNlLnJlc29sdmUoKSlcclxuICAgICAgICAgICAgICAgICAgLnRoZW4oKCk6IHZvaWQgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIGlmICghc3ViLnBvcHVwVGVtcGxhdGUgJiYgdHlwZW9mIHN1Yi5jcmVhdGVQb3B1cFRlbXBsYXRlID09PSAnZnVuY3Rpb24nKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICBzdWIucG9wdXBUZW1wbGF0ZSA9IHN1Yi5jcmVhdGVQb3B1cFRlbXBsYXRlKCk7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAgICAgICAuY2F0Y2goKCk6IHZvaWQgPT4ge30pO1xyXG4gICAgICAgICAgICAgICAgcHJvbWVzc2FzLnB1c2gocCk7XHJcbiAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgYXdhaXQgUHJvbWlzZS5hbGwocHJvbWVzc2FzKTtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIG1hcGFBdHVhbC5hZGQobm92YUNhbWFkYSk7XHJcblxyXG4gICAgICAgIC8vIENhcHR1cmEgYSBleHRlbnPDo28gZGEgY2FtYWRhIHBhcmEgZGFyIHpvb21cclxuICAgICAgICBpZiAoY2ZnLnpvb21PbkFkZCAmJiAhZXh0ZW5zYW9ab29tKSB7XHJcbiAgICAgICAgICBpZiAobm92YUNhbWFkYS5mdWxsRXh0ZW50KSB7XHJcbiAgICAgICAgICAgIGV4dGVuc2FvWm9vbSA9IG5vdmFDYW1hZGEuZnVsbEV4dGVudDtcclxuICAgICAgICAgIH0gZWxzZSBpZiAodHlwZW9mIChub3ZhQ2FtYWRhIGFzIGFueSkucXVlcnlFeHRlbnQgPT09ICdmdW5jdGlvbicpIHtcclxuICAgICAgICAgICAgY29uc3QgZXh0UmVzID0gYXdhaXQgKG5vdmFDYW1hZGEgYXMgYW55KS5xdWVyeUV4dGVudCgpLmNhdGNoKCgpOiBhbnkgPT4gbnVsbCk7XHJcbiAgICAgICAgICAgIGlmIChleHRSZXM/LmV4dGVudCkgZXh0ZW5zYW9ab29tID0gZXh0UmVzLmV4dGVudDtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGlmIChjZmcuem9vbU9uQWRkICYmIGV4dGVuc2FvWm9vbSAmJiBqbXY/LnZpZXcpIHtcclxuICAgICAgICBqbXYudmlldy5nb1RvKGV4dGVuc2FvWm9vbSkuY2F0Y2goKCk6IHZvaWQgPT4ge30pO1xyXG4gICAgICB9XHJcbiAgICB9IGNhdGNoIChlcnIpIHtcclxuICAgICAgY29uc29sZS5lcnJvcignRXJybyBhbyBhZGljaW9uYXIgY2FtYWRhOicsIGVycik7XHJcbiAgICAgIGFsZXJ0KCdFcnJvIGFvIGFkaWNpb25hciBhIGNhbWFkYSBhbyBtYXBhLiBWZXJpZmlxdWUgbyBjb25zb2xlIChGMTIpLicpO1xyXG4gICAgfSBmaW5hbGx5IHtcclxuICAgICAgc2V0Q2FycmVnYW5kb0NhbWFkYShudWxsKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGZ1bmN0aW9uIHJlbW92ZXJEb01hcGEoY2FtYWRhczogTGF5ZXJbXSk6IHZvaWQge1xyXG4gICAgY29uc3QgbWFwYUF0dWFsID0gb2J0ZXJNYXBhQXRpdm8oKTtcclxuICAgIGlmICghbWFwYUF0dWFsIHx8ICFjYW1hZGFzIHx8IGNhbWFkYXMubGVuZ3RoID09PSAwKSByZXR1cm47XHJcblxyXG4gICAgY2FtYWRhcy5mb3JFYWNoKChjYW1hZGE6IExheWVyKTogdm9pZCA9PiB7XHJcbiAgICAgIGlmIChtYXBhQXR1YWwubGF5ZXJzLmluY2x1ZGVzKGNhbWFkYSkpIHtcclxuICAgICAgICBtYXBhQXR1YWwucmVtb3ZlKGNhbWFkYSk7XHJcbiAgICAgIH0gZWxzZSBpZiAoY2FtYWRhLnBhcmVudCAmJiB0eXBlb2YgKGNhbWFkYS5wYXJlbnQgYXMgYW55KS5yZW1vdmUgPT09ICdmdW5jdGlvbicpIHtcclxuICAgICAgICAoY2FtYWRhLnBhcmVudCBhcyBhbnkpLnJlbW92ZShjYW1hZGEpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIGZ1bmN0aW9uIHJlbmRlcml6YXJOb3Mobm9zOiBOb0Fydm9yZVtdLCBuaXZlbCA9IDApOiBSZWFjdC5SZWFjdE5vZGUge1xyXG4gICAgY29uc3QgZXN0aWxvQm90YW9BY2FvOiBSZWFjdC5DU1NQcm9wZXJ0aWVzID0ge1xyXG4gICAgICB3aWR0aDogJzM0cHgnLFxyXG4gICAgICBtaW5XaWR0aDogJzM0cHgnLFxyXG4gICAgICBoZWlnaHQ6ICcyNHB4JyxcclxuICAgICAgcGFkZGluZzogMCxcclxuICAgICAgZGlzcGxheTogJ2lubGluZS1mbGV4JyxcclxuICAgICAgYWxpZ25JdGVtczogJ2NlbnRlcicsXHJcbiAgICAgIGp1c3RpZnlDb250ZW50OiAnY2VudGVyJyxcclxuICAgICAgZmxleFNocmluazogMCxcclxuICAgICAgbGluZUhlaWdodDogMVxyXG4gICAgfTtcclxuXHJcbiAgICByZXR1cm4gbm9zLm1hcCgobm86IE5vQXJ2b3JlKTogUmVhY3QuUmVhY3RFbGVtZW50ID0+IHtcclxuICAgICAgY29uc3QgcmVjdW8gPSBuaXZlbCAqIDE2O1xyXG5cclxuICAgICAgaWYgKG5vLnRpcG8gPT09ICdwYXN0YScpIHtcclxuICAgICAgICBjb25zdCBlc3RhRmVjaGFkYSA9IHBhc3Rhc0ZlY2hhZGFzW25vLmNoYXZlXSAhPT0gdW5kZWZpbmVkID8gcGFzdGFzRmVjaGFkYXNbbm8uY2hhdmVdIDogaW5pY2lhclJlY29saGlkbztcclxuICAgICAgICBjb25zdCBmZWNoYWRhID0gIWJ1c2NhQXRpdmEgJiYgZXN0YUZlY2hhZGE7XHJcbiAgICAgICAgcmV0dXJuIChcclxuICAgICAgICAgIDxkaXYga2V5PXtuby5jaGF2ZX0+XHJcbiAgICAgICAgICAgIDxkaXZcclxuICAgICAgICAgICAgICBvbkNsaWNrPXsoKTogdm9pZCA9PiBhbHRlcm5hclBhc3RhKG5vLmNoYXZlKX1cclxuICAgICAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICAgICAgLi4uZXN0aWxvVGV4dG9Db211bSxcclxuICAgICAgICAgICAgICAgIGZvbnRTaXplOiBgJHt0YW1hbmhvQmFzZX1weGAsXHJcbiAgICAgICAgICAgICAgICBmb250V2VpZ2h0OiBjZmcuYm9sZCA/IDcwMCA6IDYwMCxcclxuICAgICAgICAgICAgICAgIHBhZGRpbmc6ICc2cHggOHB4JyxcclxuICAgICAgICAgICAgICAgIHBhZGRpbmdMZWZ0OiBgJHs4ICsgcmVjdW99cHhgLFxyXG4gICAgICAgICAgICAgICAgY3Vyc29yOiAncG9pbnRlcicsXHJcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiAnZmxleCcsXHJcbiAgICAgICAgICAgICAgICBhbGlnbkl0ZW1zOiAnY2VudGVyJyxcclxuICAgICAgICAgICAgICAgIGdhcDogJzZweCcsXHJcbiAgICAgICAgICAgICAgICB1c2VyU2VsZWN0OiAnbm9uZScsXHJcbiAgICAgICAgICAgICAgICBib3JkZXJCb3R0b206ICcxcHggc29saWQgcmdiYSgxMjgsMTI4LDEyOCwwLjE1KSdcclxuICAgICAgICAgICAgICB9fVxyXG4gICAgICAgICAgICA+XHJcbiAgICAgICAgICAgICAgPHNwYW4+e2ZlY2hhZGEgPyAn4pa4JyA6ICfilr4nfTwvc3Bhbj5cclxuICAgICAgICAgICAgICA8c3Bhbj57bm8udGl0dWxvfTwvc3Bhbj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIHshZmVjaGFkYSAmJiBuby5maWxob3MubGVuZ3RoID4gMCAmJiByZW5kZXJpemFyTm9zKG5vLmZpbGhvcywgbml2ZWwgKyAxKX1cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICk7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgY29uc3QgY2FycmVnYW5kbyA9IGNhcnJlZ2FuZG9DYW1hZGEgPT09IG5vLmNoYXZlO1xyXG4gICAgICAgIGNvbnN0IGNhbWFkYXNOb01hcGEgPSBlbmNvbnRyYXJDYW1hZGFzTm9NYXBhKG5vLm9yaWdlbnMpO1xyXG5cclxuICAgICAgICByZXR1cm4gKFxyXG4gICAgICAgICAgPGRpdlxyXG4gICAgICAgICAgICBrZXk9e25vLmNoYXZlfVxyXG4gICAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICAgIC4uLmVzdGlsb1RleHRvQ29tdW0sXHJcbiAgICAgICAgICAgICAgZm9udFNpemU6IGAke01hdGgubWF4KDksIHRhbWFuaG9CYXNlIC0gMSl9cHhgLFxyXG4gICAgICAgICAgICAgIGZvbnRXZWlnaHQ6IGNmZy5ib2xkID8gNzAwIDogNDAwLFxyXG4gICAgICAgICAgICAgIHBhZGRpbmc6ICc1cHggOHB4JyxcclxuICAgICAgICAgICAgICBwYWRkaW5nTGVmdDogYCR7OCArIHJlY3VvfXB4YCxcclxuICAgICAgICAgICAgICBkaXNwbGF5OiAnZmxleCcsXHJcbiAgICAgICAgICAgICAgYWxpZ25JdGVtczogJ2NlbnRlcicsXHJcbiAgICAgICAgICAgICAganVzdGlmeUNvbnRlbnQ6ICdzcGFjZS1iZXR3ZWVuJyxcclxuICAgICAgICAgICAgICBnYXA6ICc4cHgnLFxyXG4gICAgICAgICAgICAgIGJvcmRlckJvdHRvbTogJzFweCBzb2xpZCByZ2JhKDEyOCwxMjgsMTI4LDAuMSknXHJcbiAgICAgICAgICAgIH19XHJcbiAgICAgICAgICA+XHJcbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPXt7IHdvcmRCcmVhazogJ2JyZWFrLXdvcmQnIH19Pntuby50aXR1bG99PC9zcGFuPlxyXG5cclxuICAgICAgICAgICAge2NhbWFkYXNOb01hcGEubGVuZ3RoID4gMCA/IChcclxuICAgICAgICAgICAgICA8QnV0dG9uXHJcbiAgICAgICAgICAgICAgICBpY29uXHJcbiAgICAgICAgICAgICAgICBzaXplPVwic21cIlxyXG4gICAgICAgICAgICAgICAgdHlwZT1cImRhbmdlclwiXHJcbiAgICAgICAgICAgICAgICB0aXRsZT1cIlJlbW92ZXIgZG8gTWFwYVwiXHJcbiAgICAgICAgICAgICAgICBzdHlsZT17ZXN0aWxvQm90YW9BY2FvfVxyXG4gICAgICAgICAgICAgICAgb25DbGljaz17KCk6IHZvaWQgPT4gcmVtb3ZlckRvTWFwYShjYW1hZGFzTm9NYXBhKX1cclxuICAgICAgICAgICAgICA+XHJcbiAgICAgICAgICAgICAgICA8VHJhc2hPdXRsaW5lZCBzaXplPXsxNH0gc3R5bGU9e3sgbWFyZ2luOiAwIH19IC8+XHJcbiAgICAgICAgICAgICAgPC9CdXR0b24+XHJcbiAgICAgICAgICAgICkgOiAoXHJcbiAgICAgICAgICAgICAgPEJ1dHRvblxyXG4gICAgICAgICAgICAgICAgaWNvblxyXG4gICAgICAgICAgICAgICAgc2l6ZT1cInNtXCJcclxuICAgICAgICAgICAgICAgIHR5cGU9XCJwcmltYXJ5XCJcclxuICAgICAgICAgICAgICAgIGRpc2FibGVkPXtjYXJyZWdhbmRvfVxyXG4gICAgICAgICAgICAgICAgdGl0bGU9XCJBZGljaW9uYXIgYW8gTWFwYVwiXHJcbiAgICAgICAgICAgICAgICBzdHlsZT17ZXN0aWxvQm90YW9BY2FvfVxyXG4gICAgICAgICAgICAgICAgb25DbGljaz17KCk6IHZvaWQgPT4ge1xyXG4gICAgICAgICAgICAgICAgICB2b2lkIGFkaWNpb25hckFvTWFwYShuby5jaGF2ZSwgbm8ub3JpZ2VucyB8fCBbXSk7XHJcbiAgICAgICAgICAgICAgICB9fVxyXG4gICAgICAgICAgICAgID5cclxuICAgICAgICAgICAgICAgIHtjYXJyZWdhbmRvID8gJy4uLicgOiA8UGx1c091dGxpbmVkIHNpemU9ezE0fSBzdHlsZT17eyBtYXJnaW46IDAgfX0gLz59XHJcbiAgICAgICAgICAgICAgPC9CdXR0b24+XHJcbiAgICAgICAgICAgICl9XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICApO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIGNvbnN0IGRhdGFSZW5kZXIgPSAoZHM6IERhdGFTb3VyY2UpOiBSZWFjdC5SZWFjdE5vZGUgPT4ge1xyXG4gICAgaWYgKCFkcykge1xyXG4gICAgICByZXR1cm4gPGRpdiBzdHlsZT17eyBwYWRkaW5nOiA4LCBmb250U2l6ZTogMTIgfX0+QWd1YXJkYW5kbyB0YWJlbGEuLi48L2Rpdj47XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3Qgc3RhdHVzID0gZHMuZ2V0U3RhdHVzKCk7XHJcbiAgICBpZiAoc3RhdHVzID09PSBEYXRhU291cmNlU3RhdHVzLkxvYWRpbmcgfHwgc3RhdHVzID09PSBEYXRhU291cmNlU3RhdHVzLlVubG9hZGVkKSB7XHJcbiAgICAgIHJldHVybiA8ZGl2IHN0eWxlPXt7IHBhZGRpbmc6IDgsIGZvbnRTaXplOiAxMiB9fT5DYXJyZWdhbmRvIGNhdMOhbG9nby4uLjwvZGl2PjtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoc3RhdHVzID09PSBEYXRhU291cmNlU3RhdHVzLkxvYWRFcnJvcikge1xyXG4gICAgICByZXR1cm4gPGRpdiBzdHlsZT17eyBwYWRkaW5nOiA4LCBjb2xvcjogJyNlZjQ0NDQnLCBmb250U2l6ZTogMTIgfX0+RXJybyBhbyBjYXJyZWdhciBvcyByZWdpc3Ryb3MgZGEgdGFiZWxhLjwvZGl2PjtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCByZWNvcmRzID0gZHMuZ2V0UmVjb3JkcygpO1xyXG4gICAgaWYgKCFyZWNvcmRzIHx8IHJlY29yZHMubGVuZ3RoID09PSAwKSB7XHJcbiAgICAgIHJldHVybiA8ZGl2IHN0eWxlPXt7IHBhZGRpbmc6IDgsIGNvbG9yOiAnI2Y1OWUwYicsIGZvbnRTaXplOiAxMiB9fT5UYWJlbGEgY29uZWN0YWRhLCBtYXMgcmV0b3Jub3UgMCBsaW5oYXMuPC9kaXY+O1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IGFydm9yZSA9IG1vbnRhckFydm9yZShyZWNvcmRzKTtcclxuICAgIGlmIChhcnZvcmUubGVuZ3RoID09PSAwKSB7XHJcbiAgICAgIHJldHVybiA8ZGl2IHN0eWxlPXt7IHBhZGRpbmc6IDgsIGNvbG9yOiAnI2Y1OWUwYicsIGZvbnRTaXplOiAxMiB9fT5MaW5oYXMgbGlkYXMgKHtyZWNvcmRzLmxlbmd0aH0pLCBtYXMgb3MgY2FtcG9zIE5vbWUvSUQgbsOjbyBmb3JhbSBlbmNvbnRyYWRvcy48L2Rpdj47XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgYXJ2b3JlRmlsdHJhZGEgPSBmaWx0cmFyQXJ2b3JlKGFydm9yZSwgdGVybW9Ob3JtYWxpemFkbyk7XHJcbiAgICBpZiAoYnVzY2FBdGl2YSAmJiBhcnZvcmVGaWx0cmFkYS5sZW5ndGggPT09IDApIHtcclxuICAgICAgcmV0dXJuIChcclxuICAgICAgICA8ZGl2IHN0eWxlPXt7IHBhZGRpbmc6IDgsIG9wYWNpdHk6IDAuNzUsIGZvbnRTaXplOiAxMiB9fT5cclxuICAgICAgICAgIE5lbmh1bWEgY2FtYWRhIGVuY29udHJhZGEgcGFyYSBcInt0ZXJtb0J1c2NhLnRyaW0oKX1cIi5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICByZXR1cm4gPGRpdj57cmVuZGVyaXphck5vcyhhcnZvcmVGaWx0cmFkYSl9PC9kaXY+O1xyXG4gIH07XHJcblxyXG4gIGNvbnN0IHRlbU1hcGFTZWxlY2lvbmFkbyA9ICEhKHByb3BzLnVzZU1hcFdpZGdldElkcyAmJiBwcm9wcy51c2VNYXBXaWRnZXRJZHMubGVuZ3RoID4gMCk7XHJcbiAgY29uc3QgbWFwYURpc3Bvbml2ZWwgPSAhIW9idGVyTWFwYUF0aXZvKCk7XHJcbiAgY29uc3QgbW9zdHJhckF2aXNvTWFwYSA9ICF0ZW1NYXBhU2VsZWNpb25hZG8gJiYgIW1hcGFEaXNwb25pdmVsICYmICEhKHdpbmRvdyBhcyBhbnkpLmppbXVDb25maWc/LmlzQnVpbGRlcjtcclxuXHJcbiAgY29uc3QgdGhlbWUgPSB1c2VUaGVtZSgpO1xyXG4gIGNvbnN0IGNvckJhc2UgPSAodGhlbWU/LmNvbG9ycz8ucGFsZXR0ZT8ubGlnaHQ/LlsxMDBdIHx8ICcnKS50b0xvd2VyQ2FzZSgpO1xyXG4gIGNvbnN0IHRlbWFFc2N1cm8gPSBjb3JCYXNlLnN0YXJ0c1dpdGgoJyMwJykgfHwgY29yQmFzZS5zdGFydHNXaXRoKCcjMScpIHx8IGNvckJhc2Uuc3RhcnRzV2l0aCgnIzInKTtcclxuICBjb25zdCBjNDAwID0gdGhlbWU/LmNvbG9ycz8ucGFsZXR0ZT8ubGlnaHQ/Lls0MDBdO1xyXG4gIGNvbnN0IGM1MDAgPSB0aGVtZT8uY29sb3JzPy5wYWxldHRlPy5saWdodD8uWzUwMF07XHJcbiAgY29uc3QgZnVuZG9DYWJlY2FsaG9UZW1hID0gdGVtYUVzY3Vyb1xyXG4gICAgPyAoYzQwMCAmJiBjNTAwID8gYGNvbG9yLW1peChpbiBzcmdiLCAke2M0MDB9IDkwJSwgJHtjNTAwfSlgIDogJ3JnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCknKVxyXG4gICAgOiAodGhlbWU/LmNvbG9ycz8ucGFsZXR0ZT8ubGlnaHQ/LlsyMDBdIHx8ICdyZ2JhKDAsIDAsIDAsIDAuMDQpJyk7XHJcbiAgY29uc3QgZnVuZG9DYWJlY2FsaG8gPSBjZmcuaGVhZGVyQmdDb2xvciB8fCBmdW5kb0NhYmVjYWxob1RlbWE7XHJcblxyXG4gIHJldHVybiAoXHJcbiAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZmxleERpcmVjdGlvbjogJ2NvbHVtbicsIGhlaWdodDogJzEwMCUnIH19PlxyXG4gICAgICB7cHJvcHMudXNlTWFwV2lkZ2V0SWRzICYmIHByb3BzLnVzZU1hcFdpZGdldElkcy5sZW5ndGggPT09IDEgJiYgKFxyXG4gICAgICAgIDxKaW11TWFwVmlld0NvbXBvbmVudFxyXG4gICAgICAgICAgdXNlTWFwV2lkZ2V0SWQ9e3Byb3BzLnVzZU1hcFdpZGdldElkc1swXX1cclxuICAgICAgICAgIG9uQWN0aXZlVmlld0NoYW5nZT17KGptdjogSmltdU1hcFZpZXcpOiB2b2lkID0+IHNldEppbXVNYXBWaWV3KGptdil9XHJcbiAgICAgICAgLz5cclxuICAgICAgKX1cclxuXHJcbiAgICAgIHsvKiBDYWJlw6dhbGhvIHBhZHLDo28gY29tIGZ1bmRvIHNlZ3VpbmRvIGEgcGFsZXRhIGRvIHRlbWEgKG91IGNvciBlc2NvbGhpZGEpICovfVxyXG4gICAgICA8ZGl2XHJcbiAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgIGRpc3BsYXk6ICdmbGV4JyxcclxuICAgICAgICAgIGFsaWduSXRlbXM6ICdjZW50ZXInLFxyXG4gICAgICAgICAganVzdGlmeUNvbnRlbnQ6ICdzcGFjZS1iZXR3ZWVuJyxcclxuICAgICAgICAgIHBhZGRpbmc6ICc1cHggMTJweCcsXHJcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IGZ1bmRvQ2FiZWNhbGhvLFxyXG4gICAgICAgICAgYm9yZGVyQm90dG9tOiAnMXB4IHNvbGlkIHJnYmEoMTI4LCAxMjgsIDEyOCwgMC4yNSknLFxyXG4gICAgICAgICAgZmxleFNocmluazogMFxyXG4gICAgICAgIH19XHJcbiAgICAgID5cclxuICAgICAgICA8c3BhblxyXG4gICAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgICAgLi4uZXN0aWxvVGV4dG9Db211bSxcclxuICAgICAgICAgICAgZm9udFNpemU6IGAke3RhbWFuaG9CYXNlICsgM31weGAsXHJcbiAgICAgICAgICAgIGZvbnRXZWlnaHQ6IGNmZy5ib2xkID8gNzAwIDogNTAwXHJcbiAgICAgICAgICB9fVxyXG4gICAgICAgID5cclxuICAgICAgICAgIENhbWFkYXNcclxuICAgICAgICA8L3NwYW4+XHJcbiAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgey8qIENhbXBvIGRlIHBlc3F1aXNhIHNlbXByZSB2aXPDrXZlbCAqL31cclxuICAgICAgPGRpdiBjbGFzc05hbWU9e2J1c2NhQ2xhc3NlfSBzdHlsZT17eyBwYWRkaW5nOiAnNnB4IDhweCAwIDhweCcsIGZsZXhTaHJpbms6IDAgfX0+XHJcbiAgICAgICAgPHN0eWxlPntgXHJcbiAgICAgICAgICAuJHtidXNjYUNsYXNzZX0gLmppbXUtaW5wdXQge1xyXG4gICAgICAgICAgICBoZWlnaHQ6IGF1dG8gIWltcG9ydGFudDtcclxuICAgICAgICAgICAgbWluLWhlaWdodDogJHtNYXRoLm1heCgyOCwgdGFtYW5ob0Jhc2UgKyAxNil9cHggIWltcG9ydGFudDtcclxuICAgICAgICAgIH1cclxuICAgICAgICAgIC4ke2J1c2NhQ2xhc3NlfSBpbnB1dCB7XHJcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogJHt0YW1hbmhvQmFzZX1weCAhaW1wb3J0YW50O1xyXG4gICAgICAgICAgICBsaW5lLWhlaWdodDogMS40ICFpbXBvcnRhbnQ7XHJcbiAgICAgICAgICAgIGhlaWdodDogYXV0byAhaW1wb3J0YW50O1xyXG4gICAgICAgICAgICAke2NmZy5mb250RmFtaWx5ICYmIGNmZy5mb250RmFtaWx5ICE9PSAnaW5oZXJpdCcgPyBgZm9udC1mYW1pbHk6ICR7Y2ZnLmZvbnRGYW1pbHl9ICFpbXBvcnRhbnQ7YCA6ICcnfVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIGB9PC9zdHlsZT5cclxuICAgICAgICA8VGV4dElucHV0XHJcbiAgICAgICAgICB0eXBlPVwidGV4dFwiXHJcbiAgICAgICAgICBzaXplPVwic21cIlxyXG4gICAgICAgICAgcGxhY2Vob2xkZXI9XCJQZXNxdWlzYXIgY2FtYWRhLi4uXCJcclxuICAgICAgICAgIHZhbHVlPXt0ZXJtb0J1c2NhfVxyXG4gICAgICAgICAgb25DaGFuZ2U9eyhlOiBhbnkpOiB2b2lkID0+IHNldFRlcm1vQnVzY2EoZS50YXJnZXQudmFsdWUpfVxyXG4gICAgICAgICAgcHJlZml4PXs8U2VhcmNoT3V0bGluZWQgc2l6ZT17TWF0aC5tYXgoMTIsIHRhbWFuaG9CYXNlKX0gLz59XHJcbiAgICAgICAgICBhbGxvd0NsZWFyXHJcbiAgICAgICAgLz5cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICB7Lyogw4FyZWEgcm9sw6F2ZWwgZGEgw6Fydm9yZSAqL31cclxuICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBvdmVyZmxvd1k6ICdhdXRvJywgcGFkZGluZzogJzZweCcgfX0+XHJcbiAgICAgICAge21vc3RyYXJBdmlzb01hcGEgJiYgKFxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBwYWRkaW5nOiA4LCBjb2xvcjogJyNmNTllMGInLCBmb250U2l6ZTogMTIgfX0+XHJcbiAgICAgICAgICAgIOKaoO+4jyBTZWxlY2lvbmUgbyB3aWRnZXQgZGUgTWFwYSBuYXMgY29uZmlndXJhw6fDtWVzIGxhdGVyYWlzLlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgKX1cclxuXHJcbiAgICAgICAgeyF0ZW1UYWJlbGFTZWxlY2lvbmFkYSAmJiAoXHJcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IHBhZGRpbmc6IDgsIGNvbG9yOiAnI2Y1OWUwYicsIGZvbnRTaXplOiAxMiB9fT5cclxuICAgICAgICAgICAg4pqg77iPIFNlbGVjaW9uZSBhIHRhYmVsYSBkbyBjYXTDoWxvZ28gbmFzIGNvbmZpZ3VyYcOnw7VlcyBsYXRlcmFpcy5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICl9XHJcblxyXG4gICAgICAgIHt0ZW1UYWJlbGFTZWxlY2lvbmFkYSAmJiAoXHJcbiAgICAgICAgICA8RGF0YVNvdXJjZUNvbXBvbmVudFxyXG4gICAgICAgICAgICBrZXk9e3Byb3BzLnVzZURhdGFTb3VyY2VzWzBdLmRhdGFTb3VyY2VJZH1cclxuICAgICAgICAgICAgdXNlRGF0YVNvdXJjZT17cHJvcHMudXNlRGF0YVNvdXJjZXNbMF19XHJcbiAgICAgICAgICAgIHF1ZXJ5PXt7IHdoZXJlOiAnMT0xJywgb3V0RmllbGRzOiBbJyonXSwgcmV0dXJuR2VvbWV0cnk6IGZhbHNlLCBwYWdlU2l6ZTogMTAwMCB9IGFzIEZlYXR1cmVMYXllclF1ZXJ5UGFyYW1zfVxyXG4gICAgICAgICAgICB3aWRnZXRJZD17cHJvcHMuaWR9XHJcbiAgICAgICAgICA+XHJcbiAgICAgICAgICAgIHtkYXRhUmVuZGVyfVxyXG4gICAgICAgICAgPC9EYXRhU291cmNlQ29tcG9uZW50PlxyXG4gICAgICAgICl9XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgPC9kaXY+XHJcbiAgKTtcclxufVxuIGV4cG9ydCBmdW5jdGlvbiBfX3NldF93ZWJwYWNrX3B1YmxpY19wYXRoX18odXJsKSB7IF9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gdXJsIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=