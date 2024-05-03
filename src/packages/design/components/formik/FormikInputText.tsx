import { FunctionComponent } from 'react';
import { useFormikContext } from 'formik';

import { InputText, InputTextProps } from '../inputs';

type Props = InputTextProps & {
  name: string;
};

const FormikInputText: FunctionComponent<Props> = ({
  name,
  size = 'small',
  ...inputProps
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formik = useFormikContext<any>();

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
