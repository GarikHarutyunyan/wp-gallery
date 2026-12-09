import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import Tooltip from '@mui/material/Tooltip';
import {ProIcon} from 'components/alert-dialog/icons/ProIcon';
import {Aligner} from 'core-components';
import React, {ReactNode} from 'react';
import {__} from 'utils/i18n';

interface ILabelWithTooltipProps {
  label?: string;
  tooltip?: ReactNode;
  pro?: boolean;
}

export const LabelWithTooltip: React.FC<ILabelWithTooltipProps> = ({
  label,
  tooltip,
  pro,
}) => {
  if (!label) return null;
  const translatedLabel = __(label);
  if (!tooltip)
    return (
      <>
        {translatedLabel}
        {pro && <ProIcon style={{marginBottom: -5, marginLeft: 5}} />}
      </>
    );
  return (
    <Aligner gap={4}>
      {translatedLabel}
      <Tooltip title={tooltip}>
        <InfoOutlinedIcon
          fontSize="small"
          className={'seetings__cursor_pointer'}
        />
      </Tooltip>
      {pro && <ProIcon />}
    </Aligner>
  );
};
