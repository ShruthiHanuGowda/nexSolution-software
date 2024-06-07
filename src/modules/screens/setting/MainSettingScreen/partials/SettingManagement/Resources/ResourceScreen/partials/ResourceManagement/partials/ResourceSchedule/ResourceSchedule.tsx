import { Body1, Body2, Box, ButtonBase, Grid, Modal } from '@flyksoft/design';
import { FormControlLabel } from '@flyksoft/design/components';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { useTheme } from '@flyksoft/design/hooks/importer';
import { ArrowLeft, ArrowRight } from '@flyksoft/icons/svg';
import { OverrideEditModal } from '@flyksoft/modules/Components/OverrideEditModal/OverrideEditModal';
import { RepeatingShiftsModal } from '@flyksoft/modules/Components/RepeatingShiftsModal/RepeatingShiftsModal';
import { WorkHourEditModal } from '@flyksoft/modules/Components/WorkHourEditModal/WorkHourEditModal';
import { WorkHoursDateList } from '@flyksoft/modules/Components/WorkHoursDateList/WorkHoursDateList';
import RadioGroup from '@mui/material/RadioGroup';
import { useGetResourceDetails } from 'apis/settings/Resources/Resources';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
const workhoursarray = [
  {
    "isNotWorking": false,
    "type": "repeating",
    "times": [
      {
        "startAt": "9:00:00",
        "endAt": "17:00:00"
      },
      {
        "startAt": "8:00:00",
        "endAt": "15:00:00"
      }
    ],
    "date": "2024-03-12",
    "isOverridden": false
  },
  {
    "isNotWorking": false,
    "type": "repeating",
    "times": [
      {
        "startAt": "10:00:00",
        "endAt": "15:00:00"
      }
    ],
    "date": "2024-03-13",
    "isOverridden": false
  },
  {
    "isNotWorking": false,
    "reason": "other",
    "type": "repeating",
    "times": [
      {
        "startAt": "9:00:00",
        "endAt": "16:00:00"
      },
      {
        "startAt": "12:00:00",
        "endAt": "13:00:00"
      }
    ],
    "date": "2024-03-14",
    "isOverridden": false
  },
  {
    "date": "2024-03-15",
    "type": "dayOnly",
    "times": [],
    "isNotWorking": false,
    "reason": "other",
    "isOverridden": true
  },
  {
    "isNotWorking": false,
    "type": "repeating",
    "times": [
      {
        "startAt": "11:00:00",
        "endAt": "17:00:00"
      }
    ],
    "date": "2024-03-16",
    "isOverridden": false
  },
  {
    "date": "2024-03-17",
    "type": "dayOnly",
    "times": [],
    "isNotWorking": false,
    "reason": "other",
    "isOverridden": false
  },
  {
    "isNotWorking": false,
    "reason": "other",
    "type": "repeating",
    "times": [
      {
        "startAt": "10:00:00",
        "endAt": "16:00:00"
      }
    ],
    "date": "2024-03-18",
    "isOverridden": false
  },
  {
    "isNotWorking": false,
    "type": "repeating",
    "times": [
      {
        "startAt": "9:00:00",
        "endAt": "17:00:00"
      },
      {
        "startAt": "8:00:00",
        "endAt": "15:00:00"
      }
    ],
    "date": "2024-03-19",
    "isOverridden": false
  }
];

export const ResourceSchedule = () => {
  const [resourceType, setResourceType] = useState<string>('');
  const [open, setOpen] = useState<boolean>(false);
  const [thisDayOnly, setThisDayOnly] = useState<boolean>(false);
  const theme = useTheme();
  const navigate = useNavigate();
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [openRepeatingShiftsModal, setOpenRepeatingShiftsModal] = useState(false);
  const [openOverrideModal, setOpenOverrideModal] = useState<boolean>(false);
  const {id} = useParams()
  const{ 
    data: resourceDetails , 
    isLoading: resDetailIsLoading, 
    isSuccess:resDetailsIsSuccess
  } = useGetResourceDetails(id);
  console.log('rrr: ' , resourceDetails);
  console.log('id: ' , id);

  useEffect(() => {
    if(resourceDetails){
      setResourceType(resourceDetails?.availableType)
    }
  },[resourceDetails])
  function handleResourceTypeRadioChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setResourceType((event.target as HTMLInputElement).value);
  }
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
            Most common option where a resource is always available and not limited
            to certain days/times.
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
      {resourceType === 'onllySpecificDay' ?
        <>
          <Box mt={3} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ButtonBase onClick={() => console.log()}>
              <ArrowLeft />
            </ButtonBase>
            <Body1 sx={{ fontWeight: '600' }}>
              {moment('2024-03-12T12:36:46.397Z').format('MMMM DD YYYY')} -
              {moment('2024-03-19T12:36:46.397Z').add(7, 'days').format('MMMM DD YYYY')}
            </Body1>
            <ButtonBase onClick={() => console.log()}>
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
            {workhoursarray?.map((workingHrs) => (
              <WorkHoursDateList
                date={workingHrs.date}
                times={workingHrs.times}
                isOverridden={workingHrs.isOverridden}
                handleOpen={() => setOpen(true)}
                handleOpenOverriddenModal={() => setOpenOverrideModal(true)}
              />
            ))}
          </Box>
          <Modal open={open} onClose={handleClose}>
            <WorkHourEditModal
              onRepeating={(thisDayOnly) => {
                setThisDayOnly(thisDayOnly);
                handleClose();
                setOpenRepeatingShiftsModal(true);
              }}
              onClose={handleClose}
            />
          </Modal>

          <Modal
            open={openRepeatingShiftsModal}
            onClose={() => setOpenRepeatingShiftsModal(false)}
          >
            <RepeatingShiftsModal
              onClose={() => setOpenRepeatingShiftsModal(false)}
              date={'2024-03-12T12:36:46.397Z'}
              thisDayOnly={thisDayOnly}
              title='Edit shifts for Wednesdays'
              subtitle='Changes apply to all Wednesdays starting on Jan 31, 2024.
This will not affect days with manual schedule overrides.'
              commandTitle="Add a schedule"
              showShiftAlaram={false}
            />
          </Modal>

          <Modal
            open={openOverrideModal}
            onClose={() => setOpenOverrideModal(false)}
          >
            <OverrideEditModal
              onRevert={(thisDayOnly) => {
                setOpenOverrideModal(false)
              }}
              onClose={() => setOpenOverrideModal(false)}
            />
          </Modal>
        </>
        : null}
    </Grid >
  );
};
