import { Body2, Box, Button, Grid, MenuItem } from '@flyksoft/design';
import { Select as Select2 } from '@mui/material';
import { lostCustomerReportApiRequest } from 'apis/Report/ReportApi';
import { Dispatch, SetStateAction, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface Props {
  setFilerVAlue: Dispatch<SetStateAction<lostCustomerReportApiRequest>>; // Corrected prop type for filterValue
  filterValue: lostCustomerReportApiRequest; // Current filterValue
}

export const Filter = ({ setFilerVAlue, filterValue }: Props) => {
  const { t } = useTranslation();
  const [numberRange, setNumberRange] = useState<number | null>(null);

  // Generate number range options (1 to 30)
  const numberOptions = Array.from({ length: 30 }, (_, index) => index + 1);

  const handleGenerateReport = () => {
    // Update the filterValue with the selected lastDays
    if (numberRange !== null) {
      setFilerVAlue({
        ...filterValue,
        lastDays: numberRange,
      });
    }
  };

  return (
    <Grid container p={2} lg={12} sx={{ borderRadius: 2.5, border: '2px solid #ccc', backgroundColor: '#fff', width: '100%' }} direction='row' mt={4} mb={2} gap={2}>
      <Grid lg={4}>
        <Box>
          <Body2 sx={{ color: 'text.primary', fontWeight: 600, fontSize: 13 }} mb={1}>
            {t('Lost Days')}
          </Body2>
          <Select2
            onChange={(e) => {
              const value = e.target.value;
              setNumberRange(value); // Update the selected number range
            }}
            value={numberRange ?? 'Select Number'}
            fullWidth
            sx={{ minWidth: '100px' }}
          >
            <MenuItem value="Select Number" disabled>
              {t('Select Number')}
            </MenuItem>
            {numberOptions.map((num) => (
              <MenuItem key={num} value={num}>
                {num}
              </MenuItem>
            ))}
          </Select2>
        </Box>
      </Grid>
      <Grid lg={3} sx={{ pt: "30px" }}>
        <Button variant='contained' size='small' onClick={handleGenerateReport}>
          {t('Generate')}
        </Button>
      </Grid>
    </Grid>
  );
};
