import { Dispatch, SetStateAction, useRef, useState } from 'react';
import { IOption, IService } from 'types/menuGroupTypes';
import { GroupMember } from 'types/PackageSetup/GroupMember';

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
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';
import { MenuMultipleChoiceGrouped } from '@flyksoft/modules/Components/MenuMultipleChoiceGrouped/MenuMultipleChoiceGrouped';
import { MenuMultipleChoiceUnGrouped } from '@flyksoft/modules/Components/MenuMultipleChoiceUnGrouped/MenuMultipleChoiceUnGrouped';
interface ITablePackage {
  menueservices: any;
  menueproducts: any;
  groupMembers: GroupMember[];
  setGroupMembers: Dispatch<SetStateAction<GroupMember[]>>;
}

export const TablePackage: React.FC<ITablePackage> = ({
  menueservices,
  menueproducts,
  groupMembers,
  setGroupMembers,
}) => {
  const boxRef = useRef(null);
  const [withServiceSelected, setWithServiceSelected] = useState<IOption[]>([]);
  const [withProductSelected, setWithProductSelected] = useState([]);

  console.log('menuservices: ', menueservices);
  console.log('menueproducts: ', menueproducts);
  console.log('groupMembers: ', groupMembers);

  const handleServiceChange = (value: IOption, serviceMemberId: string) => {
    setWithServiceSelected((prevState) => {
      if (prevState.some((serv) => serv.id === value.id)) {
        return prevState.filter((item) => item.id !== value.id);
      } else {
        return [...prevState, value];
      }
    });
    setGroupMembers((prevState) => {
      return prevState?.map((servMem) => {
        if (servMem.id === serviceMemberId) {
          let toBeSettedOption = [];
          if (servMem.serviceGroups.some((serv) => serv.id === value.id)) {
            toBeSettedOption = servMem.serviceGroups.filter(
              (item) => item.id !== value.id
            );
          } else {
            toBeSettedOption = [...servMem.serviceGroups, value];
          }
          return { ...servMem, serviceGroups: toBeSettedOption };
        } else {
          return servMem;
        }
      });
    });
  };

  const handleProductChange = (value: IOption, serviceMemberId: string) => {
    setWithProductSelected((prevState) => {
      if (prevState.some((serv) => serv.id === value.id)) {
        return prevState.filter((item) => item.id !== value.id);
      } else {
        return [...prevState, value];
      }
    });
    setGroupMembers((prevState) => {
      return prevState?.map((servMem) => {
        if (servMem.id === serviceMemberId) {
          let toBeSettedOption = [];
          if (servMem.serviceGroups.some((serv) => serv.id === value.id)) {
            toBeSettedOption = servMem.serviceGroups.filter(
              (item) => item.id !== value.id
            );
          } else {
            toBeSettedOption = [...servMem.serviceGroups, value];
          }
          return { ...servMem, productGroups: toBeSettedOption };
        } else {
          return servMem;
        }
      });
    });
  };

  const DeleteServiceOption = (serviceId: string, serviceGroupId: string) => {
    setGroupMembers((prevState) => {
      return prevState.map((srv) => {
        if (srv.id === serviceId) {
          const updatedServiceGroups = srv.serviceGroups.filter(
            (srvGrp) => srvGrp.id != serviceGroupId
          );
          const NewSrv = { ...srv, serviceGroups: updatedServiceGroups };
          return NewSrv;
        } else return srv;
      });
    });
  };

  const handleServiceClick = (id) => {
    setGroupMembers((prevState) => {
      return prevState.map((ser) => {
        if (ser.id === id) {
          return {
            ...ser,
            addServiceActivated: !ser.addServiceActivated,
          };
        } else {
          return ser;
        }
      });
    });
  };

  const handleServiceAddDeActivated = (id: string) => {
    setGroupMembers((prevState) => {
      return prevState.map((ser) => {
        if (ser.id === id) {
          return {
            ...ser,
            addServiceActivated: !ser.addServiceActivated,
          };
        } else {
          return ser;
        }
      });
    });
    setWithServiceSelected([]);
  };

  const handleProductClick = (id) => {
    setGroupMembers((prevState) => {
      return prevState.map((ser) => {
        if (ser.id === id) {
          return {
            ...ser,
            addProductActivated: !ser.addProductActivated,
          };
        } else {
          return ser;
        }
      });
    });
  };

  const handleProductAddDeActivated = (id: string) => {
    setGroupMembers((prevState) => {
      return prevState.map((ser) => {
        if (ser.id === id) {
          return {
            ...ser,
            addProductActivated: !ser.addProductActivated,
          };
        } else {
          return ser;
        }
      });
    });
    setWithServiceSelected([]);
  };

  const handleServiceQtyChange = (value: number, id: string) => {
    setGroupMembers((prevState) => {
      return prevState.map((service) => {
        if (service.id === id) {
          return {
            ...service,
            qty: value,
          };
        } else {
          return service;
        }
      });
    });
  };

  const handleServiceGroupPriceChange = (value: number, id: string) => {
    setGroupMembers((prevState) => {
      return prevState.map((service) => {
        if (service.id === id) {
          return {
            ...service,
            groupPrice: value,
          };
        } else {
          return service;
        }
      });
    });
  };

  const ShowServiceOption = (service: GroupMember) => {
    if (service?.serviceGroups?.length > 1) {
      return (
        <>
          <Box sx={{ display: 'flex', flexDirection: 'row' }}>
            <Box mb={2}>
              {service?.serviceGroups[0]?.name}
              <TrashSvg
                style={{ width: 14, height: 14 }}
                onClick={() =>
                  DeleteServiceOption(service.id, service?.serviceGroups[0]?.id)
                }
              />
            </Box>
          </Box>
          {service?.serviceGroups?.slice(1)?.map((group: IService) => {
            return (
              <Box ml={2} sx={{ display: 'flex', flexDirection: 'row' }}>
                <Body2 sx={{ color: '#808080' }} mr={1}>
                  Or
                </Body2>
                <Box mb={2}>
                  {group.name}
                  <TrashSvg
                    style={{ width: 14, height: 14 }}
                    onClick={() => DeleteServiceOption(service.id, group.id)}
                  />
                </Box>
              </Box>
            );
          })}
        </>
      );
    } else if (service?.serviceGroups?.length === 1) {
      return (
        <Box mb={2}>
          {service?.serviceGroups[0]?.name}
          <TrashSvg
            style={{ width: 14, height: 14 }}
            onClick={() =>
              DeleteServiceOption(service.id, service?.serviceGroups[0].id)
            }
          />
        </Box>
      );
    }
  };
  const ShowProductOption = (service: GroupMember) => {
    if (service?.productGroups?.length > 1) {
      return (
        <>
          <Box sx={{ display: 'flex', flexDirection: 'row' }}>
            <Box mb={2}>
              {service?.productGroups[0]?.name}
              <TrashSvg
                style={{ width: 14, height: 14 }}
                onClick={() =>
                  DeleteServiceOption(service.id, service?.productGroups[0]?.id)
                }
              />
            </Box>
          </Box>
          {service?.productGroups?.slice(1)?.map((group: any) => {
            return (
              <Box ml={2} sx={{ display: 'flex', flexDirection: 'row' }}>
                <Body2 sx={{ color: '#808080' }} mr={1}>
                  Or
                </Body2>
                <Box mb={2}>
                  {group.name}
                  <TrashSvg
                    style={{ width: 14, height: 14 }}
                    onClick={() => DeleteServiceOption(service.id, group.id)}
                  />
                </Box>
              </Box>
            );
          })}
        </>
      );
    } else if (service?.serviceGroups?.length === 1) {
      return (
        <Box mb={2}>
          {service?.serviceGroups[0]?.name}
          <TrashSvg
            style={{ width: 14, height: 14 }}
            onClick={() =>
              DeleteServiceOption(service.id, service?.serviceGroups[0].id)
            }
          />
        </Box>
      );
    }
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
          {groupMembers?.map((service) => {
            return (
              <TableRow ref={boxRef} sx={{ cursor: 'pointer' }} key={'idmy2'}>
                <TableCell scope='row'>
                  {ShowServiceOption(service)}
                  {ShowProductOption(service)}
                  {!service?.addServiceActivated ? (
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
                        >
                          service
                        </Button>
                        or
                        <Button
                          sx={{ px: 0.5, m: 0 }}
                          onClick={() => handleProductClick(service.id)}
                          color='primary'
                        >
                          product
                        </Button>
                        to group
                      </Typography>
                    </Box>
                  ) : (
                    <MenuMultipleChoiceGrouped
                      id='menu multipel addpackage section'
                      handleClose={() =>
                        handleServiceAddDeActivated(service.id)
                      }
                      boxRef={boxRef}
                      handleChange={(val: IOption) =>
                        handleServiceChange(val, service.id)
                      }
                      selected={withServiceSelected}
                      options={menueservices?.results}
                    />
                  )}
                  {!service?.addProductActivated ? (
                    <></>
                  ) : (
                    <MenuMultipleChoiceUnGrouped
                      id='menu multiple ungrouped add package section'
                      handleClose={() =>
                        handleProductAddDeActivated(service.id)
                      }
                      boxRef={boxRef}
                      handleChange={(val: any) =>
                        handleProductChange(val, service.id)
                      }
                      selected={withProductSelected}
                      options={menueproducts?.results}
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
                    type='number'
                    onChange={(e) =>
                      handleServiceQtyChange(
                        parseInt(e.target.value),
                        service.id
                      )
                    }
                    sx={{ width: '50px' }}
                    value={service.qty || 0}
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
                    type='number'
                    value={service.groupPrice || 0}
                    onChange={(e) =>
                      handleServiceGroupPriceChange(
                        parseInt(e.target.value),
                        service.id
                      )
                    }
                  />
                </TableCell>
              </TableRow>
            );
          })}
          <TableRow sx={{ cursor: 'pointer' }} key={'idmy2'}>
            <TableCell scope='row'>
              <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
                <AddSquare
                  style={{ cursor: 'pointer' }}
                  onClick={() =>
                    setGroupMembers((prevState) => [
                      ...prevState,
                      { id: groupMembers.length + 1, addActivated: false },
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
                    setGroupMembers((prevState) => [
                      ...prevState,
                      {
                        id: groupMembers.length + 1,
                        addServiceActivated: false,
                        addProductActivated: false,
                        serviceGroups: [],
                        qty: 0,
                        groupPrice: 0,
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
        </TableBody>
      </Table>
    </TableContainer>
  );
};
