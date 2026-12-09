import {IPositionOption} from 'components/controls';
import {__} from 'utils/i18n';

export enum Position {
  TOPLEFT = 'top-left',
  TOPCENTER = 'top-center',
  TOPRIGHT = 'top-right',
  MIDDLLEFT = 'middle-left',
  MIDDLECENTER = 'middle-center',
  MIDDLERIGHT = 'middle-right',
  BOTTOMLEFT = 'bottom-left',
  BOTTOMCENTER = 'bottom-center',
  BOTTOMRIGHT = 'bottom-right',
}

export const PositionOptions: IPositionOption[] = [
  {value: Position.TOPLEFT, title: __("Top Left", 'regallery')},
  {value: Position.TOPCENTER, title: __("Top Center", 'regallery')},
  {value: Position.TOPRIGHT, title: __("Top Right", 'regallery')},
  {value: Position.MIDDLLEFT, title: __("Middle Left", 'regallery')},
  {value: Position.MIDDLECENTER, title: __("Middle Center", 'regallery')},
  {value: Position.MIDDLERIGHT, title: __("Middle Right", 'regallery')},
  {value: Position.BOTTOMLEFT, title: __("Bottom Left", 'regallery')},
  {value: Position.BOTTOMCENTER, title: __("Bottom Center", 'regallery')},
  {value: Position.BOTTOMRIGHT, title: __("Bottom Right", 'regallery')},
];
