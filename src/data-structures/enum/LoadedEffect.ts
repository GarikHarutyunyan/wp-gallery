import {ISelectOption} from 'components/controls/SelectControl';
import {__} from 'utils/i18n';

export enum LoadedEffect {
  NONE = 'none',
  FADE_IN = 'fade-in',
  SLIDE_UP = 'slide-up',
  SLIDE_DOWN = 'slide-down',
  SLIDE_LEFT = 'slide-left',
  SLIDE_RIGHT = 'slide-right',
  SCALE_UP = 'scale-up',
  SWING_DOWN = 'swing-down',
  DROP = 'drop',
  FLY = 'fly',
  FLIP = 'flip',
}

export const LoadedEffectOptions: ISelectOption[] = [
  {value: LoadedEffect.NONE, title: __("None", 'regallery')},
  {value: LoadedEffect.FADE_IN, title: __("Fade In", 'regallery')},
  {value: LoadedEffect.SLIDE_UP, title: __("Slide Up", 'regallery')},
  {value: LoadedEffect.SLIDE_DOWN, title: __("Slide Down", 'regallery')},
  {value: LoadedEffect.SLIDE_LEFT, title: __("Slide Left", 'regallery')},
  {value: LoadedEffect.SLIDE_RIGHT, title: __("Slide Right", 'regallery')},
  {value: LoadedEffect.SCALE_UP, title: __("Scale Up", 'regallery')},
  {value: LoadedEffect.SWING_DOWN, title: __("Swing Down", 'regallery')},
  {value: LoadedEffect.DROP, title: __("Drop", 'regallery')},
  {value: LoadedEffect.FLY, title: __("Fly", 'regallery')},
  {value: LoadedEffect.FLIP, title: __("Flip", 'regallery')},
];

