import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import {useTemplates} from 'contexts';
import {usePro} from 'contexts/ProContext';
import {Section} from 'core-components/section';
import {
  HoverEffectOptions,
  IBlogSettings,
  LoadedEffectOptions,
} from 'data-structures';
import {useHoverEffectHelper} from 'hooks/useHoverEffectHelper';
import {
  ColorControl,
  SelectControl,
  SliderControl,
  SwitchControl,
} from '../../controls';
import {Filter} from '../Filter';

interface IBlogAppearanceSettingsProps {
  settings: IBlogSettings;
  onSettingsChange: (settings: IBlogSettings) => void;
  isLoading: boolean;
  onProFeatureClick: (feature: string) => void;
}

const BlogAppearanceSettings = ({
  settings,
  onSettingsChange,
  isLoading,
  onProFeatureClick,
}: IBlogAppearanceSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {
    spacing,
    backgroundColor,
    containerPadding,
    imageRadius,
    hoverEffect,
    loadedEffect,
    showVideoCover,
  } = settings;

  const onInputValueChange = (inputValue: unknown, key?: string) => {
    resetTemplate?.();
    key && onSettingsChange({...settings, [key]: inputValue});
  };

  const {isPro} = usePro();

  return (
    <Paper elevation={0} sx={{textAlign: 'left'}}>
      <Section
        header={'Container'}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <ColorControl
                id={'backgroundColor'}
                name={'Background color'}
                value={backgroundColor}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'containerPadding'}
                name="Container padding (px)"
                min={0}
                max={100}
                value={containerPadding}
                onChange={onInputValueChange}
              />
            </Filter>
          </Grid>
        }
      />
      <Section
        header={'Media'}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'spacing'}
                name={'Spacing (px)'}
                value={spacing}
                min={0}
                max={100}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'imageRadius'}
                name="Radius (%)"
                min={0}
                value={imageRadius}
                max={50}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'hoverEffect'}
                name={'Hover effect'}
                value={hoverEffect}
                options={HoverEffectOptions}
                {...useHoverEffectHelper(hoverEffect)}
                onChange={(inputValue: any) => {
                  if (
                    !isPro &&
                    HoverEffectOptions.find(
                      (option) => option.value === inputValue
                    )?.isPro
                  ) {
                    onProFeatureClick('hoverEffect');
                  } else {
                    onInputValueChange(inputValue, 'hoverEffect');
                  }
                }}
              />
              </Filter>
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'loadedEffect'}
                name={'Loaded effect'}
                tooltip={
                  <p>
                    The animation effect used to display the media, once it has
                    loaded.
                  </p>
                }
                value={loadedEffect || 'none'}
                options={LoadedEffectOptions}
                onChange={(inputValue: any) =>
                  onInputValueChange(inputValue, 'loadedEffect')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'showVideoCover'}
                name={'Show video cover'}
                value={showVideoCover}
                tooltip={
                  <p>
                    Enable this to display the cover image for video items,
                    otherwise the video will be shown.
                  </p>
                }
                onChange={onInputValueChange}
              />
            </Filter>
          </Grid>
        }
      />
    </Paper>
  );
};

export {BlogAppearanceSettings};
