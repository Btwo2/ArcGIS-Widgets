import { React, Immutable, DataSourceTypes, UseDataSource } from 'jimu-core';
import { AllWidgetSettingProps } from 'jimu-for-builder';
import { Select, Option, NumericInput, Button, Switch } from 'jimu-ui';
import { ColorPicker } from 'jimu-ui/basic/color-picker';
import { MapWidgetSelector, SettingSection, SettingRow } from 'jimu-ui/advanced/setting-components';
import { DataSourceSelector } from 'jimu-ui/advanced/data-source-selector';

const SUPPORTED_TYPES = Immutable.from([DataSourceTypes.FeatureLayer]);

export default function Setting(props: AllWidgetSettingProps<any>) {
  const cfg = props.config || {};

  const atualizarConfig = (campo: string, valor: any) => {
    const configAtual = props.config || Immutable.from({});
    props.onSettingChange({
      id: props.id,
      config: configAtual.set ? configAtual.set(campo, valor) : { ...configAtual, [campo]: valor }
    });
  };

  const onDataSourceChange = (useDataSources: UseDataSource[]) => {
    props.onSettingChange({
      id: props.id,
      useDataSources: useDataSources
    });
  };

  const onMapSelected = (useMapWidgetIds: string[]) => {
    props.onSettingChange({
      id: props.id,
      useMapWidgetIds: useMapWidgetIds
    });
  };

  return (
    <div>
      <SettingSection title="Tabela do Catálogo">
        <SettingRow>
          <DataSourceSelector
            mustUseDataSource
            types={SUPPORTED_TYPES}
            useDataSources={props.useDataSources}
            onChange={onDataSourceChange}
            widgetId={props.id}
          />
        </SettingRow>

        <SettingRow label="Recolher Grupos">
          <Switch
            checked={!!cfg.startCollapsed}
            onChange={(e: any, checked?: boolean) =>
              atualizarConfig('startCollapsed', typeof checked === 'boolean' ? checked : !!e?.target?.checked)
            }
          />
        </SettingRow>

        <SettingRow label="Dar zoom ao adicionar">
          <Switch
            checked={!!cfg.zoomOnAdd}
            onChange={(e: any, checked?: boolean) =>
              atualizarConfig('zoomOnAdd', typeof checked === 'boolean' ? checked : !!e?.target?.checked)
            }
          />
        </SettingRow>
      </SettingSection>

      <SettingSection title="Mapa de Destino">
        <SettingRow>
          <MapWidgetSelector
            useMapWidgetIds={props.useMapWidgetIds}
            onSelect={onMapSelected}
          />
        </SettingRow>
      </SettingSection>

      <SettingSection title="Aparência do Texto">
        <SettingRow label="Tipo de letra" flow="wrap">
          <Select
            size="sm"
            value={cfg.fontFamily || 'inherit'}
            onChange={(e: any) => atualizarConfig('fontFamily', e.target.value)}
          >
            <Option value="inherit">Padrão do Tema</Option>
            <Option value="'Avenir Next', sans-serif">Avenir Next</Option>
            <Option value="Arial, sans-serif">Arial</Option>
            <Option value="'Segoe UI', sans-serif">Segoe UI</Option>
            <Option value="Roboto, sans-serif">Roboto</Option>
            <Option value="Verdana, sans-serif">Verdana</Option>
            <Option value="Georgia, serif">Georgia</Option>
            <Option value="'Courier New', monospace">Courier New</Option>
          </Select>
        </SettingRow>

        <SettingRow label="Tamanho (px)">
          <NumericInput
            size="sm"
            style={{ width: 80 }}
            min={9}
            max={32}
            value={cfg.fontSize ?? 13}
            onChange={(val: number) => atualizarConfig('fontSize', Number(val) || 13)}
          />
        </SettingRow>

        <SettingRow label="Cor do texto">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ColorPicker
              color={cfg.fontColor || undefined}
              onChange={(color: string) => atualizarConfig('fontColor', color)}
            />
            {cfg.fontColor && (
              <Button
                size="sm"
                type="tertiary"
                title="Voltar para cor padrão do tema"
                onClick={() => atualizarConfig('fontColor', '')}
              >
                Padrão
              </Button>
            )}
          </div>
        </SettingRow>

        <SettingRow label="Fundo do título">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ColorPicker
              color={cfg.headerBgColor || undefined}
              onChange={(color: string) => atualizarConfig('headerBgColor', color)}
            />
            {cfg.headerBgColor && (
              <Button
                size="sm"
                type="tertiary"
                title="Seguir a paleta do tema"
                onClick={() => atualizarConfig('headerBgColor', '')}
              >
                Padrão
              </Button>
            )}
          </div>
        </SettingRow>

        <SettingRow label="Efeitos" flow="wrap">
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <Button
              size="sm"
              type={cfg.bold ? 'primary' : 'default'}
              title="Negrito"
              onClick={() => atualizarConfig('bold', !cfg.bold)}
            >
              <b>B</b>
            </Button>
            <Button
              size="sm"
              type={cfg.italic ? 'primary' : 'default'}
              title="Itálico"
              onClick={() => atualizarConfig('italic', !cfg.italic)}
            >
              <i>I</i>
            </Button>
            <Button
              size="sm"
              type={cfg.underline ? 'primary' : 'default'}
              title="Sublinhado"
              onClick={() => atualizarConfig('underline', !cfg.underline)}
            >
              <u>U</u>
            </Button>
            <Button
              size="sm"
              type={cfg.uppercase ? 'primary' : 'default'}
              title="Tudo em maiúsculas"
              onClick={() => atualizarConfig('uppercase', !cfg.uppercase)}
            >
              AA
            </Button>
            <Button
              size="sm"
              type={cfg.textShadow ? 'primary' : 'default'}
              title="Sombra no texto"
              onClick={() => atualizarConfig('textShadow', !cfg.textShadow)}
            >
              Sombra
            </Button>
          </div>
        </SettingRow>
        <SettingRow label="Cor da sombra">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ColorPicker
              color={cfg.shadowColor || '#000000'}
              onChange={(color: string) => atualizarConfig('shadowColor', color)}
            />
            {cfg.shadowColor && (
              <Button
                size="sm"
                type="tertiary"
                title="Voltar para sombra padrão"
                onClick={() => atualizarConfig('shadowColor', '')}
              >
                Padrão
              </Button>
            )}
          </div>
        </SettingRow>
      </SettingSection>
    </div>
  );
}