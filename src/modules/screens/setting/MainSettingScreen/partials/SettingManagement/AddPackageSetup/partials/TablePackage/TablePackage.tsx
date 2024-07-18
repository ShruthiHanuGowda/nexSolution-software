import { Dispatch, SetStateAction, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TPaginatedAPIResult } from 'types/common';
import { IOption, IService } from 'types/menuGroupTypes';
import { GroupMember } from 'types/PackageSetup/GroupMember';
import { ProductMember } from 'types/PackageSetup/ProductMember';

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
  menueservices: TPaginatedAPIResult<IOption>;
  menueproducts: TPaginatedAPIResult<ProductMember>;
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
  const { t } = useTranslation();
  const [withServiceSelected, setWithServiceSelected] = useState<IOption[]>([]);
  const [withProductSelected, setWithProductSelected] = useState<
    ProductMember[]
  >([]);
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
  const handleProductChange = (
    value: ProductMember,
    serviceMemberId: string
  ) => {
    setWithProductSelected((prevState) => {
      if (prevState.some((prd) => prd.id === value.id)) {
        return prevState.filter((item) => item.id !== value.id);
      } else {
        return [...prevState, value];
      }
    });
    setGroupMembers((prevState) => {
      return prevState?.map((grp) => {
        if (grp.id === serviceMemberId) {
          let toBeSettedOption = [];
          if (grp.productGroups.some((serv) => serv.id === value.id)) {
            toBeSettedOption = grp.productGroups.filter(
              (item) => item.id !== value.id
            );
          } else {
            toBeSettedOption = [...grp.productGroups, value];
          }
          return { ...grp, productGroups: toBeSettedOption };
        } else {
          return grp;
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

  const handleServiceClick = (groupId: string, serviceGroup: IOption[]) => {
    setGroupMembers((prevState) => {
      return prevState.map((grp) => {
        if (grp.id === groupId) {
          return {
            ...grp,
            addServiceActivated: !grp.addServiceActivated,
          };
        } else {
          return grp;
        }
      });
    });
    setWithServiceSelected(serviceGroup);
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

  const handleProductClick = (groupId: string, productGroup: ProductMember) => {
    setGroupMembers((prevState) => {
      return prevState.map((grp) => {
        if (grp.id === groupId) {
          return {
            ...grp,
            addProductActivated: !grp.addProductActivated,
          };
        } else {
          return grp;
        }
      });
    });
    setWithProductSelected(productGroup);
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
    setWithProductSelected([]);
  };

  const handleServiceQtyChange = (value: number, id: string) => {
    console.log('id***: ', id);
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
    } else if (service?.productGroups?.length === 1) {
      return (
        <Box mb={2}>
          {service?.productGroups[0]?.name}
          <TrashSvg
            style={{ width: 14, height: 14 }}
            onClick={() =>
              DeleteServiceOption(service.id, service?.productGroups[0].id)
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
            <TableCell>{t('Service Group')}</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>{t('Price')}</TableCell>
            <TableCell>{t('Visit')}</TableCell>
            <TableCell>{t('Group Price')}</TableCell>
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
          {groupMembers?.map((group) => {
            return (
              <TableRow ref={boxRef} sx={{ cursor: 'pointer' }} key={group.id}>
                <TableCell scope='row'>
                  {ShowServiceOption(group)}
                  {ShowProductOption(group)}
                  {!group?.addServiceActivated ? (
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
                        {t('Add')}
                        <Button
                          sx={{ px: 0.5, m: 0 }}
                          onClick={() =>
                            handleServiceClick(group.id, group.serviceGroups)
                          }
                          color='primary'
                        >
                          {t('service')}
                        </Button>
                        or
                        <Button
                          sx={{ px: 0.5, m: 0 }}
                          onClick={() =>
                            handleProductClick(group.id, group.productGroups)
                          }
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
                      handleClose={() => handleServiceAddDeActivated(group.id)}
                      boxRef={boxRef}
                      handleChange={(val: IOption) =>
                        handleServiceChange(val, group.id)
                      }
                      selected={withServiceSelected}
                      options={menueservices?.results}
                    />
                  )}
                  {!group?.addProductActivated ? (
                    <></>
                  ) : (
                    <MenuMultipleChoiceUnGrouped
                      id='menu multiple ungrouped add package section'
                      handleClose={() => handleProductAddDeActivated(group.id)}
                      boxRef={boxRef}
                      handleChange={(val: ProductMember) =>
                        handleProductChange(val, group.id)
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
                      {t('AED')}
                      {Number(group?.groupPrice / group?.qty).toFixed(2)}
                    </Body2>
                    <Body2 sx={{ color: '#808080' }}>{t('Per service')}</Body2>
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
                      handleServiceQtyChange(parseInt(e.target.value), group.id)
                    }
                    sx={{ width: '50px' }}
                    value={group.qty || 0}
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
                    value={group.groupPrice || 0}
                    onChange={(e) =>
                      handleServiceGroupPriceChange(
                        parseInt(e.target.value),
                        group.id
                      )
                    }
                  />
                </TableCell>
              </TableRow>
            );
          })}
          <TableRow sx={{ cursor: 'pointer' }} key={'table row package row'}>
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
                        productGroups: [],
                        qty: 1,
                        groupPrice: 1,
                      },
                    ])
                  }
                >
                  {t('Add Group')}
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
