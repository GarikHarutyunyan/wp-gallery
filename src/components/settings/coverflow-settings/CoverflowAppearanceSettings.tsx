import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import {
  ColorControl,
  NumberControl,
  SelectControl,
  SwitchControl,
} from 'components/controls';
import {useTemplates} from 'contexts';
import {usePro} from 'contexts/ProContext';
import {Section} from 'core-components/section';
import {
  HoverEffectOptions,
  ICoverflowSettings,
  LoadedEffectOptions,
} from 'data-structures';
import {Filter} from '../Filter';
import {useHoverEffectHelper} from 'hooks/useHoverEffectHelper';

interface ICoverflowAppearanceSettingsProps {
  settings: ICoverflowSettings;
  onSettingsChange: (settings: ICoverflowSettings) => void;
  isLoading: boolean;
  onProFeatureClick: (feature: string) => void;
}

const CoverflowAppearanceSettings = ({
  settings,
  onSettingsChange,
  isLoading,
  onProFeatureClick,
}: ICoverflowAppearanceSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {backgroundColor, padding, hoverEffect, loadedEffect, showVideoCover} =
    settings;

  const onInputValueChange = (inputValue: any, key?: string) => {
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
              <NumberControl
                id={'padding'}
                name={'Padding'}
                value={padding}
                onChange={onInputValueChange}
                min={0}
                unit={'px'}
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

export {CoverflowAppearanceSettings};
