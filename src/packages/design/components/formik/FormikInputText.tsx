import { FunctionComponent } from 'react';
import { FormikValues, useFormikContext } from 'formik';

import { InputText, InputTextProps } from '../inputs';

type Props = InputTextProps & {
  name: string;
};

const FormikInputText: FunctionComponent<Props> = ({
  name,
  size = 'small',
  ...inputProps
}) => {
  const formik = useFormikContext<FormikValues>();

  return (
    <InputText
      {...formik.getFieldProps(name)}
      size={size}
      disabled={formik.isSubmitting}
      error={!!formik.errors[name]}
      helperText={formik.errors[name] ? (formik.errors[name] as string) : ''}
      {...inputProps}
    />
  );
};

export default FormikInputText;
