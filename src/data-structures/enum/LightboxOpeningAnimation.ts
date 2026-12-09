import {ISelectOption} from 'components/controls/SelectControl';
import {__} from 'utils/i18n';

export enum LightboxOpeningAnimation {
  NONE = 'none',
  FADE_IN = 'fade-in',
  ZOOM_IN = 'zoom-in',
  ZOOM_OUT = 'zoom-out',
  SLIDE_UP = 'slide-up',
  SLIDE_DOWN = 'slide-down',
  SLIDE_LEFT = 'slide-left',
  SLIDE_RIGHT = 'slide-right',
  FLIP = 'flip',
}

export const LightboxOpeningAnimationOptions: ISelectOption[] = [
  {value: LightboxOpeningAnimation.NONE, title: __("None", 'regallery')},
  {value: LightboxOpeningAnimation.FADE_IN, title: __("Fade In", 'regallery')},
  {value: LightboxOpeningAnimation.ZOOM_IN, title: __("Zoom In", 'regallery')},
  {value: LightboxOpeningAnimation.ZOOM_OUT, title: __("Zoom Out", 'regallery')},
  {value: LightboxOpeningAnimation.SLIDE_UP, title: __("Slide Up", 'regallery')},
  {value: LightboxOpeningAnimation.SLIDE_DOWN, title: __("Slide Down", 'regallery')},
  {value: LightboxOpeningAnimation.SLIDE_LEFT, title: __("Slide Left", 'regallery')},
  {value: LightboxOpeningAnimation.SLIDE_RIGHT, title: __("Slide Right", 'regallery')},
  {value: LightboxOpeningAnimation.FLIP, title: __("Flip", 'regallery')},
];

