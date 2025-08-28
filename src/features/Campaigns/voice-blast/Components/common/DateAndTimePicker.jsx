import * as React from 'react';
import { DemoContainer, DemoItem } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';

export default function DateAndTimePicker({ onChanged, defaultValue, onError, label, name }) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <label htmlFor="" className="fs-13px fw-normal mb-2">
        {label}
      </label>
      <DemoContainer
        sx={{
          maxHeight: 36,
          minWidth: 'auto',
          padding: 0,
          overflow: 'hidden',
          borderRadius: '0.375rem',
          backgroundColor: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: onError ? '1px solid red' : '1px solid #b2bcc8',
          '&:focus': {
            border: '1px solid #8abffd',
          },
          // '@media (max-width: 1000px)': {
          //   minWidth: '280px',
          // },
        }}
        components={['DatePicker', 'TimePicker', 'DateTimePicker', 'DateRangePicker']}
      >
        <DemoItem sx={{}}>
          <DateTimePicker
            shouldDisableDate={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
            onError={() => onError}
            name={name}
            defaultValue={defaultValue}
            sx={{
              '& .MuiOutlinedInput-notchedOutline': {
                border: 'none !important',
              },
            }}
            onChange={onChanged}
          />
        </DemoItem>
      </DemoContainer>
    </LocalizationProvider>
  );
}
