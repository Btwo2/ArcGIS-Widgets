import {
  React,
  AllWidgetProps,
  DataSourceComponent,
  DataSource,
  DataSourceStatus,
  FeatureLayerQueryParams,
  DataRecord
} from 'jimu-core';
import { useTheme } from 'jimu-theme';
import { JimuMapViewComponent, JimuMapView, MapViewManager } from 'jimu-arcgis';
import { Button, TextInput } from 'jimu-ui';
import { PlusOutlined } from 'jimu-icons/outlined/editor/plus';
import { TrashOutlined } from 'jimu-icons/outlined/editor/trash';
import { SearchOutlined } from 'jimu-icons/outlined/editor/search';
import Layer from '@arcgis/core/layers/Layer';
import PortalItem from '@arcgis/core/portal/PortalItem';

interface NoArvore {
  chave: string;
  titulo: string;
  tipo: 'pasta' | 'camada';
  origens?: string[];
  filhos: NoArvore[];
}

function pegarCampo(attrs: Record<string, any>, candidatos: string[]): string {
  const chaves = Object.keys(attrs || {});
  for (const candidato of candidatos) {
    const encontrada = chaves.find(k => k.toLowerCase() === candidato.toLowerCase());
    if (encontrada && attrs[encontrada] !== null && attrs[encontrada] !== undefined) {
      return String(attrs[encontrada]).trim();
    }
  }
  return '';
}

