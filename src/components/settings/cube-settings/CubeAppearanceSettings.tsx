import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import {
  ColorControl,
  SelectControl,
  SliderControl,
  SwitchControl,
} from 'components/controls';
import {useTemplates} from 'contexts';
import {usePro} from 'contexts/ProContext';
import {Section} from 'core-components/section';
import {
  HoverEffectOptions,
  ICubeSettings,
  LoadedEffectOptions,
} from 'data-structures';
import {Filter} from '../Filter';
import {useHoverEffectHelper} from 'hooks/useHoverEffectHelper';
import {__} from 'utils/i18n';

interface ICubeAppearanceSettingsProps {
  settings: ICubeSettings;
  onSettingsChange: (settings: ICubeSettings) => void;
  isLoading: boolean;
  onProFeatureClick: (feature: string) => void;
}

const CubeAppearanceSettings = ({
  settings,
  onSettingsChange,
  isLoading,
  onProFeatureClick,
}: ICubeAppearanceSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {
    backgroundColor,
    padding,
    shadow,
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
        header={__("Container", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'shadow'}
                name={__("Shadow", 'regallery')}
                value={shadow}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('cube_shadow')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <ColorControl
                id={'backgroundColor'}
                name={__("Background color", 'regallery')}
                value={backgroundColor}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('cube_background_color')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'padding'}
                name={__("Padding (px)", 'regallery')}
                min={0}
                max={50}
                value={padding}
                onChange={onInputValueChange}
              />
            </Filter>
          </Grid>
        }
      />
      <Section
        header={__("Media", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'hoverEffect'}
                name={__("Hover effect", 'regallery')}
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
                name={__("Loaded effect", 'regallery')}
                tooltip={
                  <p>
                    {__("The animation effect used to display the media, once it has loaded.", 'regallery')}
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
                name={__("Show video cover", 'regallery')}
                value={showVideoCover}
                tooltip={
                  <p>
                    {__("Enable this to display the cover image for video items, otherwise the video will be shown.", 'regallery')}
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

export {CubeAppearanceSettings};
