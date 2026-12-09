import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import {useTemplates} from 'contexts';
import {usePro} from 'contexts/ProContext';
import {Section} from 'core-components/section/Section';
import {
  HoverEffectOptions,
  IGridSettings,
  LoadedEffectOptions,
} from 'data-structures';
import {
  ColorControl,
  SelectControl,
  SliderControl,
  SwitchControl,
} from '../../controls';
import {Filter} from '../Filter';
import {useHoverEffectHelper} from 'hooks/useHoverEffectHelper';
import {__} from 'utils/i18n';

interface IGridAppearanceSettingsProps {
  settings: IGridSettings;
  onSettingsChange: (settings: IGridSettings) => void;
  onProFeatureClick: (feature: string) => void;
  isLoading?: boolean;
}

const GridAppearanceSettings = ({
  settings,
  onSettingsChange,
  onProFeatureClick,
  isLoading,
}: IGridAppearanceSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {
    gap,
    itemBorder,
    itemBackgroundColor,
    itemBorderRadius,
    backgroundColor,
    containerPadding,
    padding,
    paddingColor,
    borderRadius,
    hoverEffect,
    loadedEffect,
    showVideoCover,
  } = settings;

  const onInputValueChange = (inputValue: unknown, key?: string) => {
    resetTemplate?.();

    key && onSettingsChange({...settings, [key]: inputValue});
  };

  // TODO: Consider passing isPro as prop
  const {isPro} = usePro();

  return (
    <Paper elevation={0} sx={{textAlign: 'left'}}>
      <>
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
          header={__("Items", 'regallery')}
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
                  id={'itemBorder'}
                  name={__("Border (px)", 'regallery')}
                  min={0}
                  max={100}
                  value={itemBorder}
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
                  id={'itemBackgroundColor'}
                  name={__("Background color", 'regallery')}
                  value={itemBackgroundColor}
                  pro={true}
                  onChange={
                    isPro
                      ? onInputValueChange
                      : () => onProFeatureClick('item_background_color')
                  }
                />
              </Filter>
              <Filter isLoading={isLoading}>
                <SliderControl
                  id={'itemBorderRadius'}
                  name={__("Border radius (%)", 'regallery')}
                  min={0}
                  value={itemBorderRadius}
                  max={50}
                  pro={true}
                  onChange={
                    isPro
                      ? onInputValueChange
                      : () => onProFeatureClick('image_border_radius')
                  }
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
                  name={__("Border radius (%)", 'regallery')}
                  min={0}
                  value={borderRadius}
                  max={50}
                  onChange={onInputValueChange}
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
      </>
    </Paper>
  );
};

export {GridAppearanceSettings};
