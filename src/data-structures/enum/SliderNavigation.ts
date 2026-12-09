import { ISelectOption } from 'components/controls/SelectControl';
import {__} from 'utils/i18n';

export enum SliderNavigation {
  ARROWS_AND_DOTS = 'arrowsAndDots',
  ARROWS = 'arrows',
  DOTS = 'dots',
  NONE = 'none',
}

export const SliderNavigationOptions: ISelectOption[] = [
  {value: SliderNavigation.ARROWS_AND_DOTS, title: __("Arrows and Dots", 'regallery')},
  {value: SliderNavigation.ARROWS, title: __("Arrows", 'regallery')},
  {value: SliderNavigation.DOTS, title: __("Dots", 'regallery')},
  {value: SliderNavigation.NONE, title: __("None", 'regallery')},
];
