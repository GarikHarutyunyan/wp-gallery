import {__} from 'utils/i18n';
export enum TitleSource {
  TITLE = 'title',
  CAPTION = 'caption',
  ALT = 'alt',
  DESCRIPTION = 'description',
  PRICE = 'price',
  AUTHOR = 'author',
  DATECREATED = 'date_created',
  EXIF = 'exif',
  IMAGE_TITLE = 'image_title',
  IMAGE_CAPTION = 'image_caption',
  IMAGE_ALT = 'image_alt',
  IMAGE_DESCRIPTION = 'image_description',
  CATEGORY = 'category',
}

export const TitleSourceOptions = [
  {value: TitleSource.TITLE, title: __("Item Title", 'regallery')},
  {value: TitleSource.CAPTION, title: __("Item Caption", 'regallery')},
  {value: TitleSource.ALT, title: __("Item Alt", 'regallery')},
  {value: TitleSource.DESCRIPTION, title: __("Item Description", 'regallery')},
  {value: TitleSource.IMAGE_TITLE, title: __("Image Title", 'regallery')},
  {value: TitleSource.IMAGE_CAPTION, title: __("Image Caption", 'regallery')},
  {value: TitleSource.IMAGE_ALT, title: __("Image Alt", 'regallery')},
  {value: TitleSource.IMAGE_DESCRIPTION, title: __("Image Description", 'regallery')},
  {value: TitleSource.PRICE, title: __("Product Price", 'regallery'), isPro: true},
  {value: TitleSource.AUTHOR, title: __("Author", 'regallery')},
  {value: TitleSource.DATECREATED, title: __("Date Created", 'regallery')},
  {value: TitleSource.EXIF, title: __("Image EXIF", 'regallery')},
  {value: TitleSource.CATEGORY, title: __("Category", 'regallery')},
];
