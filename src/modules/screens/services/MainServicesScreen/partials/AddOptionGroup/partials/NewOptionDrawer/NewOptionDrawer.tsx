import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { useUpdateCustomizationOption } from 'apis/Service/serviceApis';
import { useAtom } from 'jotai';
import * as yup from 'yup';

import {
  Body2,
  Subtitle2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  ButtonBase,
  Drawer,
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { CloseSvg } from '@flyksoft/icons/svg/common/CloseSvg';

import { optionServiceAtom } from '../..';

import { EmployeeExclude } from './partials/EmployeeExclude/EmployeeExclude';
import { ResourceRequirements } from './partials/ResourceRequirements/ResourceRequirements';
import { ServiceDuration } from './partials/ServiceDuration/ServiceDuration';
import { ServicePrice } from './partials/ServicePrice/ServicePrice';

export const NewOptionDrawer = (props: any) => {
  const [newOption, setNewOption] = useAtom(optionServiceAtom);
  const [serviceDuration, setServiceDuration] = useState<boolean>(false);
  const [servicePrice, setServicePrice] = useState<boolean>(false);
  const [resourceReq, setResourceReq] = useState<boolean>(false);
  const [someEmployee, setSomeEmployee] = useState<boolean>(false);
  const [advanceOption, setAdvanceOption] = useState<boolean>(false);
  console.log('newOption', newOption);
  const { id } = useParams();

  const schema = yup
    .object({
      // name: yup.string().required('required'),
      // customerPrompt: yup.string().required('required'),
    })
    .required();

  const {
    handleSubmit,
    control,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm({
    mode: 'onBlur',
    resolver: yupResolver(schema),
  });
  console.log('errors111', errors);

  const updateCustomizationMutation = useUpdateCustomizationOption(BRANCH_ID);

  const onSubmit = () => {
    console.log('222222', errors);

    updateCustomizationMutation({ serviceId: id, updatedOption: newOption });
  };
  const list = () => (
    <Box sx={{ width: { lg: '500px', xs: '100%' } }} role='presentation'>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          p: { lg: 4, xs: 3 },
          pb: {
            lg: 8,
            xs: 3,
          },
          width: '100%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            gap: 3,
          }}
        >
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2 fontSize={20}>New Option</Subtitle2>
        </Box>
        <Grid container direction='column' mt={4}>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Option Name
            </Body2>
            <InputText
              size='small'
              placeholder='Enter option name'
              value={newOption?.options?.[0]?.name}
              onChange={(e) =>
                setNewOption({
                  ...newOption,
                  options: newOption.options.map((option, index) =>
                    index === 0 ? { ...option, name: e.target.value } : option
                  ),
                })
              }
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Description
            </Body2>
            <InputText
              size='small'
              placeholder='Enter your description'
              value={newOption?.options?.[0]?.description}
              onChange={(e) =>
                setNewOption({
                  ...newOption,
                  options: newOption.options.map((option, index) =>
                    index === 0
                      ? { ...option, description: e.target.value }
                      : option
                  ),
                })
              }
            />
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 400,
              }}
              mb={1}
              mt={1}
            >
              This description will be visible to customers in online booking
            </Body2>
          </Grid>
          <Grid item mt={1}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  checked={serviceDuration}
                  onChange={() => setServiceDuration(!serviceDuration)}
                  name='This option changes the service duration'
                />
              }
              label={'This option changes the service duration'}
            />
            <ServiceDuration serviceDuration={serviceDuration} />
          </Grid>
          <Grid item mt={2}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  checked={servicePrice}
                  onChange={() => setServicePrice(!servicePrice)}
                  name='This option changes the service price'
                />
              }
              label={'This option changes the service price'}
            />
            <ServicePrice servicePrice={servicePrice} />
          </Grid>
          <Grid item mt={2}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  checked={resourceReq}
                  onChange={() => setResourceReq(!resourceReq)}
                  name='This option adds a resource requirement'
                />
              }
              label={'This option adds a resource requirement'}
            />
            <ResourceRequirements resourceReq={resourceReq} />
          </Grid>
          <Grid item mt={2}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  checked={someEmployee}
                  onChange={() => setSomeEmployee(!someEmployee)}
                  name='Exclude some employees'
                />
              }
              label={'Exclude some employees'}
            />
            <EmployeeExclude someEmployee={someEmployee} />
          </Grid>
        </Grid>
      </Box>
      {!advanceOption && (
        <Body2
          sx={{
            color: (theme: any) => theme.palette.primary.main,
            fontWeight: 500,
            fontSize: '13px',
            cursor: 'pointer',
          }}
          mb={1}
          ml={4}
          onClick={() => setAdvanceOption(true)}
        >
          Advance Options
        </Body2>
      )}
      {advanceOption && (
        <Grid item ml={4}>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                checked={newOption?.options?.[0]?.enableCommissionDeduction}
                onChange={(e) =>
                  setNewOption({
                    ...newOption,
                    options: newOption.options.map((option, index) =>
                      index === 0
                        ? {
                            ...option,
                            enableCommissionDeduction:
                              !option.enableCommissionDeduction,
                          }
                        : option
                    ),
                  })
                }
                name='This option has a commission deduction'
              />
            }
            label={'This option has a commission deduction'}
          />
        </Grid>
      )}
    </Box>
  );

  return (
    <>
      <div>
        <form autoComplete='off' noValidate onSubmit={handleSubmit(onSubmit)}>
          <Drawer anchor='right' open={props.open} onClose={props.onClose}>
            {list()}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'end',
                gap: 2,
                py: 4,
                m: 1,
              }}
            >
              <Button variant='outlined' onClick={() => props.onClose()}>
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                type='submit'
              >
                Create
              </Button>
            </Box>
          </Drawer>
        </form>
      </div>
    </>
  );
};
