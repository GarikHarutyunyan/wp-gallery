import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import {ClickActionSettings} from 'components/click-action-settings/ClickActionSettings';
import {useTemplates} from 'contexts';
import {Section} from 'core-components/section/Section';
import {AspectRatioOptions, IGridSettings} from 'data-structures';
import {NumberControl, SelectControl, SwitchControl} from '../../controls';
import {Filter} from '../Filter';
import {__} from 'utils/i18n';

interface IGridSettingsProps {
  settings: IGridSettings;
  onSettingsChange: (settings: IGridSettings) => void;
  isLoading?: boolean;
}

const GridSettings = ({
  settings,
  onSettingsChange,
  isLoading,
}: IGridSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {
    fillContainer,
    imageFit: rawImageFit,
    alignment,
    aspectRatio,
    width,
    height,
    columns,
  } = settings;

  const imageFit =
    rawImageFit ?? ((settings as any).autoHeight ? 'auto-height' : 'cover');
  const isAutoHeight = imageFit === 'auto-height';

  const onInputValueChange = (inputValue: any, key?: string) => {
    resetTemplate?.();

    key && onSettingsChange({...settings, [key]: inputValue});
  };

  return (
    <Paper elevation={0} sx={{textAlign: 'left'}}>
      <Section
        header={__("Layout Settings", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'fillContainer'}
                name={__("Fill container", 'regallery')}
                tooltip={
                  <p>
                    {__("Choose how thumbnails are sized. Enable “Fill Container” to let thumbnails scale automatically to fill the available space using Image aspect ratio and Columns. Disable to set fixed Image width and height manually (container may not always be filled).", 'regallery')}
                  </p>
                }
                value={fillContainer}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'imageFit'}
                name={__("Image fit", 'regallery')}
                tooltip={
                  <p>
                    {__("Choose how images fit their thumbnail box: Cover crops to fill the box (crop position can be changed for each image separately or in bulk during image edit), Auto height keeps original proportions by adjusting height, and Contain fits the entire image inside the box without cropping.", 'regallery')}
                  </p>
                }
                value={imageFit}
                options={[
                  {value: 'cover', title: __("Cover", 'regallery')},
                  {value: 'auto-height', title: __("Auto height", 'regallery')},
                  {value: 'contain', title: __("Contain", 'regallery')},
                ]}
                onChange={onInputValueChange}
              />
            </Filter>
            {isAutoHeight && (
              <Filter isLoading={isLoading}>
                <SelectControl
                  id={'alignment'}
                  name={__("Alignment", 'regallery')}
                  value={alignment}
                  options={[
                    {value: 'top', title: __("Top", 'regallery')},
                    {value: 'center', title: __("Center", 'regallery')},
                    {value: 'bottom', title: __("Bottom", 'regallery')},
                  ]}
                  onChange={onInputValueChange}
                />
              </Filter>
            )}
            {fillContainer ? (
              !isAutoHeight && (
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'aspectRatio'}
                    name={__("Image aspect ratio", 'regallery')}
                    value={aspectRatio}
                    options={AspectRatioOptions}
                    onChange={onInputValueChange}
                  />
                </Filter>
              )
            ) : (
              <>
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'width'}
                    name={__("Image width", 'regallery')}
                    value={width}
                    onChange={onInputValueChange}
                    min={0}
                    unit={'px'}
                  />
                </Filter>
                {!isAutoHeight && (
                  <Filter isLoading={isLoading}>
                    <NumberControl
                      id={'height'}
                      name={__("Image height", 'regallery')}
                      value={height}
                      onChange={onInputValueChange}
                      min={0}
                      unit={'px'}
                    />
                  </Filter>
                )}
              </>
            )}
            <Filter isLoading={isLoading}>
              <NumberControl
                id={'columns'}
                name={__("Columns", 'regallery')}
                value={columns}
                onChange={onInputValueChange}
                min={1}
              />
            </Filter>
            <ClickActionSettings isLoading={isLoading} />
          </Grid>
        }
      />
    </Paper>
  );
};

export {GridSettings};
