import { type ChangeEvent, useRef } from "react";
import { IconButton, InputAdornment, TextField, type TextFieldProps } from "@mui/material";
import ClearIcon from '@mui/icons-material/Clear';


export const MyInput: React.FC<TextFieldProps> = (props) => {
  const {
    onChange,
    value,
    ...inputProps
  } = props;
  const inputRef = useRef<HTMLInputElement | null>(null);

  const clear = () => {
    onChange?.({ target: {value: '' }} as ChangeEvent<HTMLInputElement>);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <TextField
      size='small'
      inputRef={inputRef}
      onChange={onChange}
      value={value}
      slotProps={{
        input: {
          endAdornment: value ? (
            <InputAdornment position="end">
              <IconButton><ClearIcon onClick={clear} /></IconButton>
            </InputAdornment>
          ) : undefined
        }
      }}
      {...inputProps}
    />
  )
};