function normalizarTexto(texto: string): string {
  return (texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function limparNomeCamada(nome: string): string {
  return nome.replace(/\s*\((Vector Tiles|Tiles)\)\s*$/i, '').trim();
}

function montarArvore(records: DataRecord[]): NoArvore[] {
  const raiz: NoArvore[] = [];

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
      const camadaExistente = listaAtual.find(
        n => n.tipo === 'camada' && n.titulo.toLowerCase() === nome.toLowerCase()
      );

      if (camadaExistente) {
        camadaExistente.origens = camadaExistente.origens || [];
        origensLinha.forEach(o => {
          if (!camadaExistente.origens!.includes(o)) {
            camadaExistente.origens!.push(o);
          }
        });
      } else {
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

function filtrarArvore(nos: NoArvore[], termoNorm: string): NoArvore[] {
  if (!termoNorm) return nos;

  const resultado: NoArvore[] = [];
  nos.forEach((no: NoArvore): void => {
    if (no.tipo === 'camada') {
      if (normalizarTexto(no.titulo).includes(termoNorm)) {
        resultado.push(no);
      }
    } else {
      // Se o nome da pasta/categoria corresponder à busca, mostra ela inteira com todos os filhos
      if (normalizarTexto(no.titulo).includes(termoNorm)) {
        resultado.push(no);
      } else {
        const filhosFiltrados = filtrarArvore(no.filhos, termoNorm);
        if (filhosFiltrados.length > 0) {
          resultado.push({ ...no, filhos: filhosFiltrados });
        }
      }
    }
  });

  return resultado;
}

function camadaCorresponde(layer: any, origem: string): boolean {
  if (!layer || !origem) return false;
  if (layer.__catalogoOrigem === origem) return true;

  const origemNorm = origem.trim().replace(/\/+$/, '').toLowerCase();

  const portalId = layer.portalItem?.id?.toLowerCase();
  if (portalId && portalId === origemNorm) return true;

  const layerUrl = (layer.url || '').trim().replace(/\/+$/, '').toLowerCase();
  if (layerUrl) {
    if (layerUrl === origemNorm) return true;
    if (typeof layer.layerId === 'number' && `${layerUrl}/${layer.layerId}` === origemNorm) {
      return true;
    }
  }

  return false;
}

export default function WidgetCatalogoCamadas(props: AllWidgetProps<any>): React.ReactElement {
  const [jimuMapView, setJimuMapView] = React.useState<JimuMapView | null>(null);
  const [pastasFechadas, setPastasFechadas] = React.useState<Record<string, boolean>>({});
  const [carregandoCamada, setCarregandoCamada] = React.useState<string | null>(null);
  const [termoBusca, setTermoBusca] = React.useState<string>('');
  const [, setVersaoMapa] = React.useState<number>(0);

  const temTabelaSelecionada = !!(props.useDataSources && props.useDataSources.length > 0);
  const termoNormalizado = normalizarTexto(termoBusca.trim());
  const buscaAtiva = termoNormalizado.length > 0;
  const buscaClasse = `catalogo-busca-${String(props.id || '0').replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // Configurações editadas no painel lateral
  const cfg = props.config || {};
  const iniciarRecolhido = !!cfg.startCollapsed;
  const tamanhoBase = Number(cfg.fontSize) || 13;
  const corSombra = cfg.shadowColor || 'rgba(0, 0, 0, 0.65)';
  const estiloTextoComum: React.CSSProperties = {
    fontFamily: cfg.fontFamily && cfg.fontFamily !== 'inherit' ? cfg.fontFamily : undefined,
    color: cfg.fontColor || undefined,
    fontStyle: cfg.italic ? 'italic' : 'normal',
    textDecoration: cfg.underline ? 'underline' : 'none',
    textTransform: cfg.uppercase ? 'uppercase' : 'none',
    textShadow: cfg.textShadow ? `1px 1px 2px ${corSombra}` : 'none'
  };

  React.useEffect((): void => {
    setPastasFechadas({});
  }, [iniciarRecolhido]);

  const obterJimuMapViewAtivo = (): JimuMapView | null => {
    if (jimuMapView?.view) {
      return jimuMapView;
    }
    const todasViews = MapViewManager.getInstance().getAllJimuMapViews();
    const primeiraView = Object.values(todasViews || {})[0];
    return (primeiraView as JimuMapView) || null;
  };

  const obterMapaAtivo = (): any => obterJimuMapViewAtivo()?.view?.map;

  React.useEffect(() => {
    const mapa = obterMapaAtivo();
    if (!mapa) return;

    const atualizar = (): void => setVersaoMapa((v: number): number => v + 1);
    atualizar();

    const handle = mapa.allLayers.on('change', atualizar);
    return (): void => {
      handle.remove();
    };
  }, [jimuMapView]);

  const encontrarCamadasNoMapa = (origens?: string[]): Layer[] => {
    const mapaAtual = obterMapaAtivo();
    if (!mapaAtual || !origens || origens.length === 0) return [];

    const encontradas: Layer[] = [];
    mapaAtual.allLayers.forEach((layer: any): void => {
      const noBasemap =
        mapaAtual.basemap?.baseLayers?.includes(layer) ||
        mapaAtual.basemap?.referenceLayers?.includes(layer);
      if (!noBasemap && origens.some((o: string): boolean => camadaCorresponde(layer, o))) {
        encontradas.push(layer as Layer);
      }
    });

    return encontradas;
  };

  const alternarPasta = (chave: string): void => {
    setPastasFechadas(prev => {
      const atual = prev[chave] !== undefined ? prev[chave] : iniciarRecolhido;
      return { ...prev, [chave]: !atual };
    });
  };

  async function adicionarAoMapa(chave: string, origens: string[]): Promise<void> {
    const jmv = obterJimuMapViewAtivo();
    const mapaAtual = jmv?.view?.map;

    if (!mapaAtual) {
      alert('Nenhum mapa encontrado na tela. Selecione o widget de Mapa nas configurações.');
      return;
    }

    if (!origens || origens.length === 0) return;

    setCarregandoCamada(chave);
    try {
      const jaNoMapa = encontrarCamadasNoMapa(origens);
      let extensaoZoom: any = null;

      for (const origem of origens) {
        if (jaNoMapa.some((l: Layer): boolean => camadaCorresponde(l, origem))) continue;

        let novaCamada: Layer;
        if (origem.startsWith('http')) {
          novaCamada = await Layer.fromArcGISServerUrl({ url: origem });
        } else {
          novaCamada = await Layer.fromPortalItem({
            portalItem: new PortalItem({ id: origem })
          });
        }

        (novaCamada as any).__catalogoOrigem = origem;

        if (novaCamada.type === 'tile' || cfg.zoomOnAdd) {
          await novaCamada.load();
        }

        // Se for camada de Tiles, habilita pop-ups nas subcamadas
        if (novaCamada.type === 'tile') {
          const sublayers = (novaCamada as any).allSublayers || (novaCamada as any).sublayers;

          if (sublayers && typeof sublayers.forEach === 'function') {
            const promessas: Promise<any>[] = [];
            sublayers.forEach((sub: any): void => {
              sub.popupEnabled = true;
              if (!sub.popupTemplate) {
                const p = (typeof sub.load === 'function' ? sub.load() : Promise.resolve())
                  .then((): void => {
                    if (!sub.popupTemplate && typeof sub.createPopupTemplate === 'function') {
                      sub.popupTemplate = sub.createPopupTemplate();
                    }
                  })
                  .catch((): void => {});
                promessas.push(p);
              }
            });
            await Promise.all(promessas);
          }
        }

        mapaAtual.add(novaCamada);

        // Captura a extensão da camada para dar zoom
        if (cfg.zoomOnAdd && !extensaoZoom) {
          if (novaCamada.fullExtent) {
            extensaoZoom = novaCamada.fullExtent;
          } else if (typeof (novaCamada as any).queryExtent === 'function') {
            const extRes = await (novaCamada as any).queryExtent().catch((): any => null);
            if (extRes?.extent) extensaoZoom = extRes.extent;
          }
        }
      }

      if (cfg.zoomOnAdd && extensaoZoom && jmv?.view) {
        jmv.view.goTo(extensaoZoom).catch((): void => {});
      }
    } catch (err) {
      console.error('Erro ao adicionar camada:', err);
      alert('Erro ao adicionar a camada ao mapa. Verifique o console (F12).');
    } finally {
      setCarregandoCamada(null);
    }
  }

  function removerDoMapa(camadas: Layer[]): void {
    const mapaAtual = obterMapaAtivo();
    if (!mapaAtual || !camadas || camadas.length === 0) return;

    camadas.forEach((camada: Layer): void => {
      if (mapaAtual.layers.includes(camada)) {
        mapaAtual.remove(camada);
      } else if (camada.parent && typeof (camada.parent as any).remove === 'function') {
        (camada.parent as any).remove(camada);
      }
    });
  }

  function renderizarNos(nos: NoArvore[], nivel = 0): React.ReactNode {
    const estiloBotaoAcao: React.CSSProperties = {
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

    return nos.map((no: NoArvore): React.ReactElement => {
      const recuo = nivel * 16;

      if (no.tipo === 'pasta') {
        const estaFechada = pastasFechadas[no.chave] !== undefined ? pastasFechadas[no.chave] : iniciarRecolhido;
        const fechada = !buscaAtiva && estaFechada;
        return (
          <div key={no.chave}>
            <div
              onClick={(): void => alternarPasta(no.chave)}
              style={{
                ...estiloTextoComum,
                fontSize: `${tamanhoBase}px`,
                fontWeight: cfg.bold ? 700 : 600,
                padding: '6px 8px',
                paddingLeft: `${8 + recuo}px`,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                userSelect: 'none',
                borderBottom: '1px solid rgba(128,128,128,0.15)'
              }}
            >
              <span>{fechada ? '▸' : '▾'}</span>
              <span>{no.titulo}</span>
            </div>
            {!fechada && no.filhos.length > 0 && renderizarNos(no.filhos, nivel + 1)}
          </div>
        );
      } else {
        const carregando = carregandoCamada === no.chave;
        const camadasNoMapa = encontrarCamadasNoMapa(no.origens);

        return (
          <div
            key={no.chave}
            style={{
              ...estiloTextoComum,
              fontSize: `${Math.max(9, tamanhoBase - 1)}px`,
              fontWeight: cfg.bold ? 700 : 400,
              padding: '5px 8px',
              paddingLeft: `${8 + recuo}px`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              borderBottom: '1px solid rgba(128,128,128,0.1)'
            }}
          >
            <span style={{ wordBreak: 'break-word' }}>{no.titulo}</span>

            {camadasNoMapa.length > 0 ? (
              <Button
                icon
                size="sm"
                type="danger"
                title="Remover do Mapa"
                style={estiloBotaoAcao}
                onClick={(): void => removerDoMapa(camadasNoMapa)}
              >
                <TrashOutlined size={14} style={{ margin: 0 }} />
              </Button>
            ) : (
              <Button
                icon
                size="sm"
                type="primary"
                disabled={carregando}
                title="Adicionar ao Mapa"
                style={estiloBotaoAcao}
                onClick={(): void => {
                  void adicionarAoMapa(no.chave, no.origens || []);
                }}
              >
                {carregando ? '...' : <PlusOutlined size={14} style={{ margin: 0 }} />}
              </Button>
            )}
          </div>
        );
      }
    });
  }

  const dataRender = (ds: DataSource): React.ReactNode => {
    if (!ds) {
      return <div style={{ padding: 8, fontSize: 12 }}>Aguardando tabela...</div>;
    }

    const status = ds.getStatus();
    if (status === DataSourceStatus.Loading || status === DataSourceStatus.Unloaded) {
      return <div style={{ padding: 8, fontSize: 12 }}>Carregando catálogo...</div>;
    }

    if (status === DataSourceStatus.LoadError) {
      return <div style={{ padding: 8, color: '#ef4444', fontSize: 12 }}>Erro ao carregar os registros da tabela.</div>;
    }

    const records = ds.getRecords();
    if (!records || records.length === 0) {
      return <div style={{ padding: 8, color: '#f59e0b', fontSize: 12 }}>Tabela conectada, mas retornou 0 linhas.</div>;
    }

    const arvore = montarArvore(records);
    if (arvore.length === 0) {
      return <div style={{ padding: 8, color: '#f59e0b', fontSize: 12 }}>Linhas lidas ({records.length}), mas os campos Nome/ID não foram encontrados.</div>;
    }

    const arvoreFiltrada = filtrarArvore(arvore, termoNormalizado);
    if (buscaAtiva && arvoreFiltrada.length === 0) {
      return (
        <div style={{ padding: 8, opacity: 0.75, fontSize: 12 }}>
          Nenhuma camada encontrada para "{termoBusca.trim()}".
        </div>
      );
    }

    return <div>{renderizarNos(arvoreFiltrada)}</div>;
  };

  const temMapaSelecionado = !!(props.useMapWidgetIds && props.useMapWidgetIds.length > 0);
  const mapaDisponivel = !!obterMapaAtivo();
  const mostrarAvisoMapa = !temMapaSelecionado && !mapaDisponivel && !!(window as any).jimuConfig?.isBuilder;

  const theme = useTheme();
  const corBase = (theme?.colors?.palette?.light?.[100] || '').toLowerCase();
  const temaEscuro = corBase.startsWith('#0') || corBase.startsWith('#1') || corBase.startsWith('#2');
  const c400 = theme?.colors?.palette?.light?.[400];
  const c500 = theme?.colors?.palette?.light?.[500];
  const fundoCabecalhoTema = temaEscuro
    ? (c400 && c500 ? `color-mix(in srgb, ${c400} 90%, ${c500})` : 'rgba(255, 255, 255, 0.08)')
    : (theme?.colors?.palette?.light?.[200] || 'rgba(0, 0, 0, 0.04)');
  const fundoCabecalho = cfg.headerBgColor || fundoCabecalhoTema;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {props.useMapWidgetIds && props.useMapWidgetIds.length === 1 && (
        <JimuMapViewComponent
          useMapWidgetId={props.useMapWidgetIds[0]}
          onActiveViewChange={(jmv: JimuMapView): void => setJimuMapView(jmv)}
        />
      )}

      {/* Cabeçalho padrão com fundo seguindo a paleta do tema (ou cor escolhida) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '5px 12px',
          backgroundColor: fundoCabecalho,
          borderBottom: '1px solid rgba(128, 128, 128, 0.25)',
          flexShrink: 0
        }}
      >
        <span
          style={{
            ...estiloTextoComum,
            fontSize: `${tamanhoBase + 3}px`,
            fontWeight: cfg.bold ? 700 : 500
          }}
        >
          Camadas
        </span>
      </div>

      {/* Campo de pesquisa sempre visível */}
      <div className={buscaClasse} style={{ padding: '6px 8px 0 8px', flexShrink: 0 }}>
        <style>{`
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
        `}</style>
        <TextInput
          type="text"
          size="sm"
          placeholder="Pesquisar camada..."
          value={termoBusca}
          onChange={(e: any): void => setTermoBusca(e.target.value)}
          prefix={<SearchOutlined size={Math.max(12, tamanhoBase)} />}
          allowClear
        />
      </div>

      {/* Área rolável da árvore */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '6px' }}>
        {mostrarAvisoMapa && (
          <div style={{ padding: 8, color: '#f59e0b', fontSize: 12 }}>
            ⚠️ Selecione o widget de Mapa nas configurações laterais.
          </div>
        )}

        {!temTabelaSelecionada && (
          <div style={{ padding: 8, color: '#f59e0b', fontSize: 12 }}>
            ⚠️ Selecione a tabela do catálogo nas configurações laterais.
          </div>
        )}

        {temTabelaSelecionada && (
          <DataSourceComponent
            key={props.useDataSources[0].dataSourceId}
            useDataSource={props.useDataSources[0]}
            query={{ where: '1=1', outFields: ['*'], returnGeometry: false, pageSize: 1000 } as FeatureLayerQueryParams}
            widgetId={props.id}
          >
            {dataRender}
          </DataSourceComponent>
        )}
      </div>
    </div>
  );
}