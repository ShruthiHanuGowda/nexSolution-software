import { yupResolver } from '@hookform/resolvers/yup';
import RadioGroup from '@mui/material/RadioGroup';
import { useTheme } from '@mui/system';
import {
  useGetServicesCustomization,
  useUpdateCustomizationOption,
} from 'apis/Service/serviceApis';
import { atom, useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import * as yup from 'yup';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';

import { NewOptionDrawer } from './partials/NewOptionDrawer/NewOptionDrawer';

interface OptionDuration {
  isActive: boolean;
  type: string;
}
interface OptionPrice {
  isActive: boolean;
  type: string;
  amount: 0;
  currencyType: string;
}
interface ResourceGroup {
  id: string;
  name: string;
}
interface OptionResource {
  isActive: boolean;
  resourceGroup: ResourceGroup[];
}
interface Employee {
  id: string;
  name: string;
  image: string;
}
interface OptionExcludeEmployees {
  isActive: boolean;
  employees: Employee[];
}

interface Option {
  name: string;
  description: string;
  changeDuration: OptionDuration;
  changePrice: OptionPrice;
  addAResource: OptionResource;
  excludeEmployees: OptionExcludeEmployees;
  enableCommissionDeduction: boolean;
}
interface Optional {
  isActive: boolean;
  selectAtMost: number;
}
interface Required {
  isActive: boolean;
  selectAtMost: number;
  selectAtLeast: number;
}
interface OptionService {
  name: string;
  customerPrompt: string;
  optional: Optional;
  required: Required;
  showOptionPrice: boolean;
  showOptionAsBasePrice: boolean;
  showDurationChanges: boolean;
  internalOnly: boolean;
  showIconOnCalendar: boolean;
  options: Option[];
}
export const defaultOptionService: OptionService = {
  name: '',
  customerPrompt: '',
  optional: {
    isActive: true,
    selectAtMost: 10,
  },
  required: {
    isActive: false,
    selectAtMost: 10,
    selectAtLeast: 10,
  },
  showOptionPrice: false,
  showOptionAsBasePrice: false,
  showDurationChanges: false,
  internalOnly: false,
  showIconOnCalendar: false,
  options: [
    {
      name: '',
      description: '',
      changeDuration: {
        isActive: true,
        type: 'increase',
      },
      changePrice: {
        isActive: true,
        type: 'increase',
        amount: 0,
        currencyType: 'AED',
      },
      addAResource: {
        isActive: true,
        resourceGroup: [
          {
            id: '',
            name: '',
          },
        ],
      },
      excludeEmployees: {
        isActive: true,
        employees: [
          {
            id: '',
            name: '',
            image: '',
          },
        ],
      },
      enableCommissionDeduction: true,
    },
  ],
};
export const optionServiceAtom = atom<OptionService>(defaultOptionService);
const AddOptionGroup = () => {
  const theme = useTheme();
  const { id } = useParams();
  const { data: serviceCustomization } = useGetServicesCustomization(id!);
  const updateCustomizationMutation = useUpdateCustomizationOption();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [newOption, setNewOption] = useAtom(optionServiceAtom);
  const [radioValue, setRadioValue] = useState(
    newOption?.optional?.isActive ? 'optional' : 'required'
  );

  const [optionDrawer, setOptionDrawer] = useState(false);
  const [advanceShow, setAdvanceShow] = useState(false);
  const schema = yup
    .object({
      name: yup.string().required('required'),
      customerPrompt: yup.string().required('required'),
      optionName: yup.string().required('required'),
      optionDesc: yup.string().required('required'),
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
  useEffect(() => {
    if (serviceCustomization) {
      if (
        serviceCustomization.options &&
        serviceCustomization.options.length === 0
      ) {
        // If options array is empty, replace options in newOption with options from defaultOptionService
        setNewOption((prevState) => ({
          ...prevState,
          options: defaultOptionService.options,
        }));
      } else {
        // If options array is not empty, set newOption with serviceCustomization
        const updatedServiceCustomization = {
          ...serviceCustomization,
          options: serviceCustomization.options.map((option) => ({
            ...option,
            excludeEmployees: {
              ...option.excludeEmployees,
              employees: option.excludeEmployees.employees.map(
                (employee) => employee.id
              ),
            },
          })),
        };
        setNewOption(updatedServiceCustomization);
        // setNewOption(serviceCustomization);
        reset(serviceCustomization);
        clearErrors();
      }
    }
  }, [serviceCustomization]);

  const onSubmit = () => {
    updateCustomizationMutation({ serviceId: id, updatedOption: newOption });
  };

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = (event.target as HTMLInputElement).value;
    setRadioValue(value);
    setNewOption((prevOption) => ({
      ...prevOption,
      required: {
        ...prevOption.required,
        isActive: value === 'required',
      },
      optional: {
        ...prevOption.optional,
        isActive: value !== 'required',
      },
    }));
  };

  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
        height: 'fit-content',
      }}
      direction='column'
    >
      <form autoComplete='off' noValidate onSubmit={handleSubmit(onSubmit)}>
        <Grid item>
          <Body2 fontSize={20} fontWeight={600} mt={3}>
            {t('New Option Group')}
          </Body2>
        </Grid>
        <Grid item mt={4}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Prompt for customers')}
          </Body2>
          <Controller
            name='customerPrompt'
            control={control}
            render={({ field }) => (
              <InputText
                {...field}
                size='small'
                placeholder={t('e.g. Choose your add-ons')}
                value={newOption?.customerPrompt}
                onChange={(e) => {
                  setNewOption({
                    ...newOption,
                    customerPrompt: e.target.value,
                  });
                  field.onChange(e);
                }}
                helperText={errors?.customerPrompt?.message}
                error={!!errors?.customerPrompt}
              />
            )}
          />
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 500,
            }}
            mb={1}
            mt={1}
          >
            {t('This prompt will be visible to customers in online booking')}
          </Body2>
        </Grid>
        <Grid item mt={4}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Group Name')}
          </Body2>
          <Controller
            name='name'
            control={control}
            render={({ field }) => (
              <InputText
                {...field}
                size='small'
                placeholder={t('e.g. Add-ons')}
                value={newOption?.name}
                onChange={(e) => {
                  setNewOption({ ...newOption, name: e.target.value });
                  field.onChange(e);
                }}
                helperText={errors?.name?.message}
                error={!!errors?.name}
              />
            )}
          />
        </Grid>
        <Grid item mt={4}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Available options')}
          </Body2>
          <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
            <AddSquare
              style={{ cursor: 'pointer' }}
              onClick={() => { }}
            />{' '}
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              fontSize={15}
              fontWeight={500}
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
              onClick={() => setOptionDrawer(true)}
            >
              {t('Add Option')}
            </Body2>
          </Box>
        </Grid>
        <Grid item>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 500,
            }}
            mb={1}
            mt={3}
            fontSize={14}
          >
            {t('Is this option group required or optional?')}
          </Body2>
        </Grid>
        <Grid item sx={{ ml: '10px' }}>
          <RadioGroup
            aria-labelledby='demo-controlled-radio-buttons-group'
            name='controlled-radio-buttons-group'
            value={radioValue}
            onChange={handleRadioChange}
          >
            <FormControlLabel
              value={'required'}
              control={<Radio />}
              label={t('Required')}
            // onChange={handleRadioChange}
            />
            <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
              {t(
                'Choosing an option for this group will be required in online booking and when booking an appointment through the calendar.'
              )}
            </Body2>
            {newOption?.required?.isActive ? (
              <Grid container mt={2} justifyContent={'space-between'}>
                <Grid item lg={5}>
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 600,
                    }}
                    mb={1}
                  >
                    {t('Select at least')}
                  </Body2>
                  <InputText
                    size='small'
                    placeholder='1'
                    value={newOption?.required?.selectAtLeast}
                    onChange={(e) =>
                      setNewOption({
                        ...newOption,
                        required: {
                          ...newOption.required,
                          selectAtLeast: Number(e.target.value),
                        },
                      })
                    }
                  />
                </Grid>
                <Grid item lg={5}>
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 600,
                    }}
                    mb={1}
                  >
                    {t('Select at most')}
                  </Body2>
                  <InputText
                    size='small'
                    placeholder='1'
                    value={newOption?.required?.selectAtMost}
                    onChange={(e) =>
                      setNewOption({
                        ...newOption,
                        required: {
                          ...newOption.required,
                          selectAtMost: Number(e.target.value),
                        },
                      })
                    }
                  />
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 600,
                    }}
                    mb={1}
                    mt={1}
                  >
                    {t('Leave blank fo no limit')}
                  </Body2>
                </Grid>
              </Grid>
            ) : null}
            <FormControlLabel
              value={'optional'}
              control={<Radio />}
              label={t('Optional')}
            // onChange={handleRadioChange}
            />
            <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
              {t(
                'An appointment can be booked without making a selection for this group.'
              )}
            </Body2>
            {newOption?.optional?.isActive ? (
              <Grid container mt={2} justifyContent={'space-between'}>
                <Grid item lg={5}>
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 600,
                    }}
                    mb={1}
                  >
                    {t('Select at most')}
                  </Body2>
                  <InputText
                    size='small'
                    placeholder='e.g. 3'
                    value={newOption?.optional?.selectAtMost}
                    onChange={(e) =>
                      setNewOption({
                        ...newOption,
                        optional: {
                          ...newOption.optional,
                          selectAtMost: Number(e.target.value),
                        },
                      })
                    }
                  />
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 600,
                    }}
                    mb={1}
                    mt={1}
                  >
                    {t('Leave blank fo no limit')}
                  </Body2>
                </Grid>
              </Grid>
            ) : null}
          </RadioGroup>
        </Grid>
        {!advanceShow ? (
          <Grid item mt={4}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.primary.main,
                fontWeight: 600,
                fontSize: '13px',
                cursor: 'pointer',
              }}
              mb={1}
              onClick={() => setAdvanceShow(!advanceShow)}
            >
              {t('Advance Options')}
            </Body2>
          </Grid>
        ) : null}
        {advanceShow ? (
          <Grid container mt={4}>
            <Grid item lg={12} mb={4}>
              <FormControlLabel
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                }}
                control={
                  <Switch
                    checked={newOption?.showOptionPrice}
                    onChange={() =>
                      setNewOption({
                        ...newOption,
                        showOptionPrice: !newOption.showOptionPrice,
                      })
                    }
                    name='Show option prices in online booking'
                  />
                }
                label={t('Show option prices in online booking')}
              />
              <Body2
                ml={6}
                fontSize={13}
                fontWeight={500}
                sx={{ color: '#808080' }}
              >
                {t(
                  'Option price changes (e.g. AED 20.00) will be shown next to the option names.'
                )}
              </Body2>
            </Grid>
            <Grid item lg={12} mb={4}>
              <FormControlLabel
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                }}
                control={
                  <Switch
                    checked={newOption?.showOptionAsBasePrice}
                    onChange={() =>
                      setNewOption({
                        ...newOption,
                        showOptionAsBasePrice: !newOption.showOptionAsBasePrice,
                      })
                    }
                    name='Show as base prices in online booking'
                  />
                }
                label={t('Show option prices in online booking')}
              />
              <Body2
                ml={6}
                fontSize={13}
                fontWeight={500}
                sx={{ color: '#808080' }}
              >
                {t(
                  'The combined price for the service + option will be displayed (e.g. AED 80.00). only applies when this is the first option group for a service.'
                )}
              </Body2>
            </Grid>
            <Grid item lg={12} mb={4}>
              <FormControlLabel
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                }}
                control={
                  <Switch
                    checked={newOption?.showDurationChanges}
                    onChange={() =>
                      setNewOption({
                        ...newOption,
                        showDurationChanges: !newOption.showDurationChanges,
                      })
                    }
                    name='Show duration changes in online booking'
                  />
                }
                label={t('Show duration changes in online booking')}
              />
              <Body2
                ml={6}
                fontSize={13}
                fontWeight={500}
                sx={{ color: '#808080' }}
              >
                {t(
                  'Duration changes (e.g. 10 min) will be shown next to the option names.'
                )}
              </Body2>
            </Grid>
            <Grid item lg={12} mb={4}>
              <FormControlLabel
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                }}
                control={
                  <Switch
                    checked={newOption?.internalOnly}
                    onChange={() =>
                      setNewOption({
                        ...newOption,
                        internalOnly: !newOption.internalOnly,
                      })
                    }
                    name='Internal only'
                  />
                }
                label={t('Internal only')}
              />
              <Body2
                ml={6}
                fontSize={13}
                fontWeight={500}
                sx={{ color: '#808080' }}
              >
                {t(
                  'when enabled, this group will not be visible to customers in online booking and other places. It will only be visible to employees.'
                )}
              </Body2>
            </Grid>
            <Grid item lg={12} mb={4}>
              <FormControlLabel
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                }}
                control={
                  <Switch
                    checked={newOption?.showIconOnCalendar}
                    onChange={() =>
                      setNewOption({
                        ...newOption,
                        showIconOnCalendar: !newOption.showIconOnCalendar,
                      })
                    }
                    name='show icon on calendar when selected'
                  />
                }
                label={t('show icon on calendar when selected')}
              />
              <Body2
                ml={6}
                fontSize={13}
                fontWeight={500}
                sx={{ color: '#808080' }}
              >
                {t(
                  'when enable, a icon will be shown on the calendar if an option from this group has been selected.'
                )}
              </Body2>
            </Grid>
          </Grid>
        ) : null}
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
          <Button variant='outlined' onClick={() => navigate(-1)}>
            {t('Cancel')}
          </Button>
          <Button
            sx={{ px: 4 }}
            variant='contained'
            type='submit'
          // onClick={handleSubmit}
          >
            {t('Create')}
          </Button>
        </Box>
        <NewOptionDrawer
          open={optionDrawer}
          onClose={() => setOptionDrawer(false)}
          control={control}
          errors={errors}
          clearErrors={clearErrors}
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          reset={reset}
        />
      </form>
    </Grid>
  );
};

export default AddOptionGroup;