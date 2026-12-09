import {ReactElement} from 'react';

export interface IImageSizeObject {
  url: string;
  width: number;
  height: number;
}

export interface ICategoryDTO {
  id: number;
  name: string;
  slug: string;
  count?: number;
}

export enum ImageType {
  IMAGE = 'image',
  VIDEO = 'video',
  EMBED = 'embed',
}

export interface IImageDTO {
  id: string;
  title: string;
  type: ImageType;
  caption: string;
  price: string;
  alt: string;
  description: string;
  author: string;
  date_created: string;
  exif: ReactElement;
  original: IImageSizeObject;
  sizes: IImageSizeObject[];
  action_url: string;
  item_url: string;
  checkout_url: string;
  /** CSS object-position used when this image is cropped to fit a layout item. */
  crop_position?: string;
  /** Optional second image shown on hover. */
  hover_image?: {
    id?: number;
    original: IImageSizeObject;
    sizes: IImageSizeObject[];
  } | null;
  image_title?: string;
  image_caption?: string;
  image_alt?: string;
  image_description?: string;
  category?: string;
  categories?: ICategoryDTO[];
}
