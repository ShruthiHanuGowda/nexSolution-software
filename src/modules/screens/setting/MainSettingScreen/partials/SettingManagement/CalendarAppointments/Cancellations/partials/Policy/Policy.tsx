import React, { useEffect, useState } from 'react';
import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useEditBusinessCancellationPolicy } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';

import { Body2, Button } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import { WYSEditor } from '@flyksoft/modules/Components/WYSEditor/WYSEditor';

interface IPolicyProps {
  isLoading: boolean;
  poilcy: { emailAndOnline: string; textMessage: string };
}

export const Policy: React.FC<IPolicyProps> = (props) => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [cancellationPolicy, setCancellationPolicy] = useState<string>('');
  const [emailAndOnline, setEmailAndOnline] = useState<string>('');

  const { handleEditBusinessCancellationPolicy, isLoading, isSuccess } =
    useEditBusinessCancellationPolicy();

  const submitEditBusinessCancellationPolicy = async () => {
    await handleEditBusinessCancellationPolicy({
      emailAndOnline: emailAndOnline,
      textMessage: cancellationPolicy,
    });
  };

  useEffect(() => {
    if (props?.poilcy) {
      setCancellationPolicy(props.poilcy.textMessage);
      setEmailAndOnline(props.poilcy.emailAndOnline);
    }
  }, [props?.poilcy]);

  useEffect(() => {
    if (isSuccess) {
      setEditMode(false);
    }
  }, [isSuccess]);

  return (
    <>
      <Grid container direction={'column'}>
        <Grid item mt={4}>
          <Grid
            container
            p={2}
            lg={8}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '600px',
              [theme.breakpoints.down('sm')]: {
                width: 'auto',
              },
              height: 'fit-content',
            }}
            direction='column'
          >
            <Grid
              item
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Body2 fontWeight={600} fontSize={20} mt={2}>
                Cancellation Policy
              </Body2>
              {!editMode && <EditButton onClick={() => setEditMode(true)} />}
            </Grid>
            <Grid>
              <Body2
                fontWeight={500}
                sx={{ color: '#808080' }}
                fontSize={15}
                mt={3}
              >
                Enter the text that you would like to be included as your
                cancellation policy in various emails, text messages, and other
                places like online -booking.
              </Body2>
            </Grid>
            {editMode ? (
              <Grid item mt={3}>
                <Body2 fontWeight={500} fontSize={14} sx={{ color: '#808080' }}>
                  cancellation policy for emails and online booking
                </Body2>
                <Grid item my={2}>
                  <WYSEditor
                    value={emailAndOnline}
                    onChange={(value) => setEmailAndOnline(value)}
                  />
                </Grid>
                <Body2
                  mb={2}
                  fontWeight={500}
                  fontSize={14}
                  sx={{ color: '#808080' }}
                >
                  cancellation policy for text message
                </Body2>
                <InputText
                  size='small'
                  placeholder='Enter cancellation policy'
                  multiline
                  rows={3}
                  value={cancellationPolicy}
                  onChange={(e) => setCancellationPolicy(e.target.value)}
                />
                <Body2 mt={1}>
                  {cancellationPolicy.length} / 250 Character
                </Body2>
                <Box
                  sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}
                >
                  <Button variant='outlined' onClick={() => setEditMode(false)}>
                    Cancel
                  </Button>
                  <Button
                    sx={{ borderRadius: '10px !important', px: 4 }}
                    variant='contained'
                    disabled={isLoading || props.isLoading}
                    onClick={() => submitEditBusinessCancellationPolicy()}
                  >
                    Save
                  </Button>
                </Box>
              </Grid>
            ) : (
              <>
                {props.isLoading ? (
                  <Skeleton />
                ) : (
                  <>
                    <Grid item mt={3}>
                      <Box
                        sx={{
                          backgroundColor: '#F0F0F0',
                          borderRadius: (theme: any) => theme.spacing(1),
                          borderBottomRightRadius: 0,
                          borderBottomLeftRadius: 0,
                        }}
                        p={2}
                      >
                        <Body2 fontSize={14} fontWeight={600}>
                          For emails & online booking
                        </Body2>
                      </Box>
                      <Box
                        sx={{
                          borderRadius: (theme: any) => theme.spacing(1),
                          border: (theme: any) =>
                            `2px solid ${theme.palette.grey[200]}`,
                          borderTopRightRadius: 0,
                          borderTopLeftRadius: 0,
                        }}
                        p={2}
                      >
                        <Body2 fontSize={14} fontWeight={600}>
                          <div
                            dangerouslySetInnerHTML={{
                              __html: emailAndOnline,
                            }}
                          />
                        </Body2>
                      </Box>
                    </Grid>
                    <Grid item mt={3}>
                      <Box
                        sx={{
                          backgroundColor: '#F0F0F0',
                          borderRadius: (theme: any) => theme.spacing(1),
                          borderBottomRightRadius: 0,
                          borderBottomLeftRadius: 0,
                        }}
                        p={2}
                      >
                        <Body2 fontSize={14} fontWeight={600}>
                          For text messages
                        </Body2>
                      </Box>
                      <Box
                        sx={{
                          borderRadius: (theme: any) => theme.spacing(1),
                          border: (theme: any) =>
                            `2px solid ${theme.palette.grey[200]}`,
                          borderTopRightRadius: 0,
                          borderTopLeftRadius: 0,
                        }}
                        p={2}
                      >
                        <Body2 fontSize={14} fontWeight={600}>
                          {cancellationPolicy}
                        </Body2>
                      </Box>
                    </Grid>{' '}
                  </>
                )}
              </>
            )}
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
