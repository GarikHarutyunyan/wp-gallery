import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import {ClickActionSettings} from 'components/click-action-settings/ClickActionSettings';
import {useTemplates} from 'contexts';
import {Section} from 'core-components/section';
import {IMosaicSettings} from 'data-structures';
import {NumberControl, SliderControl} from '../../controls';
import {Filter} from '../Filter';
import {__} from 'utils/i18n';

interface IMosaicSettingsProps {
  settings: IMosaicSettings;
  onSettingsChange: (settings: IMosaicSettings) => void;
  onProFeatureClick: (feature: string) => void;
  isLoading: boolean;
}

const MosaicSettings = ({
  settings,
  onSettingsChange,
  isLoading,
}: IMosaicSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {width, columns} = settings;

  const onInputValueChange = (inputValue: unknown, key?: string) => {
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
              <SliderControl
                id={'width'}
                name={__("Width (%)", 'regallery')}
                min={10}
                max={100}
                value={width}
                onChange={onInputValueChange}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <NumberControl
                id={'columns'}
                name={__("Columns", 'regallery')}
                value={columns}
                min={1}
                onChange={onInputValueChange}
              />
            </Filter>
            <ClickActionSettings isLoading={isLoading} />
          </Grid>
        }
      />
    </Paper>
  );
};

export {MosaicSettings};
