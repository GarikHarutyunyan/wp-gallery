import {ISelectOption} from 'components/controls';
import {__} from 'utils/i18n';

export enum OrderBy {
  DEFAULT = 'default',
  TITLE = 'title',
  CAPTION = 'caption',
  DESCRIPTION = 'description',
  DATE = 'date',
}

export const OrderByOptions: ISelectOption[] = [
  {value: OrderBy.DEFAULT, title: __("Default", 'regallery')},
  {value: OrderBy.TITLE, title: __("Title", 'regallery')},
  {value: OrderBy.CAPTION, title: __("Caption", 'regallery')},
  {value: OrderBy.DESCRIPTION, title: __("Description", 'regallery')},
  {value: OrderBy.DATE, title: __("Date", 'regallery')},
];
