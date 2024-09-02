import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Autocomplete, Grid, ListSubheader, Typography } from '@mui/material';
import { useGetServicesQuery } from 'apis/Service/serviceApis';

import {
  Body2,
  Box,
  InputText,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { TrashSvg } from '@flyksoft/icons/svg';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';

interface ITableCombo {
  setFieldValue: (field: string, value: any) => void;
}

export const TableCombo: React.FC<ITableCombo> = ({ setFieldValue }) => {
  const { t } = useTranslation();
  const [serviceQuery, setServiceQuery] = useState(' ');
  const [services, setServices] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  console.log('services', services);
  const [showAutocomplete, setShowAutocomplete] = useState(false);

  const { data: searchService } = useGetServicesQuery(serviceQuery);

  const serviceList =
    searchService?.results?.flatMap((item) =>
      item.services.map((service) => ({
        category: item.name,
        serviceName: service.name,
        service: service.id,
        servicePrice: service.price,
      }))
    ) || [];

  // Update total price whenever services change
  useEffect(() => {
    const newTotalPrice = services.reduce(
      (total, service) => total + service.servicePrice,
      0
    );
    setTotalPrice(newTotalPrice);
  }, [services]);

  return (
    <TableContainer component={Paper}>
      <Table aria-label='simple table'>
        <TableHead
          sx={{
            '& th': {
              fontSize: '14px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
            },
            width: '100%',
          }}
        >
          <TableRow>
            <TableCell>{t('Combo Group')}</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>{t('Price')}</TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
            '& tr': {
              '& td': {
                fontSize: '13px',
              },
            },
            '& th': {
              fontSize: '16px',
              fontWeight: '500',
              color: (theme) => theme.palette.common.black,
            },
            borderRadius: '0',
            '& tr:nth-of-type(odd)': {
              backgroundColor: (theme) => theme.palette.common.white,
            },
          }}
        >
          {services?.map((item) => {
            return (
              <TableRow sx={{ cursor: 'pointer' }} key={item.id}>
                <TableCell scope='row'>{item?.serviceName}</TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell>
                  <Body2 fontSize={14} fontWeight={500}>
                    {t('AED')} {item?.servicePrice}
                  </Body2>
                </TableCell>
                <TableCell>
                  <TrashSvg
                    style={{ width: 18, height: 18 }}
                    onClick={() => {
                      const newServices = services.filter(
                        (service) => service.id !== item.id
                      );
                      setServices(newServices);
                    }}
                  />
                </TableCell>
              </TableRow>
            );
          })}
          <TableRow sx={{ cursor: 'pointer' }} key={'table row package row'}>
            <TableCell scope='row'>
              {showAutocomplete ? (
                <Autocomplete
                  PaperComponent={({ children }) => (
                    <Paper
                      sx={{
                        backgroundColor: '#F7F7F9',
                        border: '1px solid #E0E0E0',
                      }}
                    >
                      {children}
                    </Paper>
                  )}
                  disablePortal
                  id='combo-box-demo'
                  sx={{
                    alignContent: 'center',
                    '& .MuiInputBase-input': {
                      fontWeight: '500 !important',
                      fontSize: '14px',
                    },

                    '& .MuiOutlinedInput-root': {
                      padding: 0,
                      paddingLeft: '8px',
                    },
                    '& .MuiTypography-root': {
                      fontSize: '14px',
                      fontWeight: 600,
                    },
                  }}
                  options={serviceList.sort(
                    (a, b) => -b.category.localeCompare(a.category)
                  )}
                  groupBy={(option) => option.category}
                  getOptionLabel={(option) => option.serviceName}
                  renderOption={(props, option) => (
                    <li {...props}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          width: '100%',
                        }}
                      >
                        <Typography
                          sx={{ fontSize: '14px', fontWeight: '600' }}
                        >
                          {option.serviceName}
                        </Typography>
                        <Typography
                          sx={{ fontSize: '12px', fontWeight: '600' }}
                        >
                          AED {option.servicePrice}
                        </Typography>
                      </Box>
                    </li>
                  )}
                  renderGroup={(params) => (
                    <li
                      key={params.key}
                      style={{
                        backgroundColor: '#F7F7F9',
                      }}
                    >
                      <ul
                        style={{
                          padding: 0,
                          paddingLeft: '16px',
                          backgroundColor: '#F7F7F9',
                        }}
                      >
                        <Box>
                          <ListSubheader
                            sx={{ padding: 0, backgroundColor: '#F7F7F9' }}
                          >
                            {params.group}
                          </ListSubheader>
                        </Box>
                        {params.children}
                      </ul>
                    </li>
                  )}
                  onChange={(event, newValue) => {
                    const { serviceName, service, servicePrice } = newValue;
                    const newService = { serviceName, service, servicePrice };

                    if (
                      !services.find(
                        (service) => service.service === newService.service
                      )
                    ) {
                      setServices([...services, newService]);
                      setFieldValue('services', [...services, newService]);
                    }
                    setShowAutocomplete(false);
                  }}
                  renderInput={(params) => (
                    <InputText
                      {...params}
                      value={serviceQuery}
                      onChange={(e) => setServiceQuery(e.target.value)}
                      placeholder={t('Search service')}
                      sx={{
                        '& .MuiAutocomplete-endAdornment': {
                          display: 'none',
                        },
                      }}
                    />
                  )}
                />
              ) : (
                <Box
                  display='flex'
                  flexDirection='row'
                  onClick={() => setShowAutocomplete(true)}
                >
                  <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
                  <Body2
                    alignItems='center'
                    justifyContent='center'
                    display='flex'
                    sx={{
                      color: (theme: any) => theme.palette.primary.main,
                      cursor: 'pointer',
                    }}
                  >
                    {t('Add Service')}
                  </Body2>
                </Box>
              )}
            </TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>&nbsp;</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <Grid item mb={2}>
        <Body2
          fontSize={14}
          fontWeight={500}
          sx={{
            textAlign: 'end',
            mt: 2,
          }}
        >
          {t('Total Price')}: {t('AED')} {totalPrice}
        </Body2>
      </Grid>
    </TableContainer>
  );
};
