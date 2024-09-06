import RadioGroup from '@mui/material/RadioGroup';
import { useTheme } from '@mui/system';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';
import { useGetProducts } from 'apis/Product/ProductApi';
import { useGetBranches } from 'apis/settings/Business/branch';
import { useGetAllMemberships } from 'apis/settings/membershipApis';
import { FormikProps } from 'formik';
import { useAtom, useAtomValue } from 'jotai';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CampaignFormValues } from 'types/Campaign/Campaign';
import { IOption } from 'types/menuGroupTypes';
import { ProductMember } from 'types/PackageSetup/ProductMember';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
} from '@flyksoft/design/components/importer';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { AddSquare } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';
import { FilterItem } from '@flyksoft/modules/Components/FilterItem/FilterItem';
import { MenuGrouped } from '@flyksoft/modules/Components/MenuGrouped/MenuGrouped';
import { MenuMultipleChoice } from '@flyksoft/modules/Components/MenuMultipleChoice/MenuMultipleChoice';
import { MenuMultipleChoiceGrouped } from '@flyksoft/modules/Components/MenuMultipleChoiceGrouped/MenuMultipleChoiceGrouped';
import { MenuMultipleChoiceUnGrouped } from '@flyksoft/modules/Components/MenuMultipleChoiceUnGrouped/MenuMultipleChoiceUnGrouped';

import { campaignFilterAtom } from '../../EmailAndTextMarketing';

