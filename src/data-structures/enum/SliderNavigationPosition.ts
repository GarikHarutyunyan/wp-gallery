import { ISelectOption } from 'components/controls/SelectControl';
import {__} from 'utils/i18n';

export enum SliderNavigationPosition {
  INSIDE = 'inside',
  OUTSIDE = 'outside',
}

export const SliderNavigationPositionOptions: ISelectOption[] = [
  {value: SliderNavigationPosition.INSIDE, title: __("Inside", 'regallery')},
  {value: SliderNavigationPosition.OUTSIDE, title: __("Outside", 'regallery')},
];
