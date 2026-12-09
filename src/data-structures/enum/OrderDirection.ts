import {ISelectOption} from 'components/controls';
import {__} from 'utils/i18n';

export enum OrderDirection {
  ASC = 'asc',
  DESC = 'desc',
}

export const OrderDirectionOptions: ISelectOption[] = [
  {value: OrderDirection.ASC, title: __("Ascending", 'regallery')},
  {value: OrderDirection.DESC, title: __("Descending", 'regallery')},
];
