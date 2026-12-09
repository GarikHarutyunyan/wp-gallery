import {ISelectOption} from 'components/controls/SelectControl';
import {__} from 'utils/i18n';

export enum ScrollerDirection {
  LEFT = 'left',
  RIGHT = 'right',
}

export const ScrollerDirectionOptions: ISelectOption[] = [
  {value: ScrollerDirection.LEFT, title: __("Left", 'regallery')},
  {value: ScrollerDirection.RIGHT, title: __("Right", 'regallery')},
];
