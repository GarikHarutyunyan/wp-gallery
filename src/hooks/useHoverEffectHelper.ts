import {DataContext} from 'components/data-context/DataContext';
import {ImageType} from 'data-structures/dto/IImageDTO';
import {isImageSwapHoverEffect} from 'data-structures/enum/HoverEffect';
import {useContext} from 'react';

export const useHoverEffectHelper = (
  value?: string
): {helperText?: string; helperTextColor?: string} => {
  const dataContext = useContext(DataContext);
  const images = dataContext?.images || [];
  if (!isImageSwapHoverEffect(value)) {
    return {};
  }

  const hasAnySecondMedia = images.some(
    (img) => Boolean(img?.hover_image) || img?.type === ImageType.VIDEO
  );
  const showMissingMediaWarning = images.length > 0 && !hasAnySecondMedia;

  return {
    helperText: showMissingMediaWarning
      ? 'No items have a hover image yet. Edit an item in the gallery to add one.'
      : 'Applies only to items with a second (hover) image or video cover.',
    helperTextColor: showMissingMediaWarning
      ? 'warning.main'
      : 'text.secondary',
  };
};
