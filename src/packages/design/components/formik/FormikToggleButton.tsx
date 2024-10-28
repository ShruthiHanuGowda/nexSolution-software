import { FormControlLabel, Switch, SwitchProps } from '@mui/material';
import { FormikValues, useFormikContext } from 'formik';
import React from 'react';

interface FormikToggleButtonProps extends SwitchProps {
    name: string; label: string
}

const FormikSwitch: React.FC<FormikToggleButtonProps> = ({
    name,
    label,
    ...switchProps
}) => {
    const formik = useFormikContext<FormikValues>();
    return (
        <FormControlLabel
            control={
                <Switch
                    {...switchProps}
                    {...formik.getFieldProps(name)}
                    checked={!!formik.values[name]}
                    onChange={(e) => formik.setFieldValue(name, !!e.target.checked)}
                />
            }
            label={label}
        />
    );
};

export default FormikSwitch;