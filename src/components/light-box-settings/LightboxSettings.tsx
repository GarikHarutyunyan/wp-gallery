import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import { useSettings } from 'components/settings';
import { useTemplates } from 'contexts';
import { usePro } from 'contexts/ProContext';
import { Section } from 'core-components/section';
import {
  ActionURLSourceOptions,
  CaptionSourceOptions,
  DescriptionSourceOptions,
  ILightboxSettings,
  LightboxImageAnimationOptions,
  LightboxOpeningAnimation,
  LightboxOpeningAnimationOptions,
  LightboxTextPositionOptions,
  LightboxThumbnailsPosition,
  LightboxThumbnailsPositionOptions,
  TitleAlignmentOptions,
  TitleSourceOptions,
} from 'data-structures';
import React, { ReactNode } from 'react';
import {
  ColorControl,
  FontControl,
  NumberControl,
  SelectControl,
  SliderControl,
  SwitchControl,
  TextControl,
} from '../controls';
import { Filter } from '../settings/Filter';
import {__} from 'utils/i18n';

interface ILightboxSettingsProps {
  isLoading?: boolean;
  onProFeatureClick?: (utmMedium: string) => void;
}

const LightboxSettings: React.FC<ILightboxSettingsProps> = ({
  isLoading,
  onProFeatureClick,
}) => {
  const { resetTemplate } = useTemplates();

  const { lightboxSettings: value, changeLightboxSettings: onChange } =
    useSettings();
  const {
    isFullscreen,
    width,
    height,
    areControlButtonsShown,
    isInfinite,
    padding,
    showCounter,
    canShare,
    canDownload,
    canZoom,
    isSlideshowAllowed,
    autoplay,
    slideDuration,
    imageAnimation,
    openingAnimation,
    canFullscreen,
    thumbnailsPosition,
    thumbnailWidth,
    thumbnailHeight,
    thumbnailBorder,
    thumbnailBorderColor,
    thumbnailBorderRadius,
    thumbnailPadding,
    thumbnailGap,
    backgroundColor,
    textPosition,
    isTextFullWidth = true,
    textFontFamily,
    textColor,
    textBackground,
    invertTextColor,
    showTitle,
    titleSource,
    titleFontSize,
    titleAlignment,
    showDescription,
    descriptionSource,
    descriptionFontSize,
    descriptionMaxRowsCount,
    showCaption,
    captionSource,
    captionFontSize,
    captionFontColor,
    showButton,
    buttonText,
    buttonAlignment,
    buttonColor,
    buttonTextColor,
    buttonFontSize,
    buttonBorderSize,
    buttonBorderColor,
    buttonBorderRadius,
    buttonUrlSource,
    openInNewTab,
  } = value as ILightboxSettings;

  const onInputValueChange = (inputValue: unknown, key?: string) => {
    resetTemplate?.();
    key && onChange?.({ ...value, [key]: inputValue } as any);
  };

  const renderMainSettings = (): ReactNode => {
    return (
      <Section
        header={__("Layout Settings", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'isFullscreen'}
                name={__("Full width", 'regallery')}
                value={isFullscreen}
                onChange={onInputValueChange}
              />
            </Filter>
            {!isFullscreen && (
              <>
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
              </>
            )}
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'imageAnimation'}
                name={__("Animation", 'regallery')}
                pro={true}
                value={imageAnimation}
                options={LightboxImageAnimationOptions}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick?.('animation')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'openingAnimation'}
                name={__("Opening animation", 'regallery')}
                pro={true}
                value={openingAnimation || LightboxOpeningAnimation.FADE_IN}
                options={LightboxOpeningAnimationOptions}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick?.('opening_animation')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'isSlideshowAllowed'}
                name={__("Play / Pause button", 'regallery')}
                value={isSlideshowAllowed}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'autoplay'}
                name={__("Autoplay", 'regallery')}
                value={autoplay}
                onChange={onInputValueChange}
              />
            </Filter>
            {(autoplay || (isSlideshowAllowed && areControlButtonsShown)) && (
              <Filter isLoading={isLoading}>
                <NumberControl
                  id={'slideDuration'}
                  name={__("Autoplay speed", 'regallery')}
                  value={slideDuration}
                  onChange={onInputValueChange}
                  min={700}
                  unit={'ms'}
                />
              </Filter>
            )}
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'areControlButtonsShown'}
                name={__("Show control buttons", 'regallery')}
                value={areControlButtonsShown}
                onChange={onInputValueChange}
              />
            </Filter>

            {areControlButtonsShown && (
              <>
                <Filter isLoading={isLoading}>
                  <SwitchControl
                    id={'canFullscreen'}
                    name={__("Fullscreen button", 'regallery')}
                    value={canFullscreen}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <SwitchControl
                    id={'canShare'}
                    name={__("Share button", 'regallery')}
                    pro={true}
                    value={canShare}
                    onChange={
                      isPro
                        ? onInputValueChange
                        : () => onProFeatureClick?.('lightbox_share')
                    }
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <SwitchControl
                    id={'canDownload'}
                    name={__("Download button", 'regallery')}
                    pro={true}
                    value={canDownload}
                    onChange={
                      isPro
                        ? onInputValueChange
                        : () => onProFeatureClick?.('lightbox_download')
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
                        : () => onProFeatureClick?.('lightbox_zoom')
                    }
                  />
                </Filter>
              </>
            )}
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'isInfinite'}
                name={__("Loop", 'regallery')}
                value={isInfinite}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick?.('lightbox_loop')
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
                    : () => onProFeatureClick?.('lightbox_counter')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'padding'}
                name={__("Padding (px)", 'regallery')}
                min={0}
                max={300}
                value={padding}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <ColorControl
                id={'backgroundColor'}
                name={__("Background color", 'regallery')}
                value={backgroundColor}
                onChange={onInputValueChange}
              />
            </Filter>
          </Grid>
        }
      />
    );
  };

  const renderFilmstripSettings = (): ReactNode => {
    return (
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
                    : () => onProFeatureClick?.('enable_filmstrip')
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
        defaultExpanded={true}
      />
    );
  };

  const { isPro } = usePro();

  const renderTitleSection = (): ReactNode => {
    return (
      <Section
        header={__("Title", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'showTitle'}
                name={__("Show title", 'regallery')}
                value={showTitle}
                tooltip={
                  <p>
                    {__("The Title must be set by editing each image from \"Media\" section.", 'regallery')}
                  </p>
                }
                onChange={onInputValueChange}
              />
            </Filter>
            {showTitle && (
              <Filter isLoading={isLoading}>
                <SelectControl
                  id={'titleSource'}
                  name={__("Source", 'regallery')}
                  value={titleSource}
                  options={TitleSourceOptions}
                  onChange={(inputValue: any) => {
                    if (
                      !isPro &&
                      TitleSourceOptions.find(
                        (option) => option.value === inputValue
                      )?.isPro
                    ) {
                      onProFeatureClick?.('titleSource');
                    } else {
                      onInputValueChange(inputValue, 'titleSource');
                    }
                  }}
                />
              </Filter>
            )}
            {showTitle && (
              <Grid
                sx={{ marginLeft: 0, paddingTop: 2 }}
                container
                columns={24}
                rowSpacing={2}
                columnSpacing={4}
              >
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'titleFontSize'}
                    name={__("Font size", 'regallery')}
                    value={titleFontSize}
                    onChange={onInputValueChange}
                    unit={'vw'}
                    max={5}
                    step={0.1}
                  />
                </Filter>
              </Grid>
            )}
          </Grid>
        }
        defaultExpanded={true}
      />
    );
  };

  const renderCaptionSection = (): ReactNode => {
    return (
      <Section
        header={__("Caption", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'showCaption'}
                name={__("Show caption", 'regallery')}
                value={showCaption}
                pro={true}
                tooltip={
                  <p>
                    {__("The Caption must be set by editing each image from \"Media\" section.", 'regallery')}
                  </p>
                }
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick?.('lightbox_caption')
                }
              />
            </Filter>
            {showCaption && (
              <Filter isLoading={isLoading}>
                <SelectControl
                  id={'captionSource'}
                  name={__("Source", 'regallery')}
                  value={captionSource}
                  options={CaptionSourceOptions}
                  onChange={(inputValue: any) => {
                    if (
                      !isPro &&
                      CaptionSourceOptions.find(
                        (option) => option.value === inputValue
                      )?.isPro
                    ) {
                      onProFeatureClick?.('captionSource');
                    } else {
                      onInputValueChange(inputValue, 'captionSource');
                    }
                  }}
                />
              </Filter>
            )}
            {showCaption && (
              <Grid
                sx={{ marginLeft: 0, paddingTop: 2 }}
                container
                columns={24}
                rowSpacing={2}
                columnSpacing={4}
              >
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'captionFontSize'}
                    name={__("Font size", 'regallery')}
                    value={captionFontSize}
                    onChange={onInputValueChange}
                    unit={'vw'}
                    max={5}
                    step={0.1}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'captionFontColor'}
                    name={__("Color", 'regallery')}
                    value={captionFontColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
              </Grid>
            )}
          </Grid>
        }
        defaultExpanded={true}
      />
    );
  };

  const renderDescriptionSection = (): ReactNode => {
    return (
      <Section
        header={__("Description", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'showDescription'}
                name={__("Show description", 'regallery')}
                value={showDescription}
                tooltip={
                  <p>
                    {__("The Description must be set by editing each image from \"Media\" section.", 'regallery')}
                  </p>
                }
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick?.('lightbox_description')
                }
              />
            </Filter>
            {showDescription && (
              <Filter isLoading={isLoading}>
                <SelectControl
                  id={'descriptionSource'}
                  name={__("Source", 'regallery')}
                  value={descriptionSource}
                  options={DescriptionSourceOptions}
                  onChange={(inputValue: any) => {
                    if (
                      !isPro &&
                      DescriptionSourceOptions.find(
                        (option) => option.value === inputValue
                      )?.isPro
                    ) {
                      onProFeatureClick?.('descriptionSource');
                    } else {
                      onInputValueChange(inputValue, 'descriptionSource');
                    }
                  }}
                />
              </Filter>
            )}
            {showDescription && (
              <Grid
                sx={{ marginLeft: 0, paddingTop: 2 }}
                container
                columns={24}
                rowSpacing={2}
                columnSpacing={4}
              >
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'descriptionFontSize'}
                    name={__("Font size", 'regallery')}
                    value={descriptionFontSize}
                    onChange={onInputValueChange}
                    unit={'vw'}
                    max={5}
                    step={0.1}
                  />
                </Filter>

                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'descriptionMaxRowsCount'}
                    name={__("Max rows count", 'regallery')}
                    value={descriptionMaxRowsCount}
                    onChange={onInputValueChange}
                    min={1}
                  />
                </Filter>
              </Grid>
            )}
          </Grid>
        }
        defaultExpanded={true}
      />
    );
  };

  const renderButtonSection = (): ReactNode => {
    return (
      <Section
        header={__("Button", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'showButton'}
                name={__("Show button", 'regallery')}
                pro={true}
                value={showButton}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick?.('show_button')
                }
              />
            </Filter>
            {showButton && (
              <>
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'buttonUrlSource'}
                    name={__("URL source", 'regallery')}
                    value={buttonUrlSource}
                    options={ActionURLSourceOptions}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <SwitchControl
                    id={'openInNewTab'}
                    name={__("Open in new tab", 'regallery')}
                    value={openInNewTab}
                    onChange={onInputValueChange}
                  />
                </Filter>
              </>
            )}
            {showButton && (
              <Grid
                sx={{ marginLeft: 0, paddingTop: 2 }}
                container
                columns={24}
                rowSpacing={2}
                columnSpacing={4}
              >
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'buttonAlignment'}
                    name={__("Alignment", 'regallery')}
                    value={buttonAlignment}
                    options={TitleAlignmentOptions}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'buttonColor'}
                    name={__("Button color", 'regallery')}
                    value={buttonColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'buttonFontSize'}
                    name={__("Font size", 'regallery')}
                    value={buttonFontSize}
                    onChange={onInputValueChange}
                    unit={'vw'}
                    max={5}
                    step={0.1}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'buttonTextColor'}
                    name={__("Text color", 'regallery')}
                    value={buttonTextColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <TextControl
                    id={'buttonText'}
                    name={__("Button text", 'regallery')}
                    value={buttonText}
                    placeholder={(window as any).reacg_global?.text?.view_more}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'buttonBorderSize'}
                    name={__("Border", 'regallery')}
                    value={buttonBorderSize}
                    onChange={onInputValueChange}
                    min={0}
                    unit={'px'}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'buttonBorderColor'}
                    name={__("Border color", 'regallery')}
                    value={buttonBorderColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'buttonBorderRadius'}
                    name={__("Border radius", 'regallery')}
                    value={buttonBorderRadius}
                    onChange={onInputValueChange}
                    min={0}
                    unit={'px'}
                  />
                </Filter>
              </Grid>
            )}
          </Grid>
        }
        defaultExpanded={true}
      />
    );
  };

  const renderTextSection = (): ReactNode => {
    return (
      <Section
        header={__("Typography", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'titleAlignment'}
                name={__("Alignement", 'regallery')}
                value={titleAlignment}
                options={TitleAlignmentOptions}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'textPosition'}
                name={__("Position", 'regallery')}
                value={textPosition}
                options={LightboxTextPositionOptions}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'isTextFullWidth'}
                name={__("Full width", 'regallery')}
                value={isTextFullWidth}
                tooltip={
                  <p>
                    {__("Stretch the text container across the full lightbox width or match the current image width.", 'regallery')}
                  </p>
                }
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <FontControl
                id={'textFontFamily'}
                name={__("Font family", 'regallery')}
                value={textFontFamily}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <ColorControl
                id={'textColor'}
                name={__("Color", 'regallery')}
                value={textColor}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <ColorControl
                id={'textBackground'}
                name={__("Text background", 'regallery')}
                value={textBackground}
                onChange={onInputValueChange}
                tooltip={
                  <p>{__("Set a background color for text displayed on the image.", 'regallery')}</p>
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'invertTextColor'}
                name={__("Invert color", 'regallery')}
                pro={true}
                tooltip={
                  <p>
                    {__("Enable this to invert the text color dynamically, ensuring it stays visible against any background.", 'regallery')}
                  </p>
                }
                value={invertTextColor}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick?.('invert_color')
                }
              />
            </Filter>
          </Grid>
        }
        defaultExpanded={true}
      />
    );
  };

  return (
    <Paper elevation={0} sx={{ textAlign: 'left' }}>
      {renderMainSettings()}
      {renderTitleSection()}
      {renderCaptionSection()}
      {renderDescriptionSection()}
      {renderButtonSection()}
      {(showTitle || showCaption || showDescription || showButton) &&
        renderTextSection()}
      {renderFilmstripSettings()}
    </Paper>
  );
};

export { LightboxSettings };

