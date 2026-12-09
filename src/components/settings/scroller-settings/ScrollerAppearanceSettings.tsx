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
  IScrollerSettings,
  LoadedEffectOptions,
} from 'data-structures';
import {Filter} from '../Filter';
import {useHoverEffectHelper} from 'hooks/useHoverEffectHelper';
import {__} from 'utils/i18n';

interface IScrollerAppearanceSettingsProps {
  settings: IScrollerSettings;
  onSettingsChange: (settings: IScrollerSettings) => void;
  isLoading: boolean;
  onProFeatureClick: (feature: string) => void;
}

const ScrollerAppearanceSettings = ({
  settings,
  onSettingsChange,
  isLoading,
  onProFeatureClick,
}: IScrollerAppearanceSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {
    backgroundColor,
    containerPadding,
    padding,
    paddingColor,
    borderRadius,
    gap,
    hoverEffect,
    loadedEffect,
    showVideoCover,
  } = settings;

  const onInputValueChange = (inputValue: any, key?: string) => {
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
              <ColorControl
                id={'backgroundColor'}
                name={__("Background color", 'regallery')}
                value={backgroundColor}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'containerPadding'}
                name={__("Padding (px)", 'regallery')}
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
        header={__("Media", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'gap'}
                name={__("Spacing (px)", 'regallery')}
                value={gap}
                min={0}
                max={100}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'padding'}
                name={__("Border (px)", 'regallery')}
                min={0}
                max={100}
                value={padding}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('image_border')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <ColorControl
                id={'paddingColor'}
                name={__("Border color", 'regallery')}
                value={paddingColor}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('image_border_color')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'borderRadius'}
                value={borderRadius}
                onChange={onInputValueChange}
                name={__("Border radius (px)", 'regallery')}
                min={0}
                max={50}
              />
            </Filter>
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
                onChange={onInputValueChange}
                tooltip={<p>{__("Shows poster image with play icon for videos.", 'regallery')}</p>}
              />
            </Filter>
          </Grid>
        }
      />
    </Paper>
  );
};

export {ScrollerAppearanceSettings};
