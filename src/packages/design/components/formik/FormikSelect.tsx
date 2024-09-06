import {
  FormHelperText,
  MenuItem,
  Select,
  SelectChangeEvent,
  SelectProps,
} from '@mui/material';
import { FormikValues, useFormikContext } from 'formik';
import { FunctionComponent, useMemo } from 'react';

type Props = SelectProps & {
  name: string;
  placeholder?: string;
};

const FormikSelect: FunctionComponent<Props> = ({
  placeholder,
  name,
  multiple,
  children,
  ...selectProps
}) => {
  const formik = useFormikContext<FormikValues>();
  const isSomethingSelected = useMemo(() => {
    if (!formik.values?.[name] && formik.values[name] !== 0) {
      return false;
    }
    if (
      typeof formik.values[name] !== 'object' &&
      (formik.values[name] || formik.values[name] === 0)
    ) {
      return true;
    } else if (
      Array.isArray(formik.values[name]) &&
      formik.values[name].length
    ) {
      return true;
    }

    return false;
  }, [formik.values?.[name], multiple]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (e: SelectChangeEvent<any>) => {
    if (typeof e.target.value !== 'object') {
      formik.setFieldValue(name, e.target.value);
    } else if (
      e.target.value.find((x: string) => x === 'placeholder') &&
      e.target.value.length > 1
    ) {
      formik.setFieldValue(
        name,
        e.target.value.filter((item: string) => item !== 'placeholder')
      );
    } else {
      formik.setFieldValue(name, e.target.value);
    }
  };
  return (
    <>
      <Select
        disabled={formik.isSubmitting}
        name={name}
        onChange={handleChange}
        value={
          isSomethingSelected
            ? formik.values?.[name]
            : multiple
              ? ['placeholder']
              : 'placeholder'
        }
        fullWidth
        multiple={multiple}
        renderValue={
          multiple
            ? (selected) => {
              if (!formik.values?.[name].length) {
                return placeholder;
              }
              return selected.join(', ');
            }
            : undefined
        }
        sx={{
          '& .MuiSelect-select': {
            whiteSpace: 'normal',
            minHeight: '1.4375em',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
          },
        }}
        {...selectProps}
      >
        {placeholder && (
          <MenuItem disabled value='placeholder'>
            <em>{placeholder}</em>
          </MenuItem>
        )}
        {children}
      </Select>

      {!!formik.errors[name] && (
        <FormHelperText error>{formik.errors[name] as string}</FormHelperText>
      )}
    </>
  );
};

export default FormikSelect;
