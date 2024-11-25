import { TextField } from '@mui/material';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { DatePicker } from '@mui/x-date-pickers';
import { useCreateInvoice } from 'apis/Invoice/invoiceApi';
import { useAtomValue, useSetAtom } from 'jotai';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { Body1, Body2, Box, ButtonBase, IconButton } from '@flyksoft/design';
import { languageAtom } from '@flyksoft/design/components/layout/TopHeader/partials';
import { AddSvg, ArrowLeft, ArrowRight, FilterSvg } from '@flyksoft/icons/svg';
import { DocumentSvg } from '@flyksoft/icons/svg/common/DocumentSvg';
import { ROUTES } from '@flyksoft/routes/router';
import { useNavigate } from 'react-router-dom';
import { agendaFilterAtom } from '../FilterDrawer';
import { singleCheckoutDrawerAtom } from '../SingleCheckoutDrawer';

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  '& .MuiToggleButtonGroup-grouped': {
    margin: theme.spacing(0.5),

    border: 0,

    '&.Mui-disabled': {
      border: 0,
    },
    '&:not(:first-of-type)': {
      borderRadius: theme.shape.borderRadius,
    },
    '&:first-of-type': {
      borderRadius: theme.shape.borderRadius,
    },
  },
}));

export const HeaderAppointment = ({
  handleViewChange,
  handleTodayClick,
  handlePrevClick,
  handleNextClick,
  onWaitListClick,
  onFilterClick,
  selectedDate,
  setSelectedDate,
}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [alignment, setAlignment] = React.useState('left');
  const createInvoice = useCreateInvoice();
  const setSingleCheckoutDrawer = useSetAtom(singleCheckoutDrawerAtom);
  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string
  ) => {
    setAlignment(newAlignment);
  };
  const agenda = useAtomValue(agendaFilterAtom);
  const lang = useAtomValue(languageAtom);

  return (
    <Box
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: {
          xs: 'column', // Column on extra small screens
          sm: 'row',    // Row on small screens and above
        },
        alignItems: 'center',
        justifyContent: 'space-between',
        p: 3,
        pt: 4,
        pb: 6,
        pl: 5,
        gap: 5,
        backgroundColor: '#f7f7f9',
      }}
    >
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Body1 onClick={handleTodayClick} sx={{ cursor: 'pointer' }}>
          {t('Today')}
        </Body1>
        <ButtonBase onClick={handlePrevClick}>
          {lang === 'ar' ? <ArrowRight /> : <ArrowLeft />}
        </ButtonBase>
        <ButtonBase onClick={handleNextClick}>
          {lang === 'ar' ? <ArrowLeft /> : <ArrowRight />}
        </ButtonBase>
        {/* <Body1>{currentDate}</Body1> */}
        <StyledDatePicker
          sx={{
            '& .MuiInputBase-root input': {
              padding: '11px 14px',
            },
          }}
          value={selectedDate}
          onChange={(date) => {
            setSelectedDate(date);
          }}
          slots={{ textField: (params) => <TextField {...params} /> }}
          format='YYYY/MM/DD'
        />
      </Box>

      {!agenda && (
        <div>
          <Paper
            elevation={0}
            sx={{
              display: 'flex',
              border: (theme) => `1px solid ${theme.palette.divider}`,
              flexWrap: 'wrap',
              borderRadius: (theme) => theme.spacing(1.3),
              boxShadow: (theme) => theme.shadows[18],

              '& .Mui-selected': {
                backgroundColor: (theme) =>
                  theme.palette.grey[50] + '!important',
                borderRadius: (theme) => theme.spacing(1) + '!important',
              },
            }}
          >
            <StyledToggleButtonGroup
              size='small'
              value={alignment}
              exclusive
              onChange={handleAlignment}
              aria-label='text alignment'
            >
              <ToggleButton
                value='left'
                aria-label='left aligned'
                onClick={() => handleViewChange('timeGridDay')}
              >
                <Body2 sx={{ px: 3 }}>{t('Day')}</Body2>
              </ToggleButton>
              <ToggleButton
                value='center'
                aria-label='centered'
                onClick={() => handleViewChange('timeGridWeek')}
              >
                <Body2 sx={{ px: 3 }}>{t('Week')}</Body2>
              </ToggleButton>
              <ToggleButton
                value='right'
                aria-label='right aligned'
                onClick={() => handleViewChange('dayGridMonth')}
              >
                <Body2 sx={{ px: 3 }}>{t('Month')}</Body2>
              </ToggleButton>
            </StyledToggleButtonGroup>
          </Paper>
        </div>
      )}
      <Box sx={{ display: 'flex', gap: 1 }}>
        <IconButton
          onClick={() => onWaitListClick()}
          sx={{
            width: '117px',
            backgroundColor: (theme) => theme.palette.primary.main,
            boxShadow: (theme) => theme.shadows[13],
            '&:hover': {
              backgroundColor: (theme) => theme.palette.primary.main,
            },
            '& .MuiSvgIcon-root': {
              width: '15px',
              height: '15px',
            },
            p: 1,
            color: '#FFF',
            borderRadius: '15px',
            fontSize: '14px',
            fontWeight: 500,
            gap: 1,
          }}
        >
          <DocumentSvg />
          {t('Waitlist')}
        </IconButton>
        <IconButton
          onClick={() => navigate(ROUTES.APPOINTMENT_PAYMENT_CHECKOUT_INVOICES.main.href)}
          sx={{
            width: '117px',
            backgroundColor: (theme) => theme.palette.primary.main,
            boxShadow: (theme) => theme.shadows[13],
            '&:hover': {
              backgroundColor: (theme) => theme.palette.primary.main,
            },
            '& .MuiSvgIcon-root': {
              width: '15px',
              height: '15px',
            },
            p: 1,
            color: '#FFF',
            borderRadius: '15px',
            fontSize: '14px',
            fontWeight: 500,
            gap: 1,
          }}
        >
          {t('Invoices')}
        </IconButton>
        <IconButton
          onClick={() => {
            createInvoice.mutate({} as any, {
              onSuccess: (data) => {
                setSingleCheckoutDrawer(data.id);
              },
            });
          }}
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            boxShadow: (theme) => theme.shadows[13],
            '&:hover': {
              backgroundColor: (theme) => theme.palette.primary.main,
            },
            p: 1,
            borderRadius: '15px',
          }}
        >
          <AddSvg />
        </IconButton>
        <IconButton
          onClick={() => onFilterClick()}
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            boxShadow: (theme) => theme.shadows[13],
            '&:hover': {
              backgroundColor: (theme) => theme.palette.primary.main,
            },
            p: 1,
            borderRadius: '15px',
          }}
        >
          <FilterSvg />
        </IconButton>
      </Box>
    </Box>
  );
};

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root': {
    border: 0,
  },
  '& .MuiInputBase-root:hover': {
    border: 0,
  },
  '& .MuiInputBase-root input': {
    padding: '0 !important',
    width: '94px',
    flexShrink: 0,
  },
  '& .MuiButtonBase-root': {
    padding: '3px',
    border: 0,
    boxShadow: 'unset',
  },
  '& .MuiInputBase-root:focus-within': {
    border: 0,
  },
});
