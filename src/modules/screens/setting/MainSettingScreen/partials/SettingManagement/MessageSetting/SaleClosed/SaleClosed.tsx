import React, { useState, useRef } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
} from '@flyksoft/design/components';
import { MessageSettingSidebar } from '../MessageSettingSidebar/MessageSettingSidebar';
import { SendInfoToClientBox } from '@flyksoft/modules/Components/SendInfoToClientBox/SendInfoToClientBox';
import { ISendOption } from 'types/ISendOption';
import { MessageIconSvg } from '@flyksoft/icons/svg';
import { EmailToCustomerDrawer } from './partial/EmailToCustomerDrawer/EmailToCustomerDrawer';
export const SaleClosed = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [emailDrawer , setEmailDrawer]  = useState(false);
  const [chosenOptions, setChosenOptions] = useState<ISendOption[]>([

  ]);
  const [sendOption, setSendOption] = useState<ISendOption[]>([
    {
      value: 'Thank you email to customer',
      disabled: false,
      onClick: () => setEmailDrawer(true),
      Icon: <MessageIconSvg />,
    },

  ]);

  const sendOptionClickHandler = (value: string) => {
    const sendOptionItem = sendOption.find((item) => item.value === value);
    setSendOption((prevState) => prevState.filter((val) => val.value !== value));
    setChosenOptions((prevState) => ([...prevState, sendOptionItem]));
  };

  const sendOptionDeleteHandler = (value: string) => {
    const sendOptionItem = chosenOptions.find((item) => item.value === value)
    setChosenOptions((prevState) => prevState.filter((val) => val !== sendOptionItem.value));
    setSendOption((prevState) => [...prevState, sendOptionItem]);
  };

  return (
    <>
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
            <MessageSettingSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12}>
          <Grid container direction={"column"} mt={4} ml={4} sx={{ justifyContent: "space-between" }}>
            <Grid item>
              <Body2 fontSize={20} fontWeight={600}>
                Sale Closed
              </Body2>
            </Grid>
            <Grid item mt={2}>
              <Body2 fontWeight={600} fontSize={16} sx={{
                color: '#808080'
              }}>
                Configure which automated messages are sent when a sale is closed.
              </Body2>
            </Grid>
            <Grid mt={4} item
              sx={{
                borderRadius: (theme: any) => theme.spacing(2.5),
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme: any) => theme.palette.background.paper,
                width: '700px',
                [theme.breakpoints.down('sm')]: {
                  width: 'auto',
                },
                display: 'flex',
                alignItems: 'center'
              }}
              p={3}
            >
              <Box sx={{
                backgroundColor: '#5546A0',
                borderRadius: '5rem',
                width: '1rem',
                height: '1rem'
              }} mr={2}>
              </Box>
              <Body2 fontWeight={600} fontSize={16}>
                Immediately when sale is closed
              </Body2>
            </Grid>
            <Grid item>
              <SendInfoToClientBox
                sendOption={sendOption}
                sendOptionClickHandler={sendOptionClickHandler}
                sendOptionDeleteHandler={(value) => sendOptionDeleteHandler(value)}
                chosenOptions={chosenOptions}
                value='filterValue'
                disabled={false}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <EmailToCustomerDrawer
        open={emailDrawer}
        onClose={() => setEmailDrawer(false)}
      />
    </>
  );
};
