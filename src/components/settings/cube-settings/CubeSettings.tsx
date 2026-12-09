import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import {ClickActionSettings} from 'components/click-action-settings/ClickActionSettings';
import {NumberControl} from 'components/controls';
import {useTemplates} from 'contexts';
import {usePro} from 'contexts/ProContext';
import {Section} from 'core-components/section';
import {ICubeSettings} from 'data-structures';
import {Filter} from '../Filter';
import {__} from 'utils/i18n';

interface ICubeSettingsProps {
  settings: ICubeSettings;
  onSettingsChange: (settings: ICubeSettings) => void;
  isLoading: boolean;
  onProFeatureClick: (feature: string) => void;
}

const CubeSettings = ({
  settings,
  onSettingsChange,
  isLoading,
  onProFeatureClick,
}: ICubeSettingsProps) => {
  const {resetTemplate} = useTemplates();
  const {width, height, animationSpeed} = settings;

  const onInputValueChange = (inputValue: any, key?: string) => {
    resetTemplate?.();
    key && onSettingsChange({...settings, [key]: inputValue});
  };

  const {isPro} = usePro();

  return (
    <Paper elevation={0} sx={{textAlign: 'left'}}>
      <Section
        header={__("Layout Settings", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            <Filter isLoading={isLoading}>
              <NumberControl
                id={'width'}
                name={__("Width", 'regallery')}
                value={width}
                onChange={onInputValueChange}
                min={0}
                unit={'px'}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <NumberControl
                id={'height'}
                name={__("Height", 'regallery')}
                value={height}
                onChange={onInputValueChange}
                min={0}
                unit={'px'}
              />
            </Filter>
            <Filter isLoading={isLoading}>
              <NumberControl
                id={'animationSpeed'}
                name={__("Animation speed", 'regallery')}
                value={animationSpeed}
                pro={true}
                onChange={
                  isPro
                    ? onInputValueChange
                    : () => onProFeatureClick('animation_speed')
                }
                min={100}
                step={100}
                max={1000}
                unit={'ms'}
              />
            </Filter>
            <ClickActionSettings isLoading={isLoading} />
          </Grid>
        }
      />
    </Paper>
  );
};

export {CubeSettings};
