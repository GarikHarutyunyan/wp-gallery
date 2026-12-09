import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import {ClickActionSettings} from 'components/click-action-settings/ClickActionSettings';
import {useAppInfo, useTemplates} from 'contexts';
import {usePro} from 'contexts/ProContext';
import {Section} from 'core-components/section';
import {
  AspectRatioOptions,
  HeightMode,
  HeightModeOptions,
  ISlideshowSettings,
  LayoutMode,
  LayoutModeOptions,
  LightboxThumbnailsPosition,
  LightboxThumbnailsPositionOptions,
} from 'data-structures';
import {
  ColorControl,
  NumberControl,
  SelectControl,
  SliderControl,
  SwitchControl,
} from '../../controls';
import {Filter} from '../Filter';
import {__} from 'utils/i18n';

interface ISlideshowSettingsProps {
  settings: ISlideshowSettings;
  onSettingsChange: (settings: ISlideshowSettings) => void;
  isLoading: boolean;
  onProFeatureClick: (feature: string) => void;
}

const SlideshowSettings = ({
  settings,
  onSettingsChange,
  isLoading,
  onProFeatureClick,
}: ISlideshowSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {mode} = useAppInfo();
  const isGalleryEditPage = mode !== 'settings';
  const {
    layoutMode = LayoutMode.BOXED,
    heightMode = layoutMode === LayoutMode.FULLSCREEN
      ? settings.heightMode || HeightMode.FULLSCREEN
      : settings.heightMode || HeightMode.FIXED,
    aspectRatio = '1.77',
    width,
    height,
    showCounter,
    canShare,
    canDownload,
    canZoom,
    canFullscreen,
    thumbnailsPosition,
    thumbnailWidth,
    thumbnailHeight,
    thumbnailBorder,
    thumbnailBorderColor,
    thumbnailBorderRadius,
    thumbnailPadding,
    thumbnailGap,
    isFullCoverImage,
  } = settings;

  const onInputValueChange = (inputValue: unknown, key?: string) => {
    resetTemplate?.();
    if (key === 'layoutMode' && inputValue === LayoutMode.FULLSCREEN && !settings.heightMode) {
      onSettingsChange({
        ...settings,
        layoutMode: LayoutMode.FULLSCREEN,
        heightMode: HeightMode.FULLSCREEN,
      });
      return;
    }
    key && onSettingsChange({...settings, [key]: inputValue});
  };

  const {isPro} = usePro();

  return (
    <Paper elevation={0} sx={{textAlign: 'left'}}>
      <Section
        header={__("Layout Settings", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'layoutMode'}
                name={__("Layout mode", 'regallery')}
                value={layoutMode}
                options={LayoutModeOptions}
                tooltip={
                  isGalleryEditPage ? (
                    <p>
                      {__("Full screen mode stretches across the full browser window width (100vw) on published pages. In this edit screen, it is scaled to fit the preview container.", 'regallery')}
                    </p>
                  ) : undefined
                }
                onChange={onInputValueChange}
              />
            </Filter>
            {layoutMode === LayoutMode.BOXED ? (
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
            ) : null}
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'heightMode'}
                name={__("Height mode", 'regallery')}
                value={heightMode}
                options={HeightModeOptions}
                tooltip={
                  <p>
                    {__("Choose how the slider height is determined: Fixed (exact height in px), Auto height (adapts to active image proportions), Aspect ratio (keeps a consistent ratio), or Full screen (fills the browser window height).", 'regallery')}
                  </p>
                }
                onChange={onInputValueChange}
              />
            </Filter>
            {heightMode === HeightMode.FIXED ? (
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
            ) : null}
            {heightMode === HeightMode.ASPECT_RATIO ? (
              <Filter isLoading={isLoading}>
                <SelectControl
                  id={'aspectRatio'}
                  name={__("Aspect ratio", 'regallery')}
                  value={aspectRatio}
                  options={AspectRatioOptions}
                  tooltip={
                    <p>
                      {__("Set the proportional aspect ratio (e.g. 16:9 widescreen, 4:3 landscape, or 1:1 square) for the slider container.", 'regallery')}
                    </p>
                  }
                  onChange={onInputValueChange}
                />
              </Filter>
            ) : null}
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'isFullCoverImage'}
                name={__("Full cover image", 'regallery')}
                value={isFullCoverImage ?? false}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('slider_full_cover')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'canFullscreen'}
                name={__("Fullscreen button", 'regallery')}
                value={canFullscreen}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('lightbox_download')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'canShare'}
                name={__("Share button", 'regallery')}
                value={canShare}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('lightbox_download')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'canDownload'}
                name={__("Download button", 'regallery')}
                value={canDownload}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('lightbox_download')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'canZoom'}
                name={__("Zoom button", 'regallery')}
                value={canZoom}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('lightbox_download')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'showCounter'}
                name={__("Counter", 'regallery')}
                pro={true}
                value={showCounter}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('lightbox_counter')
                }
              />
            </Filter>
            <ClickActionSettings isLoading={isLoading} />
          </Grid>
        }
      />
      <Section
        header={__("Thumbnails", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'thumbnailsPosition'}
                name={__("Position", 'regallery')}
                value={thumbnailsPosition}
                options={LightboxThumbnailsPositionOptions}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('enable_filmstrip')
                }
              />
            </Filter>
            {thumbnailsPosition !== LightboxThumbnailsPosition.NONE && (
              <>
                <Filter isLoading={isLoading}>
                  <SliderControl
                    id={'thumbnailBorder'}
                    name={__("Border (px)", 'regallery')}
                    min={0}
                    max={20}
                    value={thumbnailBorder}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'thumbnailBorderColor'}
                    name={__("Border color", 'regallery')}
                    value={thumbnailBorderColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <SliderControl
                    id={'thumbnailBorderRadius'}
                    name={__("Border radius (%)", 'regallery')}
                    min={0}
                    value={thumbnailBorderRadius}
                    max={50}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'thumbnailWidth'}
                    name={__("Width", 'regallery')}
                    value={thumbnailWidth}
                    onChange={onInputValueChange}
                    min={0}
                    unit={'px'}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'thumbnailHeight'}
                    name={__("Height", 'regallery')}
                    value={thumbnailHeight}
                    onChange={onInputValueChange}
                    min={0}
                    unit={'px'}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <SliderControl
                    id={'thumbnailGap'}
                    name={__("Gap (px)", 'regallery')}
                    min={0}
                    max={100}
                    value={thumbnailGap}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <SliderControl
                    id={'thumbnailPadding'}
                    name={__("Distance (px)", 'regallery')}
                    min={0}
                    max={100}
                    value={thumbnailPadding}
                    onChange={onInputValueChange}
                  />
                </Filter>
              </>
            )}
          </Grid>
        }
      />
    </Paper>
  );
};

export {SlideshowSettings};
