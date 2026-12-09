import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import {
  PositionControl,
  SliderControl,
  SwitchControl,
  TextControl,
} from 'components/controls';
import {useTemplates} from 'contexts';
import {usePro} from 'contexts/ProContext';
import {Section} from 'core-components/section/Section';
import {IGeneralSettings, PositionOptions} from 'data-structures';
import {Filter} from '../Filter';
import {__} from 'utils/i18n';

interface IProtectionSettingsProps {
  settings: IGeneralSettings;
  onSettingsChange: (settings: IGeneralSettings) => void;
  onProFeatureClick: (feature: string) => void;
  isLoading: boolean;
}

const ProtectionSettings = ({
  settings,
  onSettingsChange,
  onProFeatureClick,
  isLoading,
}: IProtectionSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {
    enableWatermark,
    watermarkImageURL,
    watermarkTransparency,
    watermarkSize,
    watermarkPosition,
    enableRightClickProtection,
  } = settings;

  const onInputValueChange = (inputValue: any, key?: string) => {
    resetTemplate?.();
    key && onSettingsChange?.({...settings, [key]: inputValue} as any);
  };

  const {isPro} = usePro();

  return (
    <Paper elevation={0} sx={{textAlign: 'left'}}>
      <Section
        header={__("Access Control", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'enableRightClickProtection'}
                name={__("Right-Click Protection", 'regallery')}
                pro={true}
                value={enableRightClickProtection}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('enable_right_click_protection')
                }
                tooltip={
                  <p>
                    {__("Disable right-click context menu on the gallery to prevent users from downloading or copying images.", 'regallery')}
                  </p>
                }
              />
            </Filter>
          </Grid>
        }
      />
      <Section
        header={__("Watermark", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <SwitchControl
                id={'enableWatermark'}
                name={__("Enable", 'regallery')}
                pro={true}
                tooltip={
                  <p>
                    {__("Applies a non-destructive watermark overlay. The original image remains unchanged.", 'regallery')}
                  </p>
                }
                value={enableWatermark}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('enable_watermark')
                }
              />
            </Filter>
            {enableWatermark && (
              <>
                <Filter isLoading={isLoading}>
                  <TextControl
                    id={'watermarkImageURL'}
                    name={__("Image URL", 'regallery')}
                    tooltip={
                      <p>
                        {__("Provide the absolute URL of the image you would like to use as watermark.", 'regallery')}
                      </p>
                    }
                    value={watermarkImageURL}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <SliderControl
                    id={'watermarkTransparency'}
                    name={__("Transparency (%)", 'regallery')}
                    min={0}
                    max={100}
                    value={watermarkTransparency}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <SliderControl
                    id={'watermarkSize'}
                    name={__("Size (%)", 'regallery')}
                    min={0}
                    max={100}
                    value={watermarkSize}
                    onChange={onInputValueChange}
                  />
                </Filter>
                <Filter isLoading={isLoading}>
                  <PositionControl
                    id={'watermarkPosition'}
                    name={__("Position", 'regallery')}
                    tooltip={<p>{__("Choose where the watermark will be placed.", 'regallery')}</p>}
                    value={watermarkPosition}
                    options={PositionOptions}
                    onChange={onInputValueChange}
                  />
                </Filter>
              </>
            )}
          </Grid>
        }
      />
    </Paper>
  );
};

export {ProtectionSettings};
