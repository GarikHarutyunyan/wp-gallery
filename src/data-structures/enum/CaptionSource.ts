import {__} from 'utils/i18n';
export enum CaptionSource {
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

export const CaptionSourceOptions = [
  {value: CaptionSource.TITLE, title: __("Item Title", 'regallery')},
  {value: CaptionSource.CAPTION, title: __("Item Caption", 'regallery')},
  {value: CaptionSource.ALT, title: __("Item Alt", 'regallery')},
  {value: CaptionSource.DESCRIPTION, title: __("Item Description", 'regallery')},
  {value: CaptionSource.IMAGE_TITLE, title: __("Image Title", 'regallery')},
  {value: CaptionSource.IMAGE_CAPTION, title: __("Image Caption", 'regallery')},
  {value: CaptionSource.IMAGE_ALT, title: __("Image Alt", 'regallery')},
  {value: CaptionSource.IMAGE_DESCRIPTION, title: __("Image Description", 'regallery')},
  {value: CaptionSource.PRICE, title: __("Product Price", 'regallery'), isPro: true},
  {value: CaptionSource.AUTHOR, title: __("Author", 'regallery')},
  {value: CaptionSource.DATECREATED, title: __("Date Created", 'regallery')},
  {value: CaptionSource.EXIF, title: __("Image EXIF", 'regallery')},
  {value: CaptionSource.CATEGORY, title: __("Category", 'regallery')},
];
