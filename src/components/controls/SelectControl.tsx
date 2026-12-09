import {MenuItem, TextField} from '@mui/material';
import {ProIcon} from 'components/alert-dialog/icons/ProIcon';
import React, {CSSProperties, forwardRef, ReactNode} from 'react';
import {LabelWithTooltip} from './LabelWithTooltip';
import {__} from 'utils/i18n';

interface ISelectOption {
  title: string;
  value: string;
  render?: (value?: string) => ReactNode;
  isDisabled?: boolean;
  className?: string;
  isPro?: boolean;
}

export enum ReSize {
  SMALL = 'small',
  MEDIUM = 'medium',
}

interface ISelectControlProps {
  id?: string;
  name?: string;
  tooltip?: ReactNode;
  value: string | number;
  options: ISelectOption[];
  onChange: any;
  isDisabled?: boolean;
  hideLabel?: boolean;
  size?: ReSize;
  style?: CSSProperties;
  pro?: boolean;
  helperText?: ReactNode;
  helperTextColor?: string;
}

const SelectControl: React.FC<ISelectControlProps> = forwardRef(
  (
    {
      id,
      name,
      tooltip,
      value,
      options,
      onChange,
      isDisabled,
      hideLabel,
      size,
      style,
      pro,
      helperText,
      helperTextColor,
    },
    ref
  ) => {
    const onValueChange = (event: any) => {
      onChange(event.target.value, id);
    };

    const renderValue = (selectedValue: any) => {
      const selectedOption: ISelectOption | undefined = options.find(
        (option) => option.value === selectedValue
      );

      return <>{selectedOption?.title ? __(selectedOption.title) : ''}</>;
    };

    return (
      <TextField
        ref={ref as any}
        select
        fullWidth
        label={<LabelWithTooltip label={name} tooltip={tooltip} pro={pro} />}
        variant={'standard'}
        margin={'none'}
        value={value}
        onChange={onValueChange}
        disabled={isDisabled}
        style={style}
        size={size}
        hiddenLabel={hideLabel}
        helperText={helperText}
        FormHelperTextProps={
          helperTextColor
            ? {sx: {color: helperTextColor, mt: 0.5, lineHeight: 1.35}}
            : helperText
              ? {sx: {mt: 0.5, lineHeight: 1.35}}
              : undefined
        }
        inputProps={{renderValue}}
      >
        {options.map(({value, title, render, isDisabled, className, isPro}) => {
          return (
            <MenuItem
              className={className}
              key={value}
              value={value}
              disabled={isDisabled}
            >
              {render?.(value) || __(title)}
              {isPro && (
                <ProIcon height={20} width={34} style={{marginLeft: 5}} />
              )}
            </MenuItem>
          );
        })}
      </TextField>
    );
  }
);

export {SelectControl, type ISelectOption};