import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
import { useGetServicesQuery } from 'apis/Service/serviceApis';
import { CustomTimePeriodMenu } from './partials/CustomTimePeriod/CustomTimePeriod';
import { MoreThanXDayMenu } from './partials/MoreThanXDay/MoreThanXDay';
import { ReferedByMenu } from './partials/ReferedBy/ReferedBy';
import { SpentMoreThanMenu } from './partials/SpentMoreThan/SpentMoreThan';
import { TagMenu } from './partials/Tag/Tag';
import useGetFilterOnDate from './useGetFilterOnDate';
interface NewCampaignProps {
  formik: FormikProps<CampaignFormValues>;
}
export const SendCampaignTo: React.FC<NewCampaignProps> = ({ formik }) => {
  const filter = useAtomValue(customerQuerySearch);
  const { data: customers } = useGetFilteredCustomer(filter);
  const theme = useTheme();
  const [campaignFilter, setCampaignFilter] = useAtom(campaignFilterAtom);
  console.log('campaignFilter&&&&&: ', campaignFilter);
  const { data: employees, isLoading: employeeIsLoading } = useGetEmployees(
    '',
    false
  );
  const { data: Services, isLoading: getServicesLoading } = useGetServicesQuery("");
  const { memberships, isLoading: membershipIsLoading } =
    useGetAllMemberships();

  const { data: menueProducts, isLoading: loadingProduct } = useGetProducts(
    '',
    '',
    'category',
    '',
    1,
    100
  );
  const { branches, isLoading: branchesIsLoading } = useGetBranches();
  const [showFilter, setShowFilter] = useState(false);
  const [filterValue, setFilterValue] = useState('');
  const [withServiceProviderSelected, setWithServiceProviderSelected] =
    useState<{ name: string; id: string }[]>([]);
  const [withServiceSelected, setWithServiceSelected] = useState<IOption[]>([]);
  const [withServiceInCategorySelected, setWithServiceInCategorySelected] =
    useState<ProductMember[]>([]);
  const { t } = useTranslation();
  const [atLocationSelected, setAtLocationSelected] = useState<any[]>([]);
  const [onDate, setOnDate] = useState('');
  const [lastAppointment, setLastAppointment] = useState(0);
  const [profileCreatedOn, setProfileCreatedOn] = useState('');

  const [firstAppointment, setFirstAppointment] = useState('');

  const [spentOn, setSpentOn] = useState(0);

  const [hasMembershipSelected, setHasMembershipSelected] = useState<any[]>([]);
  const [birthdaySelected, setBirthdaySelected] = useState<string[]>([]);
  const [genderSelected, setGenderSelected] = useState<string[]>([]);
  const [referedTo, setReferedTo] = useState('');
  const [tag, setTag] = useState('');
  const [filterCampaignItems, setFilterCampaignItems] = useState([
    { value: 'Has or had appointment', disabled: true },
    { value: 'With service provider', disabled: false },
    { value: 'With service', disabled: false },
    { value: 'With service in category', disabled: false },
    { value: 'At location', disabled: false },
    { value: 'On date', disabled: false },
    { value: 'More than(x) days ago', disabled: false },
    { value: 'Customer', disabled: true },
    { value: 'Has future appointment', disabled: false },
    { value: 'Has no future appointment', disabled: false },
    { value: 'Profile created on', disabled: false },
    { value: 'Had first appointment on', disabled: false },
    { value: 'Spent more than', disabled: false },
    { value: 'Has membership', disabled: false },
    { value: 'Birthday', disabled: false },
    { value: 'Gender', disabled: false },
    { value: 'Referred by', disabled: false },
    { value: 'Tag', disabled: false },
  ]);
  const [filterOnDate, setFilterOnDate] = useGetFilterOnDate<[]>();

  const [birthdayOption, setBirthdayOption] = useState([
    { name: 'January', id: 0 },
    { name: 'February', id: 1 },
    { name: 'March', id: 2 },
    { name: 'April', id: 3 },
    { name: 'May', id: 4 },
    { name: 'June', id: 5 },
    { name: 'July', id: 6 },
    { name: 'August', id: 7 },
    { name: 'September', id: 8 },
    { name: 'October', id: 9 },
    { name: 'November', id: 10 },
    { name: 'December', id: 11 },
  ]);
  const [genderOption, setGenderOption] = useState([
    { name: 'Any Gender', id: 'any' },
    { name: 'Female', id: 'female' },
    { name: 'Male', id: 'male' },
    { name: 'Non-Binary', id: 'nonBinary' },
    { name: 'Not Specified', id: 'notSpecified' },
  ]);

  //code block to make all filters component work in edit mode
  useEffect(() => {
    console.log(
      'campaignFilter.filter.withServiceProvider: ',
      campaignFilter.filter.withServiceProvider
    );
    if (campaignFilter.edit) {
      setWithServiceProviderSelected(campaignFilter.filter.withServiceProvider);
      setWithServiceSelected(campaignFilter.filter.withService);
      setWithServiceInCategorySelected(
        campaignFilter.filter.withServiceInCategory
      );
      setGenderSelected(campaignFilter.filter.gender);
      setAtLocationSelected(campaignFilter.filter.atLocation);
      setCampaignFilter((prevState) => {
        return {
          ...prevState,
          filter: {
            ...prevState.filter,
            withServiceProvider: campaignFilter.filter.withServiceProvider.map(
              (itm) => itm.id
            ),
            withService: campaignFilter.filter.withService.map((itm) => itm.id),
            withServiceInCategory:
              campaignFilter.filter.withServiceInCategory.map((itm) => itm.id),
            gender: campaignFilter.filter.gender.map((itm) => itm.id),
            atLocation: campaignFilter.filter.atLocation.map((itm) => itm.id),
          },
        };
      });
    }
  }, [campaignFilter.edit]);
  const boxRef = useRef(null);

  useEffect(() => {
    if (
      filterValue === 'Has future appointment' ||
      filterValue === 'Has no future appointment'
    ) {
      setCampaignFilter((prevState) => {
        return {
          ...prevState,
          filter: {
            ...prevState.filter,
            hasFutureAppointment:
              filterValue === 'Has future appointment' ? true : false,
            hasNoFutureAppointment:
              filterValue === 'Has no future appointment' ? true : false,
          },
        };
      });
    }
  }, [filterValue]);
  const handleChange = (value: { name: string; id: string }) => {
    setWithServiceProviderSelected((prevState) => {
      if (prevState.some((withSrv) => withSrv.name === value.name)) {
        return prevState.filter((item) => item.name !== value.name);
      } else {
        return [...prevState, value];
      }
    });
    const foundRelatedEmployee = employees?.results.find(
      (srv) => srv.name === value.name
    );
    setCampaignFilter((prevState) => {
      const withServiceProvider = prevState.filter.withServiceProvider.some(
        (withSrv) => withSrv.id === foundRelatedEmployee?.id
      )
        ? prevState.filter.withServiceProvider.filter(
          (item) => item.id !== value.id
        )
        : [...prevState.filter.withServiceProvider, value.id];

      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          withServiceProvider,
        },
      };
    });
  };

  const handleServiceChange = (value: IOption) => {
    console.log('valuuuuuu: ', value);
    setWithServiceSelected((prevState) => {
      if (prevState.some((withSrv) => withSrv.name === value.name)) {
        return prevState.filter((item) => item.name !== value.name);
      } else {
        return [...prevState, value];
      }
    });

    setCampaignFilter((prevState) => {
      const withService = prevState.filter.withService.some(
        (withSrv) => withSrv?.id === value?.id
      )
        ? prevState.filter.withService.filter((item) => item?.id !== value?.id)
        : [...prevState.filter.withService, value.id];

      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          withService,
        },
      };
    });
  };

  const handleChangeInCategory = (value: ProductMember) => {
    setWithServiceInCategorySelected((prevState) => {
      if (prevState.some((withPrd) => withPrd.name === value.name)) {
        return prevState.filter((item) => item.name !== value.name);
      } else {
        return [...prevState, value];
      }
    });

    setCampaignFilter((prevState) => {
      const withServiceInCategory = prevState.filter.withServiceInCategory.some(
        (withSrv) => withSrv.id === value.id
      )
        ? prevState.filter.withServiceInCategory.filter(
          (item) => item.id !== value.id
        )
        : [...prevState.filter.withServiceInCategory, value.id];

      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          withServiceInCategory,
        },
      };
    });
  };

  const handleChangeAtLocation = (value: { name: string; id: string }) => {
    setAtLocationSelected((prevState) => {
      if (prevState.some((val) => val.name === value.name)) {
        return prevState.filter((item) => item.name !== value, name);
      } else {
        return [...prevState, value];
      }
    });

    setCampaignFilter((prevState) => {
      const atLocation = prevState.filter.atLocation.some(
        (withSrv) => withSrv.id === value.id
      )
        ? prevState.filter.atLocation.filter((item) => item.id !== value.id)
        : [...prevState.filter.atLocation, value.id];

      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          atLocation,
        },
      };
    });
  };

  const handleOnDate = (value: string) => {
    setOnDate(value);
    setFilterValue('');
    const foundedIsoValue = filterOnDate.find(
      (fltDate) => fltDate.value === value
    );
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          onDate: {
            startDate: foundedIsoValue.isoValue,
            endDate: '',
          },
        },
      };
    });
  };

  const handleOnDateCustomPeriodClicked = (
    startDate: string,
    endDate: string
  ) => {
    setFilterValue('');
    setOnDate('');
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          onDate: {
            startDate: startDate,
            endDate: endDate,
          },
        },
      };
    });
  };
  const handleProfileCreatedOn = (value: string) => {
    setProfileCreatedOn(value);
    setFilterValue('');
    const foundedIsoValue = filterOnDate.find(
      (fltDate) => fltDate.value === value
    );
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          profileCreatedOn: {
            startDate: foundedIsoValue.isoValue,
            endDate: '',
          },
        },
      };
    });
  };
  const handleProfileCreatedOnCustomPeriodClicked = (
    startDate: string,
    endDate: string
  ) => {
    setFilterValue('');
    setProfileCreatedOn('');
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          profileCreatedOn: {
            startDate: startDate,
            endDate: endDate,
          },
        },
      };
    });
  };

  const handleHadFirstAppointmentOn = (value: string) => {
    setFilterValue('');
    setFirstAppointment(value);
    const foundedIsoValue = filterOnDate.find(
      (fltDate) => fltDate.value === value
    );
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          hadFirstAppointmentOn: {
            startDate: foundedIsoValue.isoValue,
            endDate: '',
          },
        },
      };
    });
  };
  const handleFirstAppointmentOnCustomPeriodClicked = (
    startDate: string,
    endDate: string
  ) => {
    setFilterValue('');
    setFirstAppointment('');
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          hadFirstAppointmentOn: {
            startDate: startDate,
            endDate: endDate,
          },
        },
      };
    });
  };

  console.log('filterValue: ', filterValue);

  const handleLastAppointment = (day: number, enable: boolean) => {
    setFilterValue('');
  };
  const handleSpentOnChange = (value: number) => {
    setSpentOn(value);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          spentMoreThan: parseInt(value),
        },
      };
    });
  };
  const handleRefereChange = (refered: string) => {
    setReferedTo(refered);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          referredBy: refered,
        },
      };
    });
  };

  const handleTagChange = (tag: string) => {
    setTag(tag);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          tag: tag,
        },
      };
    });
  };
  const handleChangeHasMembership = (value: { name: string; id: string }) => {
    setHasMembershipSelected((prevState) => {
      if (prevState.some((val) => val.name === value.name)) {
        return prevState.filter((item) => item.name !== value.name);
      } else {
        return [...prevState, value];
      }
    });

    setCampaignFilter((prevState) => {
      const hasMembership = prevState.filter.hasMembership.some(
        (withSrv) => withSrv.name === value.name
      )
        ? prevState.filter.hasMembership.filter(
          (item) => item.name !== value.name
        )
        : [...prevState.filter.hasMembership, value];

      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          hasMembership,
        },
      };
    });
  };

  const handleChangeBirthday = (value: string) => {
    setBirthdaySelected((prevState) => {
      if (prevState.indexOf(value) > -1) {
        return prevState.filter((item) => item !== value);
      } else {
        return [...prevState, value];
      }
    });

    setCampaignFilter((prevState) => {
      const birthday = prevState.filter.birthday.some(
        (withSrv) => withSrv.name === value.name
      )
        ? prevState.filter.birthday.filter((item) => item.name !== value.name)
        : [...prevState.filter.birthday, value.id];

      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          birthday,
        },
      };
    });
  };

  const handleChangeGender = (value: string) => {
    setGenderSelected((prevState) => {
      if (prevState.indexOf(value) > -1) {
        return prevState.filter((item) => item !== value);
      } else {
        return [...prevState, value];
      }
    });

    setCampaignFilter((prevState) => {
      const gender = prevState.filter.gender.some(
        (withSrv) => withSrv.name === value.name
      )
        ? prevState.filter.gender.filter((item) => item.name !== value.name)
        : [...prevState.filter.gender, value.id];

      return {
        ...prevState,

        filter: {
          ...prevState.filter,
          gender,
        },
      };
    });
  };

  function handleIncDecRadioChange(event: React.ChangeEvent<HTMLInputElement>) {
    formik.setFieldValue('customerType', event.target.value);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        customerType: event.target.value,
      };
    });
  }

  const handleDeleteWithServiceProviderFilter = () => {
    setWithServiceProviderSelected([]);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          withServiceProvider: [],
        },
      };
    });
  };
  const handleDeleteWithServiceFilter = () => {
    setWithServiceSelected([]);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          withService: [],
        },
      };
    });
  };
  const handleDeleteWithServiceInCategory = () => {
    setWithServiceInCategorySelected([]);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          withServiceInCategory: [],
        },
      };
    });
  };
  const handleDeleteAtLocationFilter = () => {
    setAtLocationSelected([]);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          atLocation: [],
        },
      };
    });
  };
  const handleDeleteOnDateFilter = () => {
    setOnDate('');
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          onDate: {
            startDate: '',
            endDate: '',
          },
        },
      };
    });
  };
  const handleDeleteProfileCreatedOn = () => {
    setProfileCreatedOn('');
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          profileCreatedOn: {
            startDate: '',
            endDate: '',
          },
        },
      };
    });
  };

  const handleDeleteFirstAppointment = () => {
    setFirstAppointment('');
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          hadFirstAppointmentOn: {
            startDate: '',
            endDate: '',
          },
        },
      };
    });
  };

  const handleDeleteSpentOn = () => {
    setSpentOn(0);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          spentMoreThan: 0,
        },
      };
    });
  };

  const handleDeleteMoreThanDaysAgo = () => {
    setLastAppointment(0);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          moreThanDaysAgo: {
            daysAgo: 0,
            enableClientsWithNoAppointments: false,
          },
        },
      };
    });
  };

  const handleDeleteMembershipFilter = () => {
    setHasMembershipSelected([]);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          hasMembership: [],
        },
      };
    });
  };

  const handleDeleteBirthdayFilter = () => {
    setBirthdaySelected([]);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          birthday: [],
        },
      };
    });
  };

  const handleDeleteGenderFilter = () => {
    setGenderSelected([]);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          gender: [],
        },
      };
    });
  };

  const handleDeleteReferFilter = () => {
    setReferedTo('');
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          referredBy: '',
        },
      };
    });
  };

  const handleDeleteTagFilter = () => {
    setTag('');
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          tag: '',
        },
      };
    });
  };

  const handleDeleteHasFutureAppointmentFilter = () => {
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        filter: {
          ...prevState.filter,
          hasFutureAppointment: false,
          hasNoFutureAppointment: false,
        },
      };
    });
  };

  return (
    <>
      <Grid
        item
        p={2}
        mb={2}
        lg={11}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: '550px',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={500} fontSize={14}>
            {t('Send campaign to')}
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <RadioGroup
            aria-labelledby='demo-controlled-radio-buttons-group'
            name='controlled-radio-buttons-group'
            value={campaignFilter.customerType}
            onChange={handleIncDecRadioChange}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              '.MuiFormControlLabel-root': {
                marginRight: 0,
                marginLeft: 0,
              },
            }}
          >
            <FormControlLabel
              value={'all'}
              control={<Radio />}
              label={t('All customers')}
            />
            <Body2
              ml={4.5}
              mb={4}
              fontWeight={500}
              fontSize={13}
              sx={{
                color: '#808080',
              }}
            >
              {t(
                'Send campaign to all customers subscribed to your mailing list'
              )}
              <div className=''>
                {t(
                  'count of costumers : '
                )}
                {customers?.maxItemsCount}
              </div>
            </Body2>
            <FormControlLabel
              control={<Radio />}
              value={'filter'}
              sx={{
                '&.MuiTypography-root': {
                  fontWeight: 500,
                },
              }}
              label={t('only certain customer based on filters')}
            />
            <Body2
              ml={4.5}
              mb={4}
              fontWeight={500}
              fontSize={13}
              sx={{
                color: '#808080',
              }}
            >
              {t(
                'Send campaign to customers that match specific filter criteria'
              )}
            </Body2>
          </RadioGroup>
        </Grid>
        {campaignFilter.customerType === 'filter' ? (
          <Grid ml={2} item mt={2}>
            <Body2 mb={2}>{t('Filters')}:</Body2>
            {withServiceProviderSelected.length ? (
              <FilterItem
                property='With service provider'
                value={withServiceProviderSelected.map(
                  (withSrv) => `${withSrv.name} ,`
                )}
                onDelete={() => handleDeleteWithServiceProviderFilter()}
              />
            ) : null}
            {withServiceSelected.length ? (
              <FilterItem
                property='With service'
                value={withServiceSelected.map(
                  (withSrv) => `${withSrv.name} ,`
                )}
                onDelete={() => handleDeleteWithServiceFilter()}
              />
            ) : null}
            {withServiceInCategorySelected.length ? (
              <FilterItem
                property='With service in category'
                value={withServiceInCategorySelected.map(
                  (withSrv) => `${withSrv.name} ,`
                )}
                onDelete={() => handleDeleteWithServiceInCategory()}
              />
            ) : null}
            {atLocationSelected.length ? (
              <FilterItem
                property='at location'
                value={atLocationSelected.map((withSrv) => `${withSrv.name} ,`)}
                onDelete={() => handleDeleteAtLocationFilter()}
              />
            ) : null}
            {onDate !== '' ? (
              <FilterItem
                property='on date'
                value={onDate}
                onDelete={() => handleDeleteOnDateFilter()}
              />
            ) : null}
            {campaignFilter.filter?.onDate?.endDate !== '' &&
              campaignFilter.filter?.onDate ? (
              <FilterItem
                property='on date'
                value={`${campaignFilter.filter.onDate?.startDate} - ${campaignFilter.filter.onDate.endDate}`}
                onDelete={() => handleDeleteOnDateFilter()}
              />
            ) : null}
            {profileCreatedOn !== '' ? (
              <FilterItem
                property='profile crreated on'
                value={profileCreatedOn}
                onDelete={() => handleDeleteProfileCreatedOn()}
              />
            ) : null}
            {campaignFilter.filter.profileCreatedOn?.endDate !== '' &&
              campaignFilter.filter.profileCreatedOn ? (
              <FilterItem
                property='profile created on'
                value={`${campaignFilter.filter.profileCreatedOn?.startDate} - ${campaignFilter.filter.profileCreatedOn.endDate}`}
                onDelete={() => handleDeleteProfileCreatedOn()}
              />
            ) : null}
            {firstAppointment !== '' ? (
              <FilterItem
                property='Had first appointment on'
                value={firstAppointment}
                onDelete={() => handleDeleteFirstAppointment()}
              />
            ) : null}
            {campaignFilter.filter.hadFirstAppointmentOn?.endDate !== '' &&
              campaignFilter.filter.hadFirstAppointmentOn ? (
              <FilterItem
                property='had first appointment on'
                value={`${campaignFilter.filter.hadFirstAppointmentOn?.startDate} - ${campaignFilter.filter.hadFirstAppointmentOn.endDate}`}
                onDelete={() => handleDeleteFirstAppointment()}
              />
            ) : null}
            {spentOn !== 0 ? (
              <FilterItem
                property='Spent more than'
                value={spentOn}
                onDelete={() => handleDeleteSpentOn()}
              />
            ) : null}

            {lastAppointment !== 0 ? (
              <FilterItem
                property='more than x days'
                value={lastAppointment}
                onDelete={() => handleDeleteMoreThanDaysAgo()}
              />
            ) : null}
            {hasMembershipSelected.length ? (
              <FilterItem
                property='Has membership'
                value={hasMembershipSelected.map(
                  (mmberShip) => `${mmberShip.name} ,`
                )}
                onDelete={() => handleDeleteMembershipFilter()}
              />
            ) : null}
            {birthdaySelected.length ? (
              <FilterItem
                property='Birthday'
                value={birthdaySelected.map((brthDay) => `${brthDay.name} ,`)}
                onDelete={() => handleDeleteBirthdayFilter()}
              />
            ) : null}
            {genderSelected.length ? (
              <FilterItem
                property='Gender'
                value={genderSelected.map((gnder) => `${gnder.name} ,`)}
                onDelete={() => handleDeleteGenderFilter()}
              />
            ) : null}
            {referedTo !== '' ? (
              <FilterItem
                property='Reffered by'
                value={referedTo}
                onDelete={() => handleDeleteReferFilter()}
              />
            ) : null}

            {tag !== '' ? (
              <FilterItem
                property='Tag'
                value={tag}
                onDelete={() => handleDeleteTagFilter()}
              />
            ) : null}
            {campaignFilter.filter.hasFutureAppointment ||
              campaignFilter.filter.hasNoFutureAppointment ? (
              <FilterItem
                property='Has future appointment'
                value={
                  campaignFilter.filter.hasFutureAppointment ? 'yes' : 'no'
                }
                onDelete={() => handleDeleteHasFutureAppointmentFilter()}
              />
            ) : null}
            <ClickText
              onClick={() => setShowFilter(!showFilter)}
              ClickIcon={<AddSquare />}
              text={t('Add filter')}
            />
            <Box ref={boxRef} sx={{ width: '500px' }} mt={3}>
              {showFilter && (
                <MenuGrouped
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => setFilterValue(value)}
                  items={filterCampaignItems}
                />
              )}
              {filterValue === 'With service provider' && (
                <MenuMultipleChoice
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={handleChange}
                  selected={withServiceProviderSelected}
                  options={employees?.results}
                />
              )}

              {!getServicesLoading && filterValue === 'With service' && (
                <MenuMultipleChoiceGrouped
                  id='menu multipel addpackage section'
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={(val: IOption) => handleServiceChange(val)}
                  selected={withServiceSelected}
                  options={Services?.results}
                />
              )}

              {filterValue === 'With service in category' && (
                <MenuMultipleChoiceUnGrouped
                  id='menu multiple ungrouped add package section'
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={(val: ProductMember) =>
                    handleChangeInCategory(val)
                  }
                  selected={withServiceInCategorySelected}
                  options={menueProducts?.results}
                />
              )}

              {filterValue === 'At location' && (
                <MenuMultipleChoice
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={(value: any) => handleChangeAtLocation(value)}
                  selected={atLocationSelected}
                  options={branches}
                />
              )}

              {filterValue === 'On date' && (
                <MenuGrouped
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => handleOnDate(value)}
                  items={filterOnDate}
                />
              )}

              {onDate === 'Custom Time Period' && (
                <CustomTimePeriodMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(startDate: string, endDate: string) => {
                    handleOnDateCustomPeriodClicked(startDate, endDate);
                  }}
                />
              )}

              {profileCreatedOn === 'Custom Time Period' && (
                <CustomTimePeriodMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(startDate: string, endDate: string) => {
                    handleProfileCreatedOnCustomPeriodClicked(
                      startDate,
                      endDate
                    );
                  }}
                />
              )}

              {firstAppointment === 'Custom Time Period' && (
                <CustomTimePeriodMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(startDate: string, endDate: string) => {
                    handleFirstAppointmentOnCustomPeriodClicked(
                      startDate,
                      endDate
                    );
                  }}
                />
              )}

              {filterValue === 'More than(x) days ago' && (
                <MoreThanXDayMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(day: number, enable: boolean) =>
                    handleLastAppointment(day, enable)
                  }
                  onChangeDay={(day: number) => {
                    setLastAppointment(day);
                    setCampaignFilter((prevState) => {
                      return {
                        ...prevState,
                        moreThanDaysAgo: {
                          daysAgo: day,
                          enableClientsWithNoAppointments:
                            prevState.moreThanDaysAgo
                              .enableClientsWithNoAppointments,
                        },
                      };
                    });
                  }}
                  dayValue={lastAppointment}
                  enabledValue={
                    campaignFilter.filter.moreThanDaysAgo
                      .enableClientsWithNoAppointments
                  }
                  onChangeEnable={() =>
                    setCampaignFilter((prevState) => {
                      return {
                        ...prevState,
                        moreThanDaysAgo: {
                          daysAgo: prevState.moreThanDaysAgo.daysAgo,
                          enableClientsWithNoAppointments:
                            !prevState.moreThanDaysAgo
                              .enableClientsWithNoAppointments,
                        },
                      };
                    })
                  }
                />
              )}

              {filterValue === 'Profile created on' && (
                <MenuGrouped
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => handleProfileCreatedOn(value)}
                  items={filterOnDate}
                />
              )}

              {filterValue === 'Had first appointment on' && (
                <MenuGrouped
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => handleHadFirstAppointmentOn(value)}
                  items={filterOnDate}
                />
              )}

              {filterValue === 'Spent more than' && (
                <SpentMoreThanMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => setFilterValue('')}
                  onSpentChange={(value: number) => handleSpentOnChange(value)}
                  spentValue={spentOn}
                />
              )}
              {filterValue === 'Has membership' && (
                <MenuMultipleChoice
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={handleChangeHasMembership}
                  selected={hasMembershipSelected}
                  options={memberships?.results}
                />
              )}
              {filterValue === 'Birthday' && (
                <MenuMultipleChoice
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={handleChangeBirthday}
                  selected={birthdaySelected}
                  options={birthdayOption}
                  ItemHeight={900}
                />
              )}
              {filterValue === 'Gender' && (
                <MenuMultipleChoice
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={handleChangeGender}
                  selected={genderSelected}
                  options={genderOption}
                  ItemHeight={450}
                  footerOpt={true}
                />
              )}
              {filterValue === 'Referred by' && (
                <ReferedByMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => setFilterValue('')}
                  onRefereChange={handleRefereChange}
                  reffered={referedTo}
                />
              )}
              {filterValue === 'Tag' && (
                <TagMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => setFilterValue('')}
                  onTagChange={handleTagChange}
                  tagValue={tag}
                />
              )}
            </Box>
          </Grid>
        ) : null}
        {formik.errors.customerType && formik.touched.customerType && (
          <ErrorTitle>{formik.errors.customerType}</ErrorTitle>
        )}
      </Grid>
    </>
  );
};
