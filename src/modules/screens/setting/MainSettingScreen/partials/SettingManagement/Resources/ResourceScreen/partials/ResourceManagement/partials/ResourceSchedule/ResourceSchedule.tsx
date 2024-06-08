import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import RadioGroup from '@mui/material/RadioGroup';
import {
  useEditResourceAvailableType,
  useGetResourceDetails,
  useGetResourceWorkingHours,
} from 'apis/settings/Resources/Resources';
import moment from 'moment';

import { Body1, Body2, Box, ButtonBase, Grid } from '@flyksoft/design';
import { FormControlLabel } from '@flyksoft/design/components';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { useTheme } from '@flyksoft/design/hooks/importer';
import { ArrowLeft, ArrowRight } from '@flyksoft/icons/svg';
import { WorkHoursDateList } from '@flyksoft/modules/Components/WorkHoursDateList/WorkHoursDateList';

export const ResourceSchedule = () => {
  const [resourceType, setResourceType] = useState<string>('');
  const [open, setOpen] = useState<boolean>(false);
  const [filterDays, setFilterDays] = useState(new Date());
  const theme = useTheme();
  const navigate = useNavigate();

  const { id } = useParams();
  const {
    data: resourceDetails,
    isLoading: resDetailIsLoading,
    isSuccess: resDetailsIsSuccess,
  } = useGetResourceDetails(id);

  const {
    resourceWorkingHours,
    isLoading: wrkHrsIsLoading,
    isSuccess: wrkHrsIsSuccess,
  } = useGetResourceWorkingHours(
    id,
    moment(filterDays).toDate().toISOString(),
    moment(filterDays).add(7, 'days').toDate().toISOString()
  );
  const {
    editResourceAvailableType,
    isLoading: editAvailableTypeLoading,
    isSuccess: editAvailableTypeSuccess,
  } = useEditResourceAvailableType(id);
  console.log('resourceWorkingHours: ', resourceWorkingHours);

  useEffect(() => {
    if (resourceDetails) {
      setResourceType(resourceDetails?.availableType);
    }
  }, [resourceDetails]);
  function handleResourceTypeRadioChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setResourceType((event.target as HTMLInputElement).value);
    editResourceAvailableType((event.target as HTMLInputElement).value);
  }

  const getAfterSevenDays = () => {
    const newFilterDays = moment(filterDays).add(7, 'days').toDate();
    setFilterDays(newFilterDays);
  };
  const getBeforeSevenDays = () => {
    const newFilterDays = moment(filterDays).subtract(7, 'days').toDate();
    setFilterDays(newFilterDays);
  };
  return (
    <Grid container lg={8}>
      <Grid
        container
        p={2}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: '600px',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
      >
        <Body2 mb={2} fontSize={16} fontWeight={500}>
          At what times is this resource available?
        </Body2>
        <RadioGroup
          aria-labelledby='demo-controlled-radio-buttons-group'
          name='controlled-radio-buttons-group'
          value={resourceType}
          onChange={handleResourceTypeRadioChange}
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
            sx={{
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
              marginLeft: '8px',
            }}
            value={'always'}
            control={<Radio />}
            label='Always available'
          />
          <Body2
            sx={{
              color: '#808080',
              fontWeight: 600,
              pb: 1,
            }}
            ml={5}
          >
            Most common option where a resource is always available and not
            limited to certain days/times.
          </Body2>
          <FormControlLabel
            value={'onllySpecificDay'}
            sx={{
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
              marginLeft: '8px',
            }}
            control={<Radio />}
            label='Only available on specific days/times'
          />
          <Body2
            sx={{
              color: '#808080',
              fontWeight: 600,
              pb: 1,
            }}
            ml={5}
          >
            Advanced option for when a resource has a schedule and can only be
            booked on certain days or times.
          </Body2>
        </RadioGroup>
      </Grid>
      {resourceType === 'onllySpecificDay' ? (
        <>
          <Box mt={3} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ButtonBase onClick={() => getBeforeSevenDays()}>
              <ArrowLeft />
            </ButtonBase>
            <Body1 sx={{ fontWeight: '600', fontSize: { lg: 16, xs: 14 } }}>
              {moment(filterDays).format('MMMM DD YYYY')} -
              {moment(filterDays).add(7, 'days').format('MMMM DD YYYY')}
            </Body1>
            <ButtonBase onClick={() => getAfterSevenDays()}>
              <ArrowRight />
            </ButtonBase>
          </Box>
          <Box
            sx={{
              backgroundColor: (theme) => theme.palette.background.paper,
              borderRadius: (theme) => theme.spacing(3),
              border: (theme) => `1px solid ${theme.palette.grey[300]}`,
              boxShadow: (theme) => theme.shadows[17],
              my: 2,
              p: 3,
              width: '600px',
            }}
          >
            {resourceWorkingHours?.results?.map((workingHrs) => (
              <WorkHoursDateList
                date={workingHrs.date}
                times={workingHrs.times}
                isNotSchedule={workingHrs.isNotSchedule}
                reason={workingHrs.reason}
                isOverridden={workingHrs.isOverridden}
                handleOpen={() => setOpen(true)}
                handleOpenOverriddenModal={() =>
                  // setOpenOverrideModal(true)
                  console.log('oovv')
                }
              />
            ))}
          </Box>
        </>
      ) : null}
    </Grid>
  );
};
