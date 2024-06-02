import { useState } from 'react';
import { ListSubheader } from '@mui/material';

import {
  Body2,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import {
  List,
  ListItem,
  ListItemText,
} from '@flyksoft/design/components/importer';
import { AutoComplete } from '@flyksoft/design/components/inputs/AutoComplete/AutoComplete';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { MuiTextField } from '@flyksoft/design/theme/partials/components/inputs/MuiTextField/MuiTextField';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';

const options = [
  {
    category: 'Nails',
    subcategories: ['Manicure', 'Pedicure'],
  },
  {
    category: 'Skin Care',
    subcategories: ['Facial Treatment', 'Acne Treatment'],
  },
  {
    category: 'Hair Treatment',
    subcategories: ['Haircut', 'Coloring', 'Styling'],
  },
];

const optionsProduct = [
  {
    category: 'Cleanser',
    subcategories: ['Manicure', 'Pedicure'],
  },
  {
    category: 'Hair Care',
    subcategories: ['Treatment', 'Conditioner', 'Hair Mask'],
  },
];

type ServiceType = {
  id: number;
  serviceOptions: string[];
  addActivated: boolean;
};
export const TableManualPackage = () => {
  const [addServiceType, setAddServiceType] = useState(false);
  const [AddGroupActivated, setAddGroupActivated] = useState(false);
  const [services, setServices] = useState<ServiceType[]>([]);

  const handleOptionSelect = (id) => {
    setServices((prevState) => {
      return prevState.map((service) => {
        if (service.id === id) {
          return {
            ...service,
            serviceOptions: [...service.serviceOptions, 'Pedicure'],
          };
        } else {
          return service;
        }
      });
    });
  };

  const DeleteServiceOption = (id) => {
    setServices((prevState) => {
      return prevState.map((serv) => {
        if (serv.id === id) {
          let updatedArr: string[] = [];
          if (serv.serviceOptions.length > 1) {
            updatedArr = serv?.serviceOptions?.slice(0, -1);
          } else {
            updatedArr = [];
          }
          return {
            ...serv,
            serviceOptions: updatedArr,
          };
        } else {
          return serv;
        }
      });
    });
  };

  const ShowServiceOption = (service) => {
    if (service?.serviceOptions?.length > 1) {
      return (
        <>
          <Box sx={{ display: 'flex', flexDirection: 'row' }}>
            <Box mb={2}>
              Pedicure
              <TrashSvg
                style={{ width: 14, height: 14 }}
                onClick={() => DeleteServiceOption(service.id)}
              />
            </Box>
          </Box>
          {service?.serviceOptions?.slice(1)?.map(() => {
            return (
              <Box ml={2} sx={{ display: 'flex', flexDirection: 'row' }}>
                <Body2 sx={{ color: '#808080' }} mr={1}>
                  Or
                </Body2>
                <Box mb={2}>
                  Pedicure
                  <TrashSvg
                    style={{ width: 14, height: 14 }}
                    onClick={() => DeleteServiceOption(service.id)}
                  />
                </Box>
              </Box>
            );
          })}
        </>
      );
    } else if (service?.serviceOptions?.length === 1) {
      return (
        <Box mb={2}>
          Pedicure
          <TrashSvg
            style={{ width: 14, height: 14 }}
            onClick={() => DeleteServiceOption(service.id)}
          />
        </Box>
      );
    }
  };
  const handleServiceClick = (id) => {
    setAddServiceType(true);
    setServices((prevState) => {
      return prevState.map((ser) => {
        if (ser.id === id) {
          return {
            ...ser,
            addActivated: !ser.addActivated,
          };
        } else {
          return ser;
        }
      });
    });
  };
  const handleOptionClose = (id) => {
    setServices((prevState) => {
      return prevState.map((ser) => {
        if (ser.id === id) {
          return {
            ...ser,
            addActivated: !ser.addActivated,
          };
        } else {
          return ser;
        }
      });
    });
  };
  const handleProductClick = (id) => {
    setAddServiceType(false);
    setServices((prevState) => {
      return prevState.map((ser) => {
        if (ser.id === id) {
          return {
            ...ser,
            addActivated: !ser.addActivated,
          };
        } else {
          return ser;
        }
      });
    });
  };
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
            <TableCell>Service Group</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>Discount Price</TableCell>
            <TableCell>Qty</TableCell>
            <TableCell>Group Price</TableCell>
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
          {services?.map((service) => {
            return (
              <TableRow
                sx={{ cursor: 'pointer' }}
                key={'services row table manual packages'}
              >
                <TableCell scope='row'>
                  {ShowServiceOption(service)}
                  {!service?.addActivated ? (
                    <Box
                      display='flex'
                      sx={{ mt: 1, width: '300px' }}
                      flexDirection='column'
                    >
                      <Typography
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        variant='body2'
                      >
                        Add
                        <Button
                          sx={{ px: 0.5, m: 0 }}
                          onClick={() => handleServiceClick(service.id)}
                          color='primary'
                          fontSize={14}
                        >
                          service
                        </Button>
                        or
                        <Button
                          sx={{ px: 0.5, m: 0 }}
                          onClick={() => handleProductClick(service.id)}
                          color='primary'
                          fontSize={14}
                        >
                          product
                        </Button>
                        to group
                      </Typography>
                    </Box>
                  ) : (
                    <AutoComplete
                      id='search-input'
                      onChange={(value) => handleOptionSelect(service.id)}
                      onClose={(value) => handleOptionClose(service.id)}
                      options={!addServiceType ? optionsProduct : options}
                      getOptionLabel={(option) => option.category}
                      ListboxComponent={(props) => (
                        <List
                          {...props}
                          style={{ maxHeight: 300, overflow: 'auto' }}
                        />
                      )}
                      renderOption={(props, option) => (
                        <ListItem {...props}>
                          <ListItemText primary={option.category} />
                        </ListItem>
                      )}
                      renderInput={(params) => (
                        <MuiTextField {...params} label='Search' />
                      )}
                      renderGroup={(params) => [
                        <ListSubheader key={params.key} component='div'>
                          {params.group.category}
                        </ListSubheader>,
                        params.children,
                      ]}
                    />
                  )}
                </TableCell>
                <TableCell></TableCell>
                <TableCell>
                  <Box display='flex' sx={{ mt: 1 }} flexDirection='column'>
                    <Body2 fontSize={14} fontWeight={500}>
                      AED 00.00
                    </Body2>
                    <Body2 sx={{ color: '#808080' }}>Per service</Body2>
                  </Box>
                </TableCell>
                <TableCell>
                  <InputText
                    inputProps={{
                      style: {
                        padding: '.3rem',
                        height: '30px',
                      },
                    }}
                    sx={{ width: '50px' }}
                    value={1}
                  />
                </TableCell>
                <TableCell>
                  <InputText
                    inputProps={{
                      style: {
                        padding: '.3rem',
                        height: '30px',
                      },
                    }}
                    sx={{ width: '100px' }}
                    value={'AED 00.00'}
                  />
                </TableCell>
              </TableRow>
            );
          })}
          {!AddGroupActivated && (
            <TableRow
              sx={{ cursor: 'pointer' }}
              key={'add group activated table manual package'}
            >
              <TableCell scope='row'>
                <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
                  <AddSquare
                    style={{ cursor: 'pointer' }}
                    onClick={() =>
                      setServices((prevState) => [
                        ...prevState,
                        { id: services.length + 1, addActivated: false },
                      ])
                    }
                  />{' '}
                  <Body2
                    alignItems='center'
                    justifyContent='center'
                    display='flex'
                    sx={{
                      ml: 1,
                      color: (theme: any) => theme.palette.primary.main,
                      cursor: 'pointer',
                    }}
                    onClick={() =>
                      setServices((prevState) => [
                        ...prevState,
                        {
                          id: services.length + 1,
                          addActivated: false,
                          serviceOptions: [],
                        },
                      ])
                    }
                  >
                    Add Group
                  </Body2>
                </Box>
              </TableCell>
              <TableCell>&nbsp;</TableCell>
              <TableCell>&nbsp;</TableCell>
              <TableCell>&nbsp;</TableCell>
              <TableCell>&nbsp;</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
