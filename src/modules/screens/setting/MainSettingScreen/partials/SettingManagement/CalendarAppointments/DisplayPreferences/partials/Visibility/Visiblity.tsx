import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useEditBusinessVisibilityCanceledAppointments } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';

import { Button } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';

interface CollTypes {
  normal: boolean;
  late: boolean;
  noShow: boolean;
}

interface IVisibility {
  isLoading: boolean;
  enableCancellations: CollTypes;
}

export const Visiblity: React.FC<IVisibility> = (props) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [collectionType, setCollectionType] = useState<CollTypes>({
    normal: false,
    late: false,
    noShow: false,
  });
  const {
    handleEditBusinessVisibilityCanceledAppointments,
    isLoading,
    isSuccess,
  } = useEditBusinessVisibilityCanceledAppointments();
  useEffect(() => {
    if (isSuccess) {
      setEditMode(false);
    }
  }, [isSuccess]);
  const submitHandleBVCA = async () => {
    await handleEditBusinessVisibilityCanceledAppointments(collectionType);
  };
  useEffect(() => {
    if (props?.enableCancellations) {
      setCollectionType(props?.enableCancellations);
    }
  }, [props?.enableCancellations]);

  return (
    <Grid
      item
      p={2}
      mb={10}
      lg={11}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '650px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {t('Visibility of Canceled Appointments')}
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'Usually when appointments are canceled, they are no longer visible on the calendar. Select the types of cancellations you would still like to see as Canceled on the calendar.'
          )}
        </Body2>
      </Grid>
      {editMode ? (
        <Grid container direction='column'>
          <FormControlLabel
            sx={{
              marginTop: ' .5rem',
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                defaultChecked={true}
                sx={{ mr: 2 }}
                size='medium'
                checked={collectionType.normal}
                onChange={() =>
                  setCollectionType((prevState) => ({
                    ...prevState,
                    normal: !collectionType.normal,
                  }))
                }
              />
            }
            label={t('Normal Cancellation')}
          />
          <FormControlLabel
            sx={{
              marginTop: '.5rem',
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                defaultChecked={true}
                sx={{ mr: 2 }}
                size='medium'
                checked={collectionType.late}
                onChange={() =>
                  setCollectionType((prevState) => ({
                    ...prevState,
                    late: !collectionType.late,
                  }))
                }
              />
            }
            label={t('Late Cancellation')}
          />
          <FormControlLabel
            sx={{
              marginTop: '.5rem',
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                defaultChecked={true}
                sx={{ mr: 2 }}
                size='medium'
                checked={collectionType.noShow}
                onChange={() =>
                  setCollectionType((prevState) => ({
                    ...prevState,
                    noShow: !collectionType.noShow,
                  }))
                }
              />
            }
            label={t('No Show')}
          />
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => setEditMode(false)}>
              {t('Cancel')}
            </Button>
            <Button
              sx={{ px: 4 }}
              variant='contained'
              disabled={isLoading || props?.isLoading}
              onClick={() => submitHandleBVCA()}
            >
              {t('Save')}
            </Button>
          </Box>
        </Grid>
      ) : (
        <>
          {props.isLoading ? (
            <Skeleton />
          ) : (
            <>
              <Grid item mt={2}>
                <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
                  {t('Visible on calendar')}
                </Body2>
                <Body2 mt={1} fontSize={15} fontWeight={500}>
                  {collectionType.late ? t('Late Cancellation , ') : ''}
                  {collectionType.noShow ? t('No Show , ') : ''}
                  {collectionType.normal ? t('Normal Cancellation') : ''}
                </Body2>
              </Grid>
            </>
          )}
        </>
      )}
    </Grid>
  );
};
