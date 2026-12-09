import Grid from '@mui/material/Grid';
import { SelectControl, SwitchControl } from 'components/controls';
import { useSettings } from 'components/settings';
import { Filter } from 'components/settings/Filter';
import { useTemplates } from 'contexts';
import {
  ActionURLSourceOptions,
  IGeneralSettings,
  ImageClickAction,
  ImageClickActionOptions,
} from 'data-structures';
import { ReactElement } from 'react';
import {__} from 'utils/i18n';

interface IClickActionSettingsProps {
  isLoading?: boolean;
}

const ClickActionSettings = ({ isLoading }: IClickActionSettingsProps) => {
  const { resetTemplate } = useTemplates();
  const { generalSettings, changeGeneralSettings: onActionChange } =
    useSettings();
  const { clickAction, openUrlInNewTab, actionUrlSource } =
    generalSettings as IGeneralSettings;

  const isClickActionUrl: boolean = clickAction === ImageClickAction.URL;

  const onActionValueChange = (inputValue: any, key?: string) => {
    resetTemplate?.();
    key && onActionChange?.({ ...generalSettings, [key]: inputValue } as any);
  };

  const renderClickActionInfo = (): ReactElement => {
    return (
      <>
        <p>
          <b>{__('Open Lightbox:', 'regallery')}</b>{' '}
          {__(
            'Clicking an image opens a lightbox. You can adjust settings in the "Lightbox" tab.',
            'regallery'
          )}
        </p>
        <p>
          <b>{__('Open Link:', 'regallery')}</b>{' '}
          {__(
            'Clicking an image redirects to a specified URL. The URL must be set by editing each image from "Media" section.',
            'regallery'
          )}
        </p>
      </>
    );
  };

  return (
    <Grid
      sx={{ marginLeft: 0, paddingTop: 2 }}
      container
      columns={24}
      rowSpacing={2}
      columnSpacing={4}
    >
      <Filter isLoading={isLoading}>
        <SelectControl
          id={'clickAction'}
          name={__("Click action", 'regallery')}
          tooltip={renderClickActionInfo()}
          value={clickAction}
          options={ImageClickActionOptions}
          onChange={onActionValueChange}
        />
      </Filter>
      {isClickActionUrl ? (
        <>
          <Filter isLoading={isLoading}>
            <SwitchControl
              id={'openUrlInNewTab'}
              name={__("Open link in new tab", 'regallery')}
              value={openUrlInNewTab}
              onChange={onActionValueChange}
            />
          </Filter>
          <Filter isLoading={isLoading}>
            <SelectControl
              id={'actionUrlSource'}
              name={__("Link source", 'regallery')}
              value={actionUrlSource}
              options={ActionURLSourceOptions}
              onChange={onActionValueChange}
            />
          </Filter>
        </>
      ) : null}
    </Grid>
  );
};

export { ClickActionSettings };

