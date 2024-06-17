import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router-dom';
import { Skeleton } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useGetCampaignDetails } from 'apis/settings/Marketing/Marketing';
import { useFormik } from 'formik';
import { atom, useAtom } from 'jotai';
import { campaignSchema } from 'schemas';

import { Box, Button, Grid } from '@flyksoft/design/components';
import { ROUTES } from '@flyksoft/routes/router';

import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';

import { DeliveryMethod } from './partials/DeliverMethod/DeliverMethod';
import { MatchCustomer } from './partials/MatchCustomer/MatchCustomer';
import { NewCampaign } from './partials/NewCampaign/NewCampaign';
import { SendCampaignTo } from './partials/SendCampaignTo/SendCampaignTo';

export const campaignFilterAtom = atom({
  name: '',
  subject: '',
  preview: '',
  customerType: '',
  filter: {
    withServiceProvider: [],
    withService: [],
    withServiceInCategory: [],
    atLocation: [],
    onDate: {
      startDate: '',
      endDate: '',
    },
    moreThanDaysAgo: {
      daysAgo: 0,
      enableClientsWithNoAppointments: false,
    },
    hasFutureAppointment: false,
    hasNoFutureAppointment: false,
    profileCreatedOn: {
      startDate: '',
      endDate: '',
    },
    hadFirstAppointmentOn: {
      startDate: '',
      endDate: '',
    },
    spentMoreThan: 0,
    hasMembership: [],
    birthday: [],
    gender: [],
    referredBy: '',
    tag: '',
  },
  deliveryMethod: '',
  content: '',
  sendType: '',
  status: 'draft',
  schedule: {
    date: '',
    time: '',
  },
});

export const EmailAndTextMarketing = ({ edit }) => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const [campaignFilter, setCampaignFilter] = useAtom(campaignFilterAtom);
  const [deliverMethod, setDeliverMethod] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { id } = useParams();
  const { campaignDetail, isLoading: campaignDetailIsLoading } =
    useGetCampaignDetails(id);

  useEffect(() => {
    if (campaignDetail && edit) {
      setCampaignFilter({ ...campaignDetail, id: id, edit: true });
      formik.setValues(campaignDetail);
    } else {
      setCampaignFilter({
        name: '',
        subject: '',
        preview: '',
        customerType: '',
        filter: {
          withServiceProvider: [],
          withService: [],
          withServiceInCategory: [],
          atLocation: [],
          onDate: {
            startDate: '',
            endDate: '',
          },
          moreThanDaysAgo: {
            daysAgo: 0,
            enableClientsWithNoAppointments: false,
          },
          hasFutureAppointment: false,
          hasNoFutureAppointment: false,
          profileCreatedOn: {
            startDate: '',
            endDate: '',
          },
          hadFirstAppointmentOn: {
            startDate: '',
            endDate: '',
          },
          spentMoreThan: 0,
          hasMembership: [],
          birthday: [],
          gender: [],
          referredBy: '',
          tag: '',
        },
        deliveryMethod: '',
        content: '',
        sendType: '',
        status: 'draft',
        schedule: {
          date: '',
          time: '',
        },
      });
      formik.resetForm();
    }
  }, [campaignDetail]);

  useEffect(() => {
    if (isSubmitted) {
      navigate(ROUTES.SETTING_MARKETING_TEXT_CONTENT.main.href);
    }
  }, [isSubmitted]);

  const onSubmit = (values, actions) => {
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        subject: values.subject,
        name: values.name,
        preview: values.preview,
      };
    });
    setIsSubmitted(true);
  };
  const formik = useFormik({
    initialValues: {
      name: '',
      subject: '',
      preview: '',
      customerType: '',
      filter: {
        withServiceProvider: [],
        withService: [],
        withServiceInCategory: [],
        atLocation: [],
        onDate: {
          startDate: '',
          endDate: '',
        },
        moreThanDaysAgo: {
          daysAgo: 0,
          enableClientsWithNoAppointments: false,
        },
        hasFutureAppointment: false,
        hasNoFutureAppointment: false,
        profileCreatedOn: {
          startDate: '',
          endDate: '',
        },
        hadFirstAppointmentOn: {
          startDate: '',
          endDate: '',
        },
        spentMoreThan: 0,
        hasMembership: [],
        birthday: 0,
        gender: '',
        referredBy: '',
        tag: '',
      },
      deliveryMethod: '',
      content: '',
      sendType: '',
      status: '',
      schedule: {
        date: '',
        time: '',
      },
    },
    validationSchema: campaignSchema,
    onSubmit,
  });

  console.log('erros: ', formik.errors);
  return (
    <>
      <form onSubmit={formik.handleSubmit} autoComplete='off'>
        <Grid
          container
          sx={{
            border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
            borderRadius: (theme: any) => theme.spacing(4.5),
            boxShadow: (theme: any) => theme.shadows[11],
            backgroundColor: (theme: any) => theme.palette.grey[100],
            overflow: 'hidden',
            mr: { lg: 3, xs: 2 },
            ml: { lg: 3, xs: 2 },
            width: 'auto',
            justifyContent: {
              xs: 'center',
              lg: 'start',
            },
          }}
        >
          {matches && (
            <Grid item xl={2.5} lg={3} md={3}>
              <MarketingSidebar />
            </Grid>
          )}
          <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
            {campaignDetailIsLoading ? (
              <Box ml={2}>
                <Skeleton width={100} height={30} />
              </Box>
            ) : (
              <Grid item>
                <NewCampaign edit={edit} formik={formik} />
                <SendCampaignTo edit={edit} formik={formik} />
                <DeliveryMethod
                  edit={edit}
                  setDeliverMethod={setDeliverMethod}
                  deliverMethod={deliverMethod}
                  formik={formik}
                />
                <MatchCustomer />
                <Grid
                  item
                  lg={11}
                  sx={{
                    width: '550px',
                    [theme.breakpoints.down('sm')]: {
                      width: 'auto',
                    },
                  }}
                  direction='column'
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'end',
                      gap: 2,
                      py: 4,
                    }}
                  >
                    <Button variant='outlined' onClick={() => navigate(-1)}>
                      Cancel
                    </Button>
                    <Button
                      sx={{ borderRadius: '10px !important', px: 4 }}
                      variant='contained'
                      type='submit'
                    >
                      Next
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            )}
          </Grid>
        </Grid>
      </form>
    </>
  );
};
