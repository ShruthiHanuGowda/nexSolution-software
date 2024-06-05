import {
  Button,
  InputText,
  MenuItem,
  Select,
} from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid, ListItemText } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';
import { ROUTES } from '@flyksoft/routes/router';
import { SelectChangeEvent } from '@mui/material/Select';
import { useTheme } from '@mui/system';
import { useGetBranches } from 'apis/settings/Business/branch';
import { useAddResource, useGetGroupResource } from 'apis/settings/Resources/Resources';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { resourceSettingSchema } from 'schemas';
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: 48 * 4.5 + 8,
      width: 250,
    },
  },
};

export const AddEditPage = (props: { edit: boolean }) => {
  const theme = useTheme();
  const [branch, setBranch] = useState<string[]>([]);
  const [country, setCountry] = useState('');
  const navigate = useNavigate();
  const { branches } = useGetBranches();
  const { addResourceHandler, isLoading, isSuccess } = useAddResource();
  const {
    data: resourceGroups,
    isLoading: resourceGroupLoading,
    isSuccess: resourceGroupSuccess
  } = useGetGroupResource();
  const onSubmit = (values, actions) => {
    addResourceHandler({ ...values })
  }
  useEffect(() => {
    if (isSuccess) {
      navigate(-1)
    }
  }, [isSuccess])
  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    setValues,
    resetForm,
  } = useFormik({
    initialValues: {
      name: "",
      group: "",
      branches: []
    },
    validationSchema: resourceSettingSchema,
    onSubmit,
  });

  const handleChangeBranch = (event: SelectChangeEvent<typeof branch>) => {
    const value = event;
    const result = branches?.filter(brnch => value?.includes(brnch.name))?.map(brnch => brnch.id);
    setFieldValue('branches', result)
    setBranch(
      typeof value === 'string' ? value.split(',') : result,
    );
  };
  const handleGroupChanged = (event: SelectChangeEvent<typeof branch>) => {
    const result = resourceGroups?.results?.find((rGrp) => rGrp.name === event);
    setFieldValue('group', result.id)

  }
  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
      <Grid
        container
        p={2}
        lg={8}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: 'auto',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
          overflow: 'hidden',
        }}
        direction='column'
        mt={4}
        ml={4}
        mb={20}
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={600} fontSize={20}>
            {props.edit ? "Edit Resource" : "New Resource"}
          </Body2>
        </Grid>
        <Grid item mt={3}>
          <Body2
            fontSize={13}
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 500,
            }}
            mb={1}
          >
            Resource Name
          </Body2>
          <InputText
            size='small'
            placeholder='champagne Room, Machine 1, etc.'
            sx={{
              '& .MuiInputBase-input::placeholder': {
                fontSize: '13px',
              },
            }}
            value={values.name}
            id='name'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.name && touched.name && (
            <ErrorTitle>{errors.name}</ErrorTitle>
          )}
          <Grid item mt={3}>
            <Body2
              fontSize={13}
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 500,
              }}
              mb={1}
            >
              Group Name
            </Body2>
            <Select
              onChange={(value) => {
                handleGroupChanged(value);
              }}
              defaultValue='Select group'
              fullWidth
              id='group'
            >
              {resourceGroups?.results?.map((i) => (
                <MenuItem value={i.name}>{i.name}</MenuItem>
              ))}
            </Select>
            {errors.group && touched.group && (
              <ErrorTitle>{errors.group}</ErrorTitle>
            )}
          </Grid>
          <Grid item mt={.5}>
            <ClickText
              text="Add group"
              ClickIcon={<AddSquare />}
              onClick={() => navigate(ROUTES.SETTING_RESOURCES_ADD_GROUP.main.href)}
            />
          </Grid>
          <Grid item mt={3}>
            <Body2
              fontSize={13}
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 500,
              }}
              mb={1}
            >
              Branch
            </Body2>
            <Select
              value={branch}
              defaultValue='Select markup tools'
              fullWidth
              onChange={handleChangeBranch}
              name='branch'
              renderValue={(selected) => selected.join(', ')}
              multiple
              MenuProps={MenuProps}
              id='branches'
            >
              {
                branches?.map((brnch: { name: string; id: string }) => (
                  <MenuItem id={brnch.id} value={brnch.name}>
                    <ListItemText primary={brnch.name} />
                  </MenuItem>
                ))
              }
            </Select>
            {errors.branches && touched.branches && (
              <ErrorTitle>{errors.branches}</ErrorTitle>
            )}
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              type='submit'
              disabled={isLoading}
            >
              Create
            </Button>
          </Box>
        </Grid>
      </Grid>
    </form>
  );
};
