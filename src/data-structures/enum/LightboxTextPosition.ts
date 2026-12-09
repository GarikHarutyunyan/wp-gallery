import {__} from 'utils/i18n';
export enum LightboxTextPosition {
  TOP = 'top',
  BOTTOM = 'bottom',
  ABOVE = 'above',
  BELOW = 'below',
}

export const LightboxTextPositionOptions = [
  {value: LightboxTextPosition.TOP, title: __("Top", 'regallery')},
  {value: LightboxTextPosition.BOTTOM, title: __("Bottom", 'regallery')},
  {value: LightboxTextPosition.ABOVE, title: __("Above", 'regallery')},
  {value: LightboxTextPosition.BELOW, title: __("Below", 'regallery')},
];
