import {Grid} from '@mui/material';
import {
  ColorControl,
  NumberControl,
  SelectControl,
  SliderControl,
  SwitchControl,
} from 'components/controls';
import {useTemplates} from 'contexts';
import {Section} from 'core-components';
import {
  GalleryType,
  ScrollerDirectionOptions,
  SliderNavigation,
  SliderNavigationOptions,
  SliderNavigationPositionOptions,
} from 'data-structures';
import {ReactElement, useMemo} from 'react';
import {useSettings} from '../..';
import {Filter} from '../../Filter';
import {__} from 'utils/i18n';

interface IControlsSectionProps {
  onProFeatureClick: (utmMedium: string) => void;
  isLoading: boolean;
  isPro: boolean;
}

const ControlsSection = ({
  onProFeatureClick,
  isLoading,
  isPro,
}: IControlsSectionProps): ReactElement | null => {
  const {resetTemplate} = useTemplates();
  const {
    type,
    slideshowSettings,
    changeSlideshowSettings,
    cubeSettings,
    changeCubeSettings,
    carouselSettings,
    changeCarouselSettings,
    cardsSettings,
    changeCardsSettings,
    coverflowSettings,
    changeCoverflowSettings,
    scrollerSettings,
    changeScrollerSettings,
  } = useSettings();

  const sliderNavigationSettings = useMemo(() => {
    switch (type) {
      case GalleryType.SLIDESHOW:
        return {
          settings: slideshowSettings,
          onChange: changeSlideshowSettings,
        };
      case GalleryType.CUBE:
        return {
          settings: cubeSettings,
          onChange: changeCubeSettings,
        };
      case GalleryType.CAROUSEL:
        return {
          settings: carouselSettings,
          onChange: changeCarouselSettings,
        };
      case GalleryType.CARDS:
        return {
          settings: cardsSettings,
          onChange: changeCardsSettings,
        };
      case GalleryType.COVERFLOW:
        return {
          settings: coverflowSettings,
          onChange: changeCoverflowSettings,
        };
      case GalleryType.SCROLLER:
        return {
          settings: scrollerSettings,
          onChange: changeScrollerSettings,
        };
      default:
        return null;
    }
  }, [
    cardsSettings,
    carouselSettings,
    changeCardsSettings,
    changeCarouselSettings,
    changeCoverflowSettings,
    changeCubeSettings,
    changeSlideshowSettings,
    coverflowSettings,
    cubeSettings,
    slideshowSettings,
    scrollerSettings,
    changeScrollerSettings,
    type,
  ]);

  if (!sliderNavigationSettings?.settings) {
    return null;
  }

  const onSliderNavigationChange = (inputValue: any, key?: string) => {
    if (
      !sliderNavigationSettings?.settings ||
      !sliderNavigationSettings.onChange
    ) {
      return;
    }

    resetTemplate?.();
    key &&
      sliderNavigationSettings.onChange({
        ...sliderNavigationSettings.settings,
        [key]: inputValue,
      } as any);
  };

  if (type === GalleryType.SLIDESHOW) {
    const {isSlideshowAllowed, autoplay, slideDuration, isInfinite} =
      sliderNavigationSettings.settings as any;

    return (
      <Section
        header={__("Controls", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'isSlideshowAllowed'}
                name={__("Show Play / Pause button", 'regallery')}
                value={isSlideshowAllowed}
                onChange={onSliderNavigationChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'autoplay'}
                name={__("Autoplay", 'regallery')}
                value={autoplay}
                onChange={onSliderNavigationChange}
              />
            </Filter>
            {autoplay || isSlideshowAllowed ? (
              <Filter isLoading={isLoading}>
                <NumberControl
                  id={'slideDuration'}
                  name={__("Autoplay speed", 'regallery')}
                  value={slideDuration}
                  onChange={onSliderNavigationChange}
                  min={700}
                  unit={'ms'}
                />
              </Filter>
            ) : null}
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'isInfinite'}
                name={__("Loop", 'regallery')}
                value={isInfinite}
                pro={true}
                onChange={
                  isPro
                    ? onSliderNavigationChange
                    : () => onProFeatureClick('loop')
                }
              />
            </Filter>
          </Grid>
        }
      />
    );
  }

  if (
    type === GalleryType.CUBE ||
    type === GalleryType.CAROUSEL ||
    type === GalleryType.CARDS ||
    type === GalleryType.COVERFLOW
  ) {
    const {
      navigation: sliderNavigation,
      arrowsSize,
      arrowsColor,
      dotsPosition,
      dotsSize,
      dotsGap,
      activeDotColor,
      inactiveDotsColor,
      autoplay,
      slideDuration,
      playAndPauseAllowed,
      showVideoCover,
      showVideoControls,
      isInfinite,
    } = sliderNavigationSettings.settings as any;

    return (
      <Section
        header={__("Controls", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'playAndPauseAllowed'}
                name={__("Show Play / Pause button", 'regallery')}
                value={playAndPauseAllowed}
                pro={true}
                onChange={
                  isPro
                    ? onSliderNavigationChange
                    : () => onProFeatureClick('play_pause_button')
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'autoplay'}
                name={__("Autoplay", 'regallery')}
                value={autoplay}
                onChange={onSliderNavigationChange}
              />
            </Filter>
            {autoplay || playAndPauseAllowed ? (
              <Filter isLoading={isLoading}>
                <NumberControl
                  id={'slideDuration'}
                  name={__("Autoplay speed", 'regallery')}
                  value={slideDuration}
                  onChange={onSliderNavigationChange}
                  min={2000}
                  unit={'ms'}
                />
              </Filter>
            ) : null}
            {type === GalleryType.CUBE ? (
              <Filter isLoading={isLoading}>
                <SwitchControl
                  id={'isInfinite'}
                  name={__("Loop", 'regallery')}
                  value={isInfinite}
                  pro={true}
                  onChange={
                    isPro
                      ? onSliderNavigationChange
                      : () => onProFeatureClick('loop')
                  }
                />
              </Filter>
            ) : null}
            {!showVideoCover ? (
              <Filter isLoading={isLoading}>
                <SwitchControl
                  id={'showVideoControls'}
                  name={__("Show video controls", 'regallery')}
                  value={showVideoControls}
                  pro={true}
                  onChange={
                    isPro
                      ? onSliderNavigationChange
                      : () => onProFeatureClick('video_controls')
                  }
                />
              </Filter>
            ) : null}
            <Grid
              sx={{marginLeft: 0, paddingTop: 2}}
              container
              columns={24}
              rowSpacing={2}
              columnSpacing={4}
            >
              <Filter isLoading={isLoading}>
                <SelectControl
                  id={'navigation'}
                  name={__("Navigation type", 'regallery')}
                  value={sliderNavigation}
                  options={SliderNavigationOptions}
                  onChange={onSliderNavigationChange}
                />
              </Filter>
            </Grid>
            {(sliderNavigation === SliderNavigation.ARROWS ||
              sliderNavigation === SliderNavigation.ARROWS_AND_DOTS) && (
              <Grid
                sx={{marginLeft: 0, paddingTop: 2}}
                container
                columns={24}
                rowSpacing={2}
                columnSpacing={4}
              >
                <Filter isLoading={isLoading}>
                  <SliderControl
                    id={'arrowsSize'}
                    name={__("Arrows size (px)", 'regallery')}
                    min={0}
                    max={100}
                    value={arrowsSize}
                    pro={true}
                    onChange={
                      isPro
                        ? onSliderNavigationChange
                        : () => onProFeatureClick('arrows_size')
                    }
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'arrowsColor'}
                    name={__("Arrows color", 'regallery')}
                    value={arrowsColor}
                    pro={true}
                    onChange={
                      isPro
                        ? onSliderNavigationChange
                        : () => onProFeatureClick('arrows_color')
                    }
                  />
                </Filter>
              </Grid>
            )}
            {(sliderNavigation === SliderNavigation.DOTS ||
              sliderNavigation === SliderNavigation.ARROWS_AND_DOTS) && (
              <Grid
                sx={{marginLeft: 0, paddingTop: 2}}
                container
                columns={24}
                rowSpacing={2}
                columnSpacing={4}
              >
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'dotsPosition'}
                    name={__("Dots position", 'regallery')}
                    value={dotsPosition}
                    options={SliderNavigationPositionOptions}
                    onChange={onSliderNavigationChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <SliderControl
                    id={'dotsSize'}
                    name={__("Dots size (px)", 'regallery')}
                    min={0}
                    max={100}
                    value={dotsSize}
                    pro={true}
                    onChange={
                      isPro
                        ? onSliderNavigationChange
                        : () => onProFeatureClick('dots_size')
                    }
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <SliderControl
                    id={'dotsGap'}
                    name={__("Dots gap (px)", 'regallery')}
                    min={0}
                    max={50}
                    value={dotsGap}
                    pro={true}
                    onChange={
                      isPro
                        ? onSliderNavigationChange
                        : () => onProFeatureClick('dots_gap')
                    }
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'activeDotColor'}
                    name={__("Active dot color", 'regallery')}
                    value={activeDotColor}
                    pro={true}
                    onChange={
                      isPro
                        ? onSliderNavigationChange
                        : () => onProFeatureClick('active_dot_color')
                    }
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'inactiveDotsColor'}
                    name={__("Inactive dots color", 'regallery')}
                    value={inactiveDotsColor}
                    pro={true}
                    onChange={
                      isPro
                        ? onSliderNavigationChange
                        : () => onProFeatureClick('inactive_dots_color')
                    }
                  />
                </Filter>
              </Grid>
            )}
          </Grid>
        }
      />
    );
  }

  if (type === GalleryType.SCROLLER) {
    const {animationSpeed, pauseOnHover, scrollDirection} =
      sliderNavigationSettings.settings as any;

    return (
      <Section
        header={__("Controls", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'scrollDirection'}
                name={__("Scroll direction", 'regallery')}
                value={scrollDirection}
                options={ScrollerDirectionOptions}
                onChange={onSliderNavigationChange}
                tooltip={
                  <p>
                    {__("Set the scrolling direction of the first row. Each additional row automatically moves in the opposite direction of the previous row.", 'regallery')}
                  </p>
                }
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SliderControl
                id={'animationSpeed'}
                name={__("Scroll speed", 'regallery')}
                value={animationSpeed}
                onChange={onSliderNavigationChange}
                min={0}
                max={400}
                step={10}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'pauseOnHover'}
                name={__("Pause on hover", 'regallery')}
                value={pauseOnHover}
                onChange={onSliderNavigationChange}
              />
            </Filter>
          </Grid>
        }
      />
    );
  }

  return null;
};

export {ControlsSection};
