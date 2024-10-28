import {
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  InputText,
  Subtitle2
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { Typography } from '@mui/material';
import { UpdateMessageSettingssetInternalEmailsApi } from 'apis/settings/messageSetting/Appointment Booked/AppointmentBookedApi';
import { useFormik } from 'formik';
import { useSetAtom } from 'jotai';
import { FunctionComponent, useState } from 'react';
import { sendText } from '../../ScheduleReschedule';

export const InternalNotificationDrawer: FunctionComponent<{
  open: boolean, onClose: () => void, field: any, data: {
    branch: {
      id: string;
      name: string;
    };
    email?: string | null;
  }[]
}> = (
  props
) => {
    const [editEmail, setEditEmail] = useState(false);
    const setAlert = useSetAtom(alertAtom);
    const sendTexthandler = useSetAtom(sendText);

    const formik = useFormik({
      initialValues: { data: props.data },
      onSubmit: async (values) => {
        console.log(values)
        const datareq = values.data.map(item => {
          return {
            branch: item.branch.id,
            email: String(item.email)
          }
        })

        try {
          await UpdateMessageSettingssetInternalEmailsApi({ field: props.field, emails: datareq })

          setAlert({
            open: true,
            message: `save successfully!`,
            severity: 'success',
          });
        } catch (error) {

        }
      }
    });
    const list = () => (
      <Box
        sx={{
          pl: { lg: 3, xs: 2 },
          pt: { lg: 5, xs: 2 },
          pr: { lg: 3, xs: 2 },
          overflow: 'scroll',
        }}
        role='presentation'
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 3,
            pb: { lg: 5, xs: 4 },
          }}
        >
          <Box sx={{ display: 'flex' }}>
            <ButtonBase onClick={props.onClose}>
              <CloseSvg />
            </ButtonBase>
            <Subtitle2 ml={1} fontSize={20} fontWeight={400}>Internal notification to specific email address</Subtitle2>
          </Box>
        </Box>
        <Box sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between'
        }}>
          <Box sx={{ width: '100%' }}>
            {!editEmail ?
              <>
                <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
                  Email recipients
                </Body2>

                {props.data && props.data.length > 0 ?
                  props.data.map(item => {
                    return <>
                      <Body2 mt={2}>
                        <Body2 mt={1} fontSize={'12px'}>
                          {item.branch.name}
                        </Body2>
                        <Body2 fontSize={'12px'}>
                          {item.email && item.email || 'none'}
                        </Body2>
                      </Body2>
                    </>
                  })
                  :
                  'None'}

              </> :
              <>
                <Body2 mb={2} fontWeight={500} fontSize={13}>
                  recipients
                </Body2>



                {formik.values.data &&
                  formik.values.data.length > 0 &&
                  formik.values.data.map((item, index) => (
                    <Body2 mt={2} key={item.branch.id}>
                      <Body2 mt={3} fontSize={'12px'}>
                        {item.branch.name}
                      </Body2>
                      <Body2 fontSize={'12px'} display={'flex'} alignItems={'center'} gap={2}>

                        <InputText
                          name={`data[${index}].email`}
                          value={formik.values.data[index].email || ''}
                          onChange={formik.handleChange}
                          size='small'
                          sx={{ width: '100%' }}
                          placeholder='text@example.com'
                        />
                      </Body2>
                    </Body2>
                  ))}

                <Body2 mt={1} fontWeight={500} fontSize={12}>
                  Enter email addresses, separated by commas
                </Body2>
                <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                  <Button variant='outlined' onClick={() => setEditEmail(false)}>
                    Cancel
                  </Button>
                  <Button
                    sx={{ borderRadius: '10px !important', px: 4 }}
                    variant='contained'
                    onClick={() => { formik.submitForm() }}
                  >
                    Save
                  </Button>
                </Box>
              </>
            }
          </Box>
          {!editEmail && <EditButton onClick={() => setEditEmail(true)} />}
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
          mt={4}
        >

          <Body2 sx={{ color: '#808080' }}>
            This message cannot be customized.
          </Body2>
          <Body2 fontSize={16} fontWeight={600} sx={{
            color: '#5546A0',
            borderBottom: '1px solid #5546A0'
          }}
            onClick={() => sendTexthandler({ type: 'email', open: true, field: props.field })}
          >
            Send a test
          </Body2>
        </Box>
        <Box mt={4} sx={{
          borderTop: '10px solid #E0DDEE !important',
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(1.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: 'white',
        }} p={2}>
          <Body2 fontWeight={500} fontSize={14}>
            From: test reminders@flyksoft.com
          </Body2>
          <Body2 mt={1} fontWeight={500} fontSize={14}>
            Subject: Your Booking Information
          </Body2>
          <Box mt={2} sx={{
            height: '.1rem', backgroundColor: '#C0C0C0'
          }}></Box>
          <Box mt={2} sx={{
            backgroundColor: '#E0DDEE',
            textAlign: 'center',
            fontSize: '20px',
            fontWeight: '600'
          }} p={2}>
            Test
          </Box>
          <Box mx={4}>
            <Body2 mt={2} fontWeight={500} fontSize={16}>
              New Appointment
            </Body2>
            <Body2 mt={2} fontSize={15}>
              You're all set! Here is your booking information for test:
            </Body2>
            <Box mt={2} sx={{
              backgroundColor: '#E0DDEE',
              textAlign: 'start',
              fontSize: '20px',
              fontWeight: '600',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end'
            }} p={2}>
              <Typography mt={1} fontWeight={400} fontSize={16}>
                Customer: <span style={{ color: '#5546A0', borderBottom: '1px solid #5546A0', width: 'fit-content' }}>Marchella Miller</span>
              </Typography>
              <Body2 mt={1} fontWeight={400} fontSize={16}>
                On Saturday, March 16
              </Body2>
              <Body2 mt={1} fontWeight={400} fontSize={16}>
                Manicure
              </Body2>
              <Body2 mt={1} fontWeight={400} fontSize={16}>
                with Saniya-V at 11:50 AM
              </Body2>
            </Box>
            <Box mt={2} sx={{
              height: '.1rem', backgroundColor: '#C0C0C0'
            }}></Box>
            <Box mt={2} sx={{
              textAlign: 'center', color: '#5546A0'
            }}>
              <Body2 fontSize={16} fontWeight={600}>
                Powered by
              </Body2>
              <Body2 mt={2} fontSize={16} fontWeight={600}>
                Logo
              </Body2>
            </Box>
          </Box>
        </Box>
      </Box >
    );


    return (
      <>
        <div>
          <Drawer
            sx={{
              '.MuiPaper-root': {
                width: { lg: '660px', xs: '100%' },
                overflow: 'scroll',
              },
            }}
            anchor='right'
            open={props.open}
            onClose={props.onClose}
          >
            {list()}
          </Drawer>
        </div>
      </>
    );
  };
