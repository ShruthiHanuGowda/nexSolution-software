import React, { useRef, useState } from 'react';
import RadioGroup from '@mui/material/RadioGroup';
import { useTheme } from '@mui/system';
import { FormikProps } from 'formik';
import { CampaignFormValues } from 'types/Campaign/Campaign';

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

import { CustomTimePeriodMenu } from './partials/CustomTimePeriod/CustomTimePeriod';
import { MoreThanXDayMenu } from './partials/MoreThanXDay/MoreThanXDay';
import { ReferedByMenu } from './partials/ReferedBy/ReferedBy';
import { SpentMoreThanMenu } from './partials/SpentMoreThan/SpentMoreThan';
import { TagMenu } from './partials/Tag/Tag';
interface NewCampaignProps {
  formik: FormikProps<CampaignFormValues>;
}
export const SendCampaignTo: React.FC<NewCampaignProps> = ({ formik }) => {
  const theme = useTheme();
  const [sendTo, setSendTo] = useState('allcustomer');
  const [showFilter, setShowFilter] = useState(false);
  const [filterValue, setFilterValue] = useState('');
  const [withServiceProviderSelected, setWithServiceProviderSelected] =
    useState<string[]>([]);
  const [withServiceSelected, setWithServiceSelected] = useState<string[]>([]);
  const [withServiceInCategorySelected, setWithServiceInCategorySelected] =
    useState<string[]>([]);
  const [atLocationSelected, setAtLocationSelected] = useState<string[]>([]);
  const [hasMembershipSelected, setHasMembershipSelected] = useState<string[]>(
    []
  );
  const [birthdaySelected, setBirthdaySelected] = useState<string[]>([]);
  const [genderSelected, setGenderSelected] = useState<string[]>([]);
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
  const [withServiceProviderOptions, setWithServiceProviderOptions] = useState([
    'None',
    'Atria',
    'Callisto',
    'Dione',
    'Ganymede',
    'Hangouts Call',
    'Luna',
    'Oberon',
    'Phobos',
    'Pyxis',
    'Sedna',
    'Titania',
    'Triton',
    'Umbriel',
  ]);
  const [withServiceOptions, setWithServiceOptions] = useState([
    { value: 'Nails', disabled: true },
    { value: 'Manicure', disabled: false },
    { value: 'Pedicure', disabled: false },
    { value: 'Skin Care', disabled: true },
    { value: 'Facial treatment', disabled: false },
    { value: 'Hair Treatment', disabled: true },
    { value: 'Hair deep conditioning', disabled: false },
    { value: 'Body Massage', disabled: true },
    { value: 'Full Massage', disabled: false },
  ]);
  const [withServiceInCategoryOptions, setWithServiceInCategoryOptions] =
    useState([
      'Nails',
      'Skin Care',
      'Hair Treatment',
      'Body Massage',
      'Haircut',
    ]);
  const [atLocationOptions, setAtLocationOptions] = useState([
    'Beautiful Minds salon',
    'Beautiful Minds salon Business Bay',
  ]);
  const [filterOnDate, setFilterOnDate] = useState([
    { value: 'Today(Mar 28)', disabled: false },
    { value: 'Yesterday(Mar 27)', disabled: false },
    { value: 'This Week(Mar 25- Mar 31)', disabled: false },
    { value: 'Last Week(Mar 18- Mar 24)', disabled: false },
    { value: 'Last two Weeks(Mar 11- Mar 23)', disabled: false },
    { value: 'Custom Time Period', disabled: false },
    { value: 'March 2024', disabled: false },
    { value: 'February 2024', disabled: false },
  ]);

  const [hasMembershipOption, setHasMembershipOption] = useState([
    'Monthly Nails',
    'Lip Flipper',
    'Massage Membership',
    'Signature Facial Monthly',
    'Forever Lip Blush',
  ]);

  const [birthdayOption, setBirthdayOption] = useState([
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]);
  const [genderOption, setGenderOption] = useState([
    'Any Gender',
    'Female',
    'Male',
    'Non-Binary',
    'Not Specified',
  ]);

  const boxRef = useRef(null);
  const handleChange = (value: string) => {
    setWithServiceProviderSelected((prevState) => {
      if (prevState.indexOf(value) > -1) {
        return prevState.filter((item) => item !== value);
      } else {
        return [...prevState, value];
      }
    });
  };

  const handleServiceChange = (value: string) => {
    setWithServiceSelected((prevState) => {
      if (prevState.indexOf(value) > -1) {
        return prevState.filter((item) => item !== value);
      } else {
        return [...prevState, value];
      }
    });
  };

  const handleChangeInCategory = (value: string) => {
    setWithServiceInCategorySelected((prevState) => {
      if (prevState.indexOf(value) > -1) {
        return prevState.filter((item) => item !== value);
      } else {
        return [...prevState, value];
      }
    });
  };

  const handleChangeAtLocation = (value: string) => {
    setAtLocationSelected((prevState) => {
      if (prevState.indexOf(value) > -1) {
        return prevState.filter((item) => item !== value);
      } else {
        return [...prevState, value];
      }
    });
  };

  const handleChangeHasMembership = (value: string) => {
    setHasMembershipSelected((prevState) => {
      if (prevState.indexOf(value) > -1) {
        return prevState.filter((item) => item !== value);
      } else {
        return [...prevState, value];
      }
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
  };

  const handleChangeGender = (value: string) => {
    setGenderSelected((prevState) => {
      if (prevState.indexOf(value) > -1) {
        return prevState.filter((item) => item !== value);
      } else {
        return [...prevState, value];
      }
    });
  };

  function handleIncDecRadioChange(event: React.ChangeEvent<HTMLInputElement>) {
    setSendTo((event.target as HTMLInputElement).value);
    formik.setFieldValue('customerType', event.target.value);
  }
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
            Send campaign to
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <RadioGroup
            aria-labelledby='demo-controlled-radio-buttons-group'
            name='controlled-radio-buttons-group'
            value={sendTo}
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
              label='All customers'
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
              Send campaign to all customers subscribed to your mailing list
            </Body2>
            <FormControlLabel
              control={<Radio />}
              value={'filter'}
              sx={{
                '&.MuiTypography-root': {
                  fontWeight: 500,
                },
              }}
              label='only certain customer based on filters'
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
              Send campaign to customers that match specific filter criteria
            </Body2>
          </RadioGroup>
        </Grid>
        {sendTo === 'filter' ? (
          <Grid ml={2} item mt={2}>
            <Body2 mb={2}>Filters:</Body2>
            <FilterItem
              property='With service provider'
              value='Saniya, Tina, and 1 other'
              onDelete={() => console.log('')}
            />
            <ClickText
              onClick={() => setShowFilter(!showFilter)}
              ClickIcon={<AddSquare />}
              text='Add filter'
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
                  options={withServiceProviderOptions}
                />
              )}
              {filterValue === 'With service' && (
                <MenuMultipleChoiceGrouped
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={handleServiceChange}
                  selected={withServiceSelected}
                  options={withServiceOptions}
                />
              )}
              {filterValue === 'With service in category' && (
                <MenuMultipleChoiceUnGrouped
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={handleChangeInCategory}
                  selected={withServiceInCategorySelected}
                  options={withServiceInCategoryOptions}
                />
              )}
              {filterValue === 'At location' && (
                <MenuMultipleChoice
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={handleChangeAtLocation}
                  selected={atLocationSelected}
                  options={atLocationOptions}
                />
              )}
              {(filterValue === 'On date' ||
                filterValue === 'Profile created on' ||
                filterValue === 'Had first appointment on') && (
                <MenuGrouped
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => setFilterValue(value)}
                  items={filterOnDate}
                />
              )}
              {filterValue === 'Custom Time Period' && (
                <CustomTimePeriodMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => setFilterValue('')}
                />
              )}
              {filterValue === 'More than(x) days ago' && (
                <MoreThanXDayMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => setFilterValue('')}
                />
              )}
              {filterValue === 'Spent more than' && (
                <SpentMoreThanMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => setFilterValue('')}
                />
              )}
              {filterValue === 'Has membership' && (
                <MenuMultipleChoice
                  handleClose={() => setFilterValue('')}
                  boxRef={boxRef}
                  handleChange={handleChangeHasMembership}
                  selected={hasMembershipSelected}
                  options={hasMembershipOption}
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
                />
              )}
              {filterValue === 'Tag' && (
                <TagMenu
                  handleClose={() => setShowFilter(false)}
                  value={filterValue}
                  boxRef={boxRef}
                  handleClick={(value) => setFilterValue('')}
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
