import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { Skeleton } from '@mui/material';
import RadioGroup from '@mui/material/RadioGroup';
import { useTheme } from '@mui/system';
import { useEditBusinessStartWeek } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';

import { Button } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
} from '@flyksoft/design/components/importer';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
interface IStartOfWeek {
  isLoading: boolean;
  startOfWeek: string | undefined;
}

export const StartOfWeek: React.FC<IStartOfWeek> = (props) => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [startWeek, setStartWeek] = useState<string>('');
  const navigate = useNavigate();
  const { t } = useTranslation();
  function handleAddressChange(event: React.ChangeEvent<HTMLInputElement>) {
    setStartWeek((event.target as HTMLInputElement).value);
  }
  const { handleEditBusinessStartWeek, isLoading, isSuccess } =
    useEditBusinessStartWeek();
  const submitEditStartWeek = () => {
    handleEditBusinessStartWeek({ startOfWeek: startWeek });
  };
  useEffect(() => {
    if (isSuccess) {
      setEditMode(false);
    }
  }, [isSuccess]);
  useEffect(() => {
    if (props?.startOfWeek) {
      setStartWeek(props.startOfWeek.toLocaleLowerCase());
    }
  }, [props.startOfWeek]);

  return (
    <Grid
      item
      p={2}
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
          {t('Start of the Week')}
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'Specify whether the business week starts on Sunday or Monday. The selected week start day will also be used for reporting purposes.'
          )}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        {props.isLoading ? (
          <Skeleton />
        ) : (
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            {t('Week starts on')}
          </Body2>
        )}
        {editMode ? (
          <Grid item lg={12} mt={2}>
            <RadioGroup
              aria-labelledby='demo-controlled-radio-buttons-group'
              name='controlled-radio-buttons-group'
              value={startWeek}
              onChange={handleAddressChange}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                width: '100%',
                '.MuiFormControlLabel-root': {
                  marginRight: 1,
                  marginLeft: -0.5,
                },
              }}
            >
              <FormControlLabel
                value={'sunday'}
                control={<Radio />}
                label='Sunday'
                onChange={handleAddressChange}
              />

              <FormControlLabel
                value={'monday'}
                control={<Radio />}
                label='Monday'
                onChange={handleAddressChange}
              />
            </RadioGroup>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => setEditMode(false)}>
                {t('Cancel')}
              </Button>
              <Button
                sx={{ px: 4 }}
                variant='contained'
                onClick={() => submitEditStartWeek()}
                disabled={isLoading}
              >
                {t('Save')}
              </Button>
            </Box>
          </Grid>
        ) : (
          <Body2 mt={1} fontSize={15} fontWeight={500}>
            {props.startOfWeek}
          </Body2>
        )}
      </Grid>
    </Grid>
  );
};
