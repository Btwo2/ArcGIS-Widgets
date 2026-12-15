System.register(
  [
    "jimu-core",
    "jimu-arcgis",
    "jimu-ui",
    "esri/layers/Layer",
    "esri/portal/PortalItem"
  ],
  function (e, t) {
    var a = {},
      n = {},
      o = {},
      r = {},
      i = {};

    return {
      setters: [
        function (e) {
          a.DataActionManager = e.DataActionManager;
          a.DataLevel = e.DataLevel;
          a.DataSourceComponent = e.DataSourceComponent;
          a.DataSourceManager = e.DataSourceManager;
          a.DataSourceStatus = e.DataSourceStatus;
          a.DataSourceTypes = e.DataSourceTypes;
          a.DataSourcesChangeMessage = e.DataSourcesChangeMessage;
          a.DataSourcesChangeType = e.DataSourcesChangeType;
          a.Immutable = e.Immutable;
          a.MessageManager = e.MessageManager;
          a.MutableStoreManager = e.MutableStoreManager;
          a.React = e.React;
          a.appActions = e.appActions;
          a.classNames = e.classNames;
          a.getAppStore = e.getAppStore;
        },
        function (e) {
          n.JimuMapViewComponent = e.JimuMapViewComponent;
          n.MapViewManager = e.MapViewManager;
        },
        function (e) {
          o.Button = e.Button;
          o.TextInput = e.TextInput;
        },
        function (e) {
          r.default = e.default;
        },
        function (e) {
          i.default = e.default;
        }
      ],
      execute: function () {
        e(
          (() => {
            var e = {
                662: (e) => {
                  e.exports =
                    '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M7.5 0a.5.5 0 0 0-.5.5V7H.5a.5.5 0 0 0 0 1H7v6.5a.5.5 0 0 0 1 0V8h6.5a.5.5 0 0 0 0-1H8V.5a.5.5 0 0 0-.5-.5"></path></svg>';
                },
                170: (e) => {
                  e.exports =
                    '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" fill-rule="evenodd" d="M12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0m-1.27 4.936a6.5 6.5 0 1 1 .707-.707l4.136 4.137a.5.5 0 1 1-.707.707z" clip-rule="evenodd"></path></svg>';
                },
                44: (e) => {
                  e.exports =
                    '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16"><path fill="#000" d="M6 6.5a.5.5 0 0 1 1 0v6a.5.5 0 0 1-1 0zM9.5 6a.5.5 0 0 0-.5.5v6a.5.5 0 0 0 1 0v-6a.5.5 0 0 0-.5-.5"></path><path fill="#000" fill-rule="evenodd" d="M11 0H5a1 1 0 0 0-1 1v2H.5a.5.5 0 0 0 0 1h1.6l.81 11.1a1 1 0 0 0 .995.9h8.19a1 1 0 0 0 .995-.9L13.9 4h1.6a.5.5 0 0 0 0-1H12V1a1 1 0 0 0-1-1m0 3V1H5v2zm1.895 1h-9.79l.8 11h8.19z" clip-rule="evenodd"></path></svg>';
                },
                815: (e) => {
                  "use strict";
                  e.exports = r;
                },
                803: (e) => {
                  "use strict";
                  e.exports = i;
                },
                686: (e) => {
                  "use strict";
                  e.exports = n;
                },
                244: (e) => {
                  "use strict";
                  e.exports = a;
                },
                321: (e) => {
                  "use strict";
                  e.exports = o;
                }
              },
              t = {};

            function l(a) {
              var n = t[a];
              if (void 0 !== n) return n.exports;
              var o = (t[a] = { exports: {} });
              return e[a](o, o.exports, l), o.exports;
            }

            l.n = (e) => {
              var t = e && e.__esModule ? () => e.default : () => e;
              return l.d(t, { a: t }), t;
            };
            l.d = (e, t) => {
              for (var a in t) {
                l.o(t, a) &&
                  !l.o(e, a) &&
                  Object.defineProperty(e, a, { enumerable: !0, get: t[a] });
              }
            };
            l.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
            l.r = (e) => {
              "undefined" != typeof Symbol &&
                Symbol.toStringTag &&
                Object.defineProperty(e, Symbol.toStringTag, {
                  value: "Module"
                });
              Object.defineProperty(e, "__esModule", { value: !0 });
            };
            l.p = "";

            var s = {};
            l.p = window.jimuConfig.baseUrl;

            (() => {
              "use strict";
              l.r(s);
              l.d(s, {
                __set_webpack_public_path__: () => j,
                default: () => O
              });

              var e = l(244),
                t = l(686),
                a = l(321),
                n = l(662),
                o = l.n(n),
                r = function (e, t) {
                  var a = {};
                  for (var n in e) {
                    Object.prototype.hasOwnProperty.call(e, n) &&
                      t.indexOf(n) < 0 &&
                      (a[n] = e[n]);
                  }
                  if (
                    null != e &&
                    "function" == typeof Object.getOwnPropertySymbols
                  ) {
                    var o = 0;
                    for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) {
                      t.indexOf(n[o]) < 0 &&
                        Object.prototype.propertyIsEnumerable.call(e, n[o]) &&
                        (a[n[o]] = e[n[o]]);
                    }
                  }
                  return a;
                };

              const i = (t) => {
                const a = window.SVG,
                  { className: n } = t,
                  i = r(t, ["className"]),
                  l = (0, e.classNames)("jimu-icon jimu-icon-component", n);
                return a
                  ? e.React.createElement(
                      a,
                      Object.assign({ className: l, src: o() }, i)
                    )
                  : e.React.createElement(
                      "svg",
                      Object.assign({ className: l }, i)
                    );
              };

              var c = l(44),
                u = l.n(c),
                d = function (e, t) {
                  var a = {};
                  for (var n in e) {
                    Object.prototype.hasOwnProperty.call(e, n) &&
                      t.indexOf(n) < 0 &&
                      (a[n] = e[n]);
                  }
                  if (
                    null != e &&
                    "function" == typeof Object.getOwnPropertySymbols
                  ) {
                    var o = 0;
                    for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) {
                      t.indexOf(n[o]) < 0 &&
                        Object.prototype.propertyIsEnumerable.call(e, n[o]) &&
                        (a[n[o]] = e[n[o]]);
                    }
                  }
                  return a;
                };

              const p = (t) => {
                const a = window.SVG,
                  { className: n } = t,
                  o = d(t, ["className"]),
                  r = (0, e.classNames)("jimu-icon jimu-icon-component", n);
                return a
                  ? e.React.createElement(
                      a,
                      Object.assign({ className: r, src: u() }, o)
                    )
                  : e.React.createElement(
                      "svg",
                      Object.assign({ className: r }, o)
                    );
              };

              var f = l(170),
                m = l.n(f),
                g = function (e, t) {
                  var a = {};
                  for (var n in e) {
                    Object.prototype.hasOwnProperty.call(e, n) &&
                      t.indexOf(n) < 0 &&
                      (a[n] = e[n]);
                  }
                  if (
                    null != e &&
                    "function" == typeof Object.getOwnPropertySymbols
                  ) {
                    var o = 0;
                    for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) {
                      t.indexOf(n[o]) < 0 &&
                        Object.prototype.propertyIsEnumerable.call(e, n[o]) &&
                        (a[n[o]] = e[n[o]]);
                    }
                  }
                  return a;
                };

              const v = (t) => {
                const a = window.SVG,
                  { className: n } = t,
                  o = g(t, ["className"]),
                  r = (0, e.classNames)("jimu-icon jimu-icon-component", n);
                return a
                  ? e.React.createElement(
                      a,
                      Object.assign({ className: r, src: m() }, o)
                    )
                  : e.React.createElement(
                      "svg",
                      Object.assign({ className: r }, o)
                    );
              };

              var h = l(815),
                y = l(803),
                w = function (e, t, a, n) {
                  return new (a || (a = Promise))(function (o, r) {
                    function i(e) {
                      try {
                        s(n.next(e));
                      } catch (e) {
                        r(e);
                      }
                    }
                    function l(e) {
                      try {
                        s(n.throw(e));
                      } catch (e) {
                        r(e);
                      }
                    }
                    function s(e) {
                      var t;
                      e.done
                        ? o(e.value)
                        : ((t = e.value),
                          t instanceof a
                            ? t
                            : new a(function (e) {
                                e(t);
                              })
                          ).then(i, l);
                    }
                    s((n = n.apply(e, t || [])).next());
                  });
                };

              if (
                "undefined" != typeof window &&
                !window.__catalogo_console_silenciado
              ) {
                window.__catalogo_console_silenciado = !0;
                const e = console.error,
                  t = console.warn;

                console.error = function (...t) {
                  const a = t
                    .map((e) =>
                      "string" == typeof e
                        ? e
                        : (null == e ? void 0 : e.message) || ""
                    )
                    .join(" ");
                  if (
                    !a.includes("create layer data source failed") &&
                    !a.includes("Can not find data source")
                  ) {
                    e.apply(console, t);
                  }
                };

                console.warn = function (...e) {
                  const a = e
                    .map((e) =>
                      "string" == typeof e
                        ? e
                        : (null == e ? void 0 : e.message) || ""
                    )
                    .join(" ");
                  if (
                    !a.includes("references big-integer field") &&
                    !a.includes(
                      "A valid 'field' could not be found for the provided template"
                    )
                  ) {
                    t.apply(console, e);
                  }
                };
              }

              function b({ size: t = 14 }) {
                return e.React.createElement(
                  "svg",
                  {
                    width: t,
                    height: t,
                    viewBox: "0 0 16 16",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    style: { margin: 0 }
                  },
                  e.React.createElement("path", {
                    d: "M8 1.5v8.5m0 0l-3-3m3 3l3-3M2 12.5v1a1 1 0 001 1h10a1 1 0 001-1v-1",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  })
                );
              }

              function S(e, t) {
                const a = Object.keys(e || {});
                for (const n of t) {
                  const t = a.find(
                    (e) => e.toLowerCase() === n.toLowerCase()
                  );
                  if (t && null !== e[t] && void 0 !== e[t]) {
                    return String(e[t]).trim();
                  }
                }
                return "";
              }

              function x(e) {
                return (e || "")
                  .normalize("NFD")
                  .replace(/[\u0300-\u036f]/g, "")
                  .toLowerCase();
              }

              function E(t) {
                const a = [];
                t.forEach((t, n) => {
                  const o = t.getData(),
                    r = S(o, ["nivel_1", "nivel1", "nivel 1"]),
                    i = S(o, ["nivel_2", "nivel2", "nivel 2"]),
                    l = S(o, ["nivel_3", "nivel3", "nivel 3"]),
                    s = S(o, ["nome", "titulo"]),
                    c = S(o, ["id", "item_id", "url_ou_item_id", "url"]),
                    u = (function (t) {
                      var a;
                      if (!t) return "";
                      const n = t.trim();
                      return n
                        ? n.startsWith("http://") || n.startsWith("https://")
                          ? n
                          : `${
                              (
                                (null ===
                                  (a = (0, e.getAppStore)().getState()) ||
                                void 0 === a
                                  ? void 0
                                  : a.portalUrl) || ""
                              ).replace(/\/+$/, "") ||
                              "https://www.arcgis.cnptia.embrapa.br/portal"
                            }/sharing/rest/content/items/${n}/data`
                        : "";
                    })(
                      S(o, [
                        "download",
                        "download_id",
                        "id_download",
                        "url_download",
                        "link_download"
                      ])
                    ),
                    d = (function (e) {
                      return e
                        .replace(/\s*\((Vector Tiles|Tiles)\)\s*$/i, "")
                        .trim();
                    })(s),
                    p = c
                      .split(",")
                      .map((e) => e.trim())
                      .filter(Boolean),
                    f = [r, i, l].filter(Boolean);

                  let m = a,
                    g = "";

                  f.forEach((e) => {
                    g += "/" + e;
                    let t = m.find(
                      (t) => "pasta" === t.tipo && t.titulo === e
                    );
                    if (!t) {
                      t = {
                        chave: g,
                        titulo: e,
                        tipo: "pasta",
                        filhos: []
                      };
                      m.push(t);
                    }
                    m = t.filhos;
                  });

                  if (d && p.length > 0) {
                    const e = m.find(
                      (e) =>
                        "camada" === e.tipo &&
                        e.titulo.toLowerCase() === d.toLowerCase()
                    );
                    if (e) {
                      e.origens = e.origens || [];
                      p.forEach((t) => {
                        if (!e.origens.includes(t)) {
                          e.origens.push(t);
                        }
                      });
                      if (u && !e.url_download) {
                        e.url_download = u;
                      }
                    } else {
                      m.push({
                        chave: `${g}/camada-${n}-${d}`,
                        titulo: d,
                        tipo: "camada",
                        origens: p,
                        url_download: u || void 0,
                        filhos: []
                      });
                    }
                  }
                });
                return a;
              }

              function M(e, t) {
                if (!t) return e;
                const a = [];
                e.forEach((e) => {
                  if ("camada" === e.tipo) {
                    if (x(e.titulo).includes(t)) {
                      a.push(e);
                    }
                  } else if (x(e.titulo).includes(t)) {
                    a.push(e);
                  } else {
                    const n = M(e.filhos, t);
                    if (n.length > 0) {
                      a.push(Object.assign(Object.assign({}, e), { filhos: n }));
                    }
                  }
                });
                return a;
              }

              function _(e, t) {
                var a, n;
                if (!e || !t) return !1;
                if (e.__catalogoOrigem === t) return !0;

                const o = t.trim().replace(/\/+$/, "").toLowerCase(),
                  r =
                    null ===
                      (n =
                        null === (a = e.portalItem) || void 0 === a
                          ? void 0
                          : a.id) || void 0 === n
                      ? void 0
                      : n.toLowerCase();

                if (r && r === o) return !0;

                const i = (e.url || "")
                  .trim()
                  .replace(/\/+$/, "")
                  .toLowerCase();

                if (i) {
                  if (i === o) return !0;
                  if ("number" == typeof e.layerId && `${i}/${e.layerId}` === o) {
                    return !0;
                  }
                }
                return !1;
              }

              function O(n) {
                var o;
                const [r, l] = e.React.useState(null),
                  [s, c] = e.React.useState({}),
                  [u, d] = e.React.useState(null),
                  [f, m] = e.React.useState(""),
                  [, g] = e.React.useState(0),
                  S = !!(n.useDataSources && n.useDataSources.length > 0),
                  O = x(f.trim()),
                  j = O.length > 0,
                  D = `catalogo-busca-${String(n.id || "0").replace(
                    /[^a-zA-Z0-9_-]/g,
                    ""
                  )}`,
                  I = n.config || {},
                  R = !!I.startCollapsed,
                  C = Number(I.fontSize) || 13,
                  L = I.shadowColor || "rgba(0, 0, 0, 0.65)",
                  A = {
                    fontFamily:
                      I.fontFamily && "inherit" !== I.fontFamily
                        ? I.fontFamily
                        : void 0,
                    color: I.fontColor || void 0,
                    fontStyle: I.italic ? "italic" : "normal",
                    textDecoration: I.underline ? "underline" : "none",
                    textTransform: I.uppercase ? "uppercase" : "none",
                    textShadow: I.textShadow ? `1px 1px 2px ${L}` : "none"
                  };

                e.React.useEffect(() => {
                  c({});
                }, [R]);

                const z = () => {
                  if (null == r ? void 0 : r.view) return r;
                  const e = t.MapViewManager.getInstance().getAllJimuMapViews();
                  return Object.values(e || {})[0] || null;
                };

                const $ = () => {
                  var e, t;
                  return null ===
                    (t = null === (e = z()) || void 0 === e ? void 0 : e.view) ||
                    void 0 === t
                    ? void 0
                    : t.map;
                };

                e.React.useEffect(() => {
                  const e = $();
                  if (!e) return;
                  const t = () => g((e) => e + 1);
                  t();
                  const a = e.allLayers.on("change", t);
                  return () => {
                    a.remove();
                  };
                }, [r]);

                const T = (e) => {
                  const t = $();
                  if (!t || !e || 0 === e.length) return [];
                  const a = [];
                  t.allLayers.forEach((n) => {
                    var o, r, i, l;
                    const noBasemap =
                      (null ===
                        (r =
                          null === (o = t.basemap) || void 0 === o
                            ? void 0
                            : o.baseLayers) || void 0 === r
                        ? void 0
                        : r.includes(n)) ||
                      (null ===
                        (l =
                          null === (i = t.basemap) || void 0 === i
                            ? void 0
                            : i.referenceLayers) || void 0 === l
                        ? void 0
                        : l.includes(n));
                    if (!noBasemap && e.some((e) => _(n, e))) {
                      a.push(n);
                    }
                  });
                  return a;
                };

                function V(e) {
                  try {
                    Array.from(
                      document.querySelectorAll(
                        '[role="tab"], .nav-item, .table-tab, .tab-title-wrapper'
                      )
                    ).forEach((t) => {
                      const a = (t.textContent || "").toLowerCase().trim();
                      if (
                        e.some((e) => {
                          if (!e) return !1;
                          const t = e.toLowerCase().trim();
                          return (
                            a.includes(t.slice(0, 15)) ||
                            (t.length > 5 && a.includes(t))
                          );
                        })
                      ) {
                        const e = t.querySelector(
                          'button, svg, .close, [aria-label*="close" i], [aria-label*="fechar" i], [data-icon="close"]'
                        );
                        if (e) {
                          const t = new MouseEvent("click", {
                            bubbles: !0,
                            cancelable: !0,
                            view: window
                          });
                          e.dispatchEvent(t);
                        }
                      }
                    });
                  } catch (e) {
                    console.warn("Aviso ao tentar fechar aba pelo DOM:", e);
                  }
                }

                function k(t, o = 0) {
                  const r = {
                    width: "34px",
                    minWidth: "34px",
                    height: "24px",
                    padding: 0,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    lineHeight: 1
                  };

                  return t.map((t) => {
                    const l = 16 * o;

                    if ("pasta" === t.tipo) {
                      const a = void 0 !== s[t.chave] ? s[t.chave] : R,
                        n = !j && a;

                      return e.React.createElement(
                        "div",
                        { key: t.chave },
                        e.React.createElement(
                          "div",
                          {
                            onClick: () => {
                              var e = t.chave;
                              c((t) => {
                                const a = void 0 !== t[e] ? t[e] : R;
                                return Object.assign(Object.assign({}, t), {
                                  [e]: !a
                                });
                              });
                            },
                            style: Object.assign(Object.assign({}, A), {
                              fontSize: `${C}px`,
                              fontWeight: I.bold ? 700 : 600,
                              padding: "6px 8px",
                              paddingLeft: `${8 + l}px`,
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              userSelect: "none",
                              borderBottom: "1px solid rgba(128,128,128,0.15)"
                            })
                          },
                          e.React.createElement("span", null, n ? "\u25b8" : "\u25be"),
                          e.React.createElement("span", null, t.titulo)
                        ),
                        !n && t.filhos.length > 0 && k(t.filhos, o + 1)
                      );
                    }

                    {
                      const o = u === t.chave,
                        s = T(t.origens);

                      return e.React.createElement(
                        "div",
                        {
                          key: t.chave,
                          style: Object.assign(Object.assign({}, A), {
                            fontSize: `${Math.max(9, C - 1)}px`,
                            fontWeight: I.bold ? 700 : 400,
                            padding: "5px 8px",
                            paddingLeft: `${8 + l}px`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "8px",
                            borderBottom: "1px solid rgba(128,128,128,0.1)"
                          })
                        },
                        e.React.createElement(
                          "span",
                          { style: { wordBreak: "break-word" } },
                          t.titulo
                        ),
                        s.length > 0
                          ? e.React.createElement(
                              "div",
                              {
                                style: {
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: "4px",
                                  flexShrink: 0
                                }
                              },
                              e.React.createElement(
                                a.Button,
                                {
                                  icon: !0,
                                  size: "sm",
                                  type: "default",
                                  disabled: !t.url_download,
                                  title: t.url_download
                                    ? "Baixar camada"
                                    : "Download n\xe3o dispon\xedvel",
                                  style: r,
                                  onClick: (e) => {
                                    e.stopPropagation();
                                    if (t.url_download) {
                                      window.open(
                                        t.url_download,
                                        "_blank",
                                        "noopener,noreferrer"
                                      );
                                    }
                                  }
                                },
                                e.React.createElement(b, { size: 14 })
                              ),
                              e.React.createElement(
                                a.Button,
                                {
                                  icon: !0,
                                  size: "sm",
                                  type: "danger",
                                  title: "Remover do Mapa",
                                  style: r,
                                  onClick: () =>
                                    (function (t) {
                                      var a, o;
                                      const r = z(),
                                        i =
                                          null ===
                                            (a =
                                              null == r ? void 0 : r.view) ||
                                          void 0 === a
                                            ? void 0
                                            : a.map;
                                      if (!i || !t || 0 === t.length) return;

                                      const l =
                                          e.DataSourceManager.getInstance(),
                                        s =
                                          null ===
                                            (o = (0, e.getAppStore)().getState()) ||
                                          void 0 === o
                                            ? void 0
                                            : o.appConfig,
                                        c = (null == s ? void 0 : s.widgets) || {},
                                        u = Object.keys(c).filter((e) => {
                                          var t, a, n, o;
                                          return (
                                            (null ===
                                              (a =
                                                null === (t = c[e]) ||
                                                void 0 === t
                                                  ? void 0
                                                  : t.uri) || void 0 === a
                                              ? void 0
                                              : a.includes("table")) ||
                                            "table" ===
                                              (null ===
                                                (o =
                                                  null === (n = c[e]) ||
                                                  void 0 === n
                                                    ? void 0
                                                    : n.manifest) ||
                                              void 0 === o
                                                ? void 0
                                                : o.name)
                                          );
                                        });

                                      t.forEach((t) => {
                                        var a, o;
                                        const s = t.__createdDsIds || [],
                                          c = t.__nomesIdentificadores || [
                                            t.title
                                          ],
                                          d =
                                            t.__tableWidgetId ||
                                            (u.length > 0 ? u[0] : null);

                                        if (d) {
                                          try {
                                            e.MutableStoreManager.getInstance().updateStateValue(
                                              d,
                                              "viewInTableObj",
                                              {}
                                            );
                                            (0, e.getAppStore)().dispatch(
                                              e.appActions.widgetStatePropChange(
                                                d,
                                                "dataActionActiveObj",
                                                null
                                              )
                                            );
                                          } catch (e) {}
                                        }

                                        V(c);
                                        setTimeout(() => V(c), 100);

                                        const p = [];
                                        s.forEach((e) => {
                                          const t = l.getDataSource(e);
                                          if (t) p.push(t);
                                        });

                                        if (p.length > 0) {
                                          try {
                                            const t =
                                              new e.DataSourcesChangeMessage(
                                                n.id,
                                                e.DataSourcesChangeType.Remove,
                                                p
                                              );
                                            e.MessageManager.getInstance().publishMessage(
                                              t
                                            );
                                          } catch (e) {}
                                          s.forEach((e) => {
                                            try {
                                              l.destroyDataSource(e);
                                            } catch (e) {}
                                          });
                                        }

                                        if (
                                          (null == r
                                            ? void 0
                                            : r.jimuLayerViews) &&
                                          r.jimuLayerViews[t.id]
                                        ) {
                                          try {
                                            const e =
                                              (null ===
                                                (o = (a = r)
                                                  .getJimuLayerViewIdByLayer) ||
                                              void 0 === o
                                                ? void 0
                                                : o.call(a, t)) || t.id;
                                            if (
                                              "function" ==
                                              typeof r.destroyJimuLayerView
                                            ) {
                                              r.destroyJimuLayerView(e);
                                            }
                                          } catch (e) {}
                                        }

                                        if (i.layers.includes(t)) {
                                          i.remove(t);
                                        } else if (
                                          t.parent &&
                                          "function" == typeof t.parent.remove
                                        ) {
                                          t.parent.remove(t);
                                        }
                                      });
                                    })(s)
                                },
                                e.React.createElement(p, {
                                  size: 14,
                                  style: { margin: 0 }
                                })
                              )
                            )
                          : e.React.createElement(
                              a.Button,
                              {
                                icon: !0,
                                size: "sm",
                                type: "primary",
                                disabled: o,
                                title: "Adicionar ao Mapa",
                                style: r,
                                onClick: () => {
                                  !(function (t, a) {
                                    w(this, void 0, void 0, function* () {
                                      var o, r;
                                      const i = z(),
                                        l =
                                          null ===
                                            (o =
                                              null == i ? void 0 : i.view) ||
                                          void 0 === o
                                            ? void 0
                                            : o.map;

                                      if (l && i) {
                                        if (a && 0 !== a.length) {
                                          d(t);
                                          try {
                                            const t = T(a);
                                            let o = null;
                                            const s =
                                                e.DataSourceManager.getInstance(),
                                              c = [];
                                            let u = null;

                                            for (const n of a) {
                                              if (t.some((e) => _(e, n))) {
                                                continue;
                                              }
                                              let a;
                                              const r = n.startsWith("http");
                                              a = r
                                                ? yield h.default.fromArcGISServerUrl(
                                                    { url: n }
                                                  )
                                                : yield h.default.fromPortalItem(
                                                    {
                                                      portalItem: new y.default(
                                                        { id: n }
                                                      )
                                                    }
                                                  );
                                              a.__catalogoOrigem = n;
                                              yield a.load();

                                              const u =
                                                a.allSublayers || a.sublayers;
                                              if (
                                                u &&
                                                "function" == typeof u.forEach
                                              ) {
                                                const e = [];
                                                u.forEach((t) => {
                                                  t.popupEnabled = !0;
                                                  if (!t.popupTemplate) {
                                                    const a = (
                                                      "function" ==
                                                      typeof t.load
                                                        ? t.load()
                                                        : Promise.resolve()
                                                    )
                                                      .then(() => {
                                                        if (
                                                          !t.popupTemplate &&
                                                          "function" ==
                                                            typeof t.createPopupTemplate
                                                        ) {
                                                          t.popupTemplate =
                                                            t.createPopupTemplate();
                                                        }
                                                      })
                                                      .catch(() => {});
                                                    e.push(a);
                                                  }
                                                });
                                                yield Promise.all(e);
                                              }

                                              l.add(a);

                                              try {
                                                if (
                                                  "function" ==
                                                  typeof i.createJimuLayerView
                                                ) {
                                                  yield i.createJimuLayerView(
                                                    a,
                                                    i.id,
                                                    0,
                                                    null,
                                                    !0
                                                  );
                                                }
                                              } catch (e) {}

                                              const d = [],
                                                p = [a.title, a.name].filter(
                                                  Boolean
                                                );

                                              if (u && u.length > 0) {
                                                const t =
                                                  "function" == typeof u.toArray
                                                    ? u.toArray()
                                                    : Array.from(u);
                                                for (const o of t) {
                                                  const t = `runtime_ds_${a.id}_sub_${o.id}`,
                                                    i =
                                                      o.url ||
                                                      (r
                                                        ? `${n.replace(
                                                            /\/+$/,
                                                            ""
                                                          )}/${o.id}`
                                                        : void 0),
                                                    l =
                                                      o.title ||
                                                      o.name ||
                                                      a.title;
                                                  p.push(l);
                                                  try {
                                                    let a = s.getDataSource(t);
                                                    if (!a) {
                                                      a =
                                                        yield s.createDataSource(
                                                          {
                                                            id: t,
                                                            dataSourceJson: (0,
                                                            e.Immutable)({
                                                              id: t,
                                                              type: e
                                                                .DataSourceTypes
                                                                .FeatureLayer,
                                                              label: l,
                                                              url: i,
                                                              itemId: r
                                                                ? void 0
                                                                : n,
                                                              layerId: String(
                                                                o.id
                                                              )
                                                            })
                                                          }
                                                        );
                                                    }
                                                    if (a) {
                                                      d.push(t);
                                                      c.push(a);
                                                    }
                                                  } catch (e) {}
                                                }
                                              } else if (
                                                Array.isArray(a.fields) &&
                                                a.fields.length > 0
                                              ) {
                                                const t = `runtime_ds_${a.id}`;
                                                try {
                                                  let o = s.getDataSource(t);
                                                  if (!o) {
                                                    o =
                                                      yield s.createDataSource({
                                                        id: t,
                                                        dataSourceJson: (0,
                                                        e.Immutable)({
                                                          id: t,
                                                          type: e
                                                            .DataSourceTypes
                                                            .FeatureLayer,
                                                          label: a.title,
                                                          url: r ? n : void 0,
                                                          itemId: r ? void 0 : n
                                                        })
                                                      });
                                                  }
                                                  if (o) {
                                                    d.push(t);
                                                    c.push(o);
                                                  }
                                                } catch (e) {}
                                              }

                                              a.__createdDsIds = d;
                                              a.__nomesIdentificadores = p;

                                              if (I.zoomOnAdd && !o) {
                                                if (a.fullExtent) {
                                                  o = a.fullExtent;
                                                } else if (
                                                  "function" ==
                                                  typeof a.queryExtent
                                                ) {
                                                  const e = yield a
                                                    .queryExtent()
                                                    .catch(() => null);
                                                  if (
                                                    null == e
                                                      ? void 0
                                                      : e.extent
                                                  ) {
                                                    o = e.extent;
                                                  }
                                                }
                                              }
                                            }

                                            if (c.length > 0) {
                                              try {
                                                const t =
                                                  new e.DataSourcesChangeMessage(
                                                    n.id,
                                                    e.DataSourcesChangeType
                                                      .Create,
                                                    c
                                                  );
                                                e.MessageManager.getInstance().publishMessage(
                                                  t
                                                );
                                              } catch (e) {}

                                              try {
                                                const t =
                                                    null ===
                                                      (r = (0, e.getAppStore)().getState()) ||
                                                    void 0 === r
                                                      ? void 0
                                                      : r.appConfig,
                                                  a =
                                                    (null == t
                                                      ? void 0
                                                      : t.widgets) || {},
                                                  o = Object.keys(a).filter(
                                                    (e) => {
                                                      var t, n, o, r;
                                                      return (
                                                        (null ===
                                                          (n =
                                                            null ===
                                                              (t = a[e]) ||
                                                            void 0 === t
                                                              ? void 0
                                                              : t.uri) ||
                                                        void 0 === n
                                                          ? void 0
                                                          : n.includes(
                                                              "table"
                                                            )) ||
                                                        "table" ===
                                                          (null ===
                                                            (r =
                                                              null ===
                                                                (o = a[e]) ||
                                                              void 0 === o
                                                                ? void 0
                                                                : o.manifest) ||
                                                          void 0 === r
                                                            ? void 0
                                                            : r.name)
                                                      );
                                                    }
                                                  );

                                                for (const t of c) {
                                                  const a = {
                                                      dataSource: t,
                                                      records: [],
                                                      name:
                                                        t.getLabel() || "Camada"
                                                    },
                                                    r =
                                                      yield e.DataActionManager.getInstance().getSupportedActions(
                                                        n.id,
                                                        [a],
                                                        e.DataLevel.DataSource
                                                      ),
                                                    i =
                                                      (null == r
                                                        ? void 0
                                                        : r.addToTable) ||
                                                      (null == r
                                                        ? void 0
                                                        : r.viewInTable);

                                                  if (i && i.length > 0) {
                                                    const t = i[0];
                                                    u =
                                                      t.widgetId ||
                                                      (o.length > 0
                                                        ? o[0]
                                                        : null);
                                                    const r = u || n.id;
                                                    yield e.DataActionManager.getInstance().executeDataAction(
                                                      t,
                                                      [a],
                                                      e.DataLevel.DataSource,
                                                      r
                                                    );
                                                  }
                                                }
                                              } catch (e) {}
                                            }

                                            if (u) {
                                              l.allLayers.forEach((e) => {
                                                if (a.some((t) => _(e, t))) {
                                                  e.__tableWidgetId = u;
                                                }
                                              });
                                            }

                                            if (
                                              I.zoomOnAdd &&
                                              o &&
                                              (null == i ? void 0 : i.view)
                                            ) {
                                              i.view.goTo(o).catch(() => {});
                                            }
                                          } catch (e) {
                                            console.error(
                                              "Erro ao adicionar camada:",
                                              e
                                            );
                                            alert(
                                              "Erro ao adicionar a camada ao mapa. Verifique o console (F12)."
                                            );
                                          } finally {
                                            d(null);
                                          }
                                        }
                                      } else {
                                        alert(
                                          "Nenhum mapa encontrado na tela. Selecione o widget de Mapa nas configura\xe7\xf5es."
                                        );
                                      }
                                    });
                                  })(t.chave, t.origens || []);
                                }
                              },
                              o
                                ? "..."
                                : e.React.createElement(i, {
                                    size: 14,
                                    style: { margin: 0 }
                                  })
                            )
                      );
                    }
                  });
                }

                const N = !!(n.useMapWidgetIds && n.useMapWidgetIds.length > 0),
                  P = !!$(),
                  B =
                    !N &&
                    !P &&
                    !!(null === (o = window.jimuConfig) || void 0 === o
                      ? void 0
                      : o.isBuilder);

                return e.React.createElement(
                  "div",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      height: "100%"
                    }
                  },
                  n.useMapWidgetIds &&
                    1 === n.useMapWidgetIds.length &&
                    e.React.createElement(t.JimuMapViewComponent, {
                      useMapWidgetId: n.useMapWidgetIds[0],
                      onActiveViewChange: (e) => l(e)
                    }),
                  e.React.createElement(
                    "div",
                    {
                      className: D,
                      style: { padding: "6px 8px 4px 8px", flexShrink: 0 }
                    },
                    e.React.createElement(
                      "style",
                      null,
                      `\n          .${D} .jimu-input {\n            height: auto !important;\n            min-height: ${Math.max(
                        28,
                        C + 16
                      )}px !important;\n          }\n          .${D} input {\n            font-size: ${C}px !important;\n            line-height: 1.4 !important;\n            height: auto !important;\n            ${
                        I.fontFamily && "inherit" !== I.fontFamily
                          ? `font-family: ${I.fontFamily} !important;`
                          : ""
                      }\n          }\n        `
                    ),
                    e.React.createElement(a.TextInput, {
                      type: "text",
                      size: "sm",
                      placeholder: "Pesquisar camada...",
                      value: f,
                      onChange: (e) => m(e.target.value),
                      prefix: e.React.createElement(v, {
                        size: Math.max(12, C)
                      }),
                      allowClear: !0
                    })
                  ),
                  e.React.createElement(
                    "div",
                    { style: { flex: 1, overflowY: "auto", padding: "6px" } },
                    B &&
                      e.React.createElement(
                        "div",
                        { style: { padding: 8, color: "#f59e0b", fontSize: 12 } },
                        "\u26a0\ufe0f Selecione o widget de Mapa nas configura\xe7\xf5es laterais."
                      ),
                    !S &&
                      e.React.createElement(
                        "div",
                        { style: { padding: 8, color: "#f59e0b", fontSize: 12 } },
                        "\u26a0\ufe0f Selecione a tabela do cat\xe1logo nas configura\xe7\xf5es laterais."
                      ),
                    S &&
                      e.React.createElement(
                        e.DataSourceComponent,
                        {
                          key: n.useDataSources[0].dataSourceId,
                          useDataSource: n.useDataSources[0],
                          query: {
                            where: "1=1",
                            outFields: ["*"],
                            returnGeometry: !1,
                            pageSize: 1e3
                          },
                          widgetId: n.id
                        },
                        (t) => {
                          if (!t) {
                            return e.React.createElement(
                              "div",
                              { style: { padding: 8, fontSize: 12 } },
                              "Aguardando tabela..."
                            );
                          }

                          const a = t.getStatus();
                          if (
                            a === e.DataSourceStatus.Loading ||
                            a === e.DataSourceStatus.Unloaded
                          ) {
                            return e.React.createElement(
                              "div",
                              { style: { padding: 8, fontSize: 12 } },
                              "Carregando cat\xe1logo..."
                            );
                          }

                          if (a === e.DataSourceStatus.LoadError) {
                            return e.React.createElement(
                              "div",
                              {
                                style: {
                                  padding: 8,
                                  color: "#ef4444",
                                  fontSize: 12
                                }
                              },
                              "Erro ao carregar os registros da tabela."
                            );
                          }

                          const n = t.getRecords();
                          if (!n || 0 === n.length) {
                            return e.React.createElement(
                              "div",
                              {
                                style: {
                                  padding: 8,
                                  color: "#f59e0b",
                                  fontSize: 12
                                }
                              },
                              "Tabela conectada, mas retornou 0 linhas."
                            );
                          }

                          const o = E(n);
                          if (0 === o.length) {
                            return e.React.createElement(
                              "div",
                              {
                                style: {
                                  padding: 8,
                                  color: "#f59e0b",
                                  fontSize: 12
                                }
                              },
                              "Linhas lidas (",
                              n.length,
                              "), mas os campos Nome/ID n\xe3o foram encontrados."
                            );
                          }

                          const r = M(o, O);
                          return j && 0 === r.length
                            ? e.React.createElement(
                                "div",
                                {
                                  style: {
                                    padding: 8,
                                    opacity: 0.75,
                                    fontSize: 12
                                  }
                                },
                                'Nenhuma camada encontrada para "',
                                f.trim(),
                                '".'
                              )
                            : e.React.createElement("div", null, k(r));
                        }
                      )
                  )
                );
              }

              function j(e) {
                l.p = e;
              }
            })();

            return s;
          })()
        );
      }
    };
  }
);
