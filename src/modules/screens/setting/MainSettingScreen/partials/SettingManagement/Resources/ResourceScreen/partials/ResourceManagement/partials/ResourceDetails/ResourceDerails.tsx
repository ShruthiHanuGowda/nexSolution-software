import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Skeleton } from '@mui/material';
import RadioGroup from '@mui/material/RadioGroup';
import {
  useEditResourceUseType,
  useGetResourceDetails,
} from 'apis/settings/Resources/Resources';

import { InputText } from '@flyksoft/design/components';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { FormControlLabel, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { useTheme } from '@flyksoft/design/hooks/importer';
import { EditSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

const ResourceDetails = () => {
  const [resourceType, setResourceType] = useState<string>('');
  const [numberOfAppointments, setNumberOfAppointments] = useState<number>(1);
  const theme = useTheme();
  const { id } = useParams();
  const navigate = useNavigate();
  const { editResourceUseType, isLoading, isSuccess } =
    useEditResourceUseType(id);
  const {
    data: resourceDetails,
    isLoading: resDetailIsLoading,
    isSuccess: resDetailsIsSuccess,
  } = useGetResourceDetails(id);
  function handleResourceTypeRadioChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    editResourceUseType({
      useType: event.target.value,
      numberAtATime: numberOfAppointments,
    });
    setResourceType((event.target as HTMLInputElement).value);
  }

  useEffect(() => {
    if (resourceDetails) {
      setResourceType(resourceDetails?.useType || '');
      setNumberOfAppointments(resourceDetails?.numberAtATime);
    }
  }, [resourceDetails]);

  const handleChangeNumberOfAppointments = (value: number) => {
    setNumberOfAppointments(value);
    editResourceUseType({
      useType: resourceType,
      numberAtATime: numberOfAppointments,
    });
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
        <Grid container direction='column'>
          <Grid
            item
            mt={2}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Body2 fontWeight={600} fontSize={20}>
              Details
            </Body2>
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(1.5),
                backgroundColor: (theme: any) => theme.palette.background.paper,
                border: (theme: any) =>
                  `1px solid ${theme.palette.grey[400]} !important`,
                color: 'black !important',
                p: 1,
                py: 1,
                pl: 2,
                pr: 2,
                fontSize: '16px !important',
              }}
              variant='outlined'
              size='small'
              startIcon={<EditSvg />}
              onClick={() =>
                navigate(
                  `${ROUTES.SETTING_RESOURCES_HOME.main.href}/edit/${id}`
                )
              }
            >
              Edit
            </Button>
          </Grid>
          <Grid item mb={2} mt={4}>
            <Body1
              mb={1}
              sx={{ color: '#808080' }}
              fontWeight={600}
              fontSize={16}
            >
              Name
            </Body1>
            {resDetailIsLoading ? (
              <Skeleton width={100} />
            ) : (
              <Body2 fontSize={15} fontWeight={500}>
                {resourceDetails?.name}
              </Body2>
            )}
          </Grid>
        </Grid>
      </Grid>
      <Grid
        container
        p={2}
        mt={4}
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
          How many appointments can use this resource at the same time?
        </Body2>
        {resDetailIsLoading ? (
          <Skeleton width={100} />
        ) : (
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
              value={'oneAppointment'}
              disabled={isLoading}
              control={<Radio />}
              label='One appointment at a time'
            />
            <Body2
              sx={{
                color: '#808080',
                fontWeight: 600,
                pb: 1,
              }}
              ml={5}
            >
              Most common option. Only one appointment can be assigned at a
              time.
            </Body2>
            <FormControlLabel
              value={'specificNumber'}
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
                marginLeft: '8px',
              }}
              disabled={isLoading}
              control={<Radio />}
              label='Specific number of appointments'
            />
            <Body2
              sx={{
                color: '#808080',
                fontWeight: 600,
                pb: 1,
              }}
              ml={5}
            >
              Capacity for multiple appointments at once, i.e. shared rooms.
            </Body2>
            {resourceType === 'specificNumber' ? (
              <Grid item ml={5} my={3}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Number of appointments
                </Body2>
                <InputText
                  value={numberOfAppointments}
                  onChange={(e) =>
                    handleChangeNumberOfAppointments(e.target.value)
                  }
                  disabled={isLoading}
                  size='small'
                  type='number'
                  placeholder='1'
                />
              </Grid>
            ) : null}
            <FormControlLabel
              value={'noLimit'}
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
                marginLeft: '8px',
              }}
              disabled={isLoading}
              control={<Radio />}
              label='No limit of appointments'
            />
            <Body2
              sx={{
                color: '#808080',
                fontWeight: 600,
                pb: 1,
              }}
              ml={5}
            >
              Advanced option for resources with no capacity limit.
            </Body2>
          </RadioGroup>
        )}
      </Grid>
    </Grid>
  );
};
export default ResourceDetails;