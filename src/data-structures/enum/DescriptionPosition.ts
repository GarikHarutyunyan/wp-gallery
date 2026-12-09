import {__} from 'utils/i18n';
export enum DescriptionPosition {
  ABOVE = 'above',
  BELOW = 'below',
}

export const DescriptionPositionOptions = [
  {value: DescriptionPosition.ABOVE, title: __("Above", 'regallery')},
  {value: DescriptionPosition.BELOW, title: __("Below", 'regallery')},
];
