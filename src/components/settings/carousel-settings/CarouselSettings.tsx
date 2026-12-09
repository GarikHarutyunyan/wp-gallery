import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import {ClickActionSettings} from 'components/click-action-settings/ClickActionSettings';
import {NumberControl, SliderControl, SwitchControl} from 'components/controls';
import {useSettings} from 'components/settings';
import {useTemplates} from 'contexts';
import {usePro} from 'contexts/ProContext';
import {Section} from 'core-components/section';
import {ICarouselSettings} from 'data-structures';
import {useEffect} from 'react';
import {Filter} from '../Filter';
import {__} from 'utils/i18n';

interface ICarouselSettingsProps {
  settings: ICarouselSettings;
  onSettingsChange: (settings: ICarouselSettings) => void;
  isLoading: boolean;
  onProFeatureClick: (feature: string) => void;
}

const CarouselSettings = ({
  settings,
  onSettingsChange,
  isLoading,
  onProFeatureClick,
}: ICarouselSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {imagesCount: allImagesCount} = useSettings();
  const {
    width,
    height,
    scale,
    imagesCount,
    enableScrollByImagesCount,
    spaceBetween,
    animationSpeed,
  } = settings;

  const onInputValueChange = (inputValue: any, key?: string) => {
    resetTemplate?.();
    key && onSettingsChange({...settings, [key]: inputValue});
  };

  useEffect(() => {
    const totalAvailableImages = allImagesCount ?? 0;
    if (totalAvailableImages > 0) {
      const count = Math.min(imagesCount, totalAvailableImages);
      if (count !== imagesCount) {
        onSettingsChange({...settings, imagesCount: count});
      }
    }
  }, [allImagesCount, imagesCount]);

  const {isPro} = usePro();

  const maxImagesCount =
    typeof allImagesCount === 'number' && allImagesCount > 0
      ? allImagesCount
      : undefined;

  return (
    <Paper elevation={0} sx={{textAlign: 'left'}}>
      <Section
        header={__("Layout Settings", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <NumberControl
                id={'width'}
                name={__("Width", 'regallery')}
                value={width}
                onChange={onInputValueChange}
                min={0}
                unit={'px'}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <NumberControl
                id={'height'}
                name={__("Height", 'regallery')}
                value={height}
                onChange={onInputValueChange}
                min={0}
                unit={'px'}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <NumberControl
                id={'imagesCount'}
                name={__("Images count", 'regallery')}
                value={imagesCount}
                onChange={onInputValueChange}
                min={1}
                max={maxImagesCount}
                step={1}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'enableScrollByImagesCount'}
                name={__("Scroll by images count", 'regallery')}
                value={enableScrollByImagesCount}
                tooltip={
                  <p>
                    {__("Scrolls by visible images when enabled, otherwise by one.", 'regallery')}
                  </p>
                }
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('carousel_scroll_by_images_count')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'scale'}
                name={__("Slides scale %", 'regallery')}
                value={scale}
                onChange={onInputValueChange}
                min={0.1}
                max={2}
                step={0.1}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <NumberControl
                id={'spaceBetween'}
                name={__("Space between", 'regallery')}
                value={spaceBetween}
                onChange={onInputValueChange}
                min={-Infinity}
                max={Infinity}
                unit={'px'}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <NumberControl
                id={'animationSpeed'}
                name={__("Animation speed", 'regallery')}
                value={animationSpeed}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('animation_speed')
                }
                min={100}
                step={100}
                max={1000}
                unit={'ms'}
              />
            </Filter>
            <ClickActionSettings isLoading={isLoading} />
          </Grid>
        }
      />
    </Paper>
  );
};

export {CarouselSettings};
