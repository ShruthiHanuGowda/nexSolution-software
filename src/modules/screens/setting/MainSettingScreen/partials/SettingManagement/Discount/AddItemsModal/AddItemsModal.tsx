import { atom, useAtom } from 'jotai';
import React, { useEffect, useState } from 'react';
import { IService } from 'types/menuGroupTypes';

import {
  Body2,
  Box,
  Button,
  ButtonBase,
  Grid,
  InputText,
} from '@flyksoft/design';
import { CloseSvg, SearchSvg } from '@flyksoft/icons/svg';
import { SelectMultipleChoiceGrouped } from '@flyksoft/modules/Components/SelectMultipleChoiceGrouped/SelectMultipleChoiceGrouped';

import {
  productItemOptionSelected,
  serviceItemOptionSelected,
} from '../AddNewDiscountTablePage/DiscountTablePage/DiscountTablePage';

interface IAddItemModalProps {
  onClose: () => void;
  title: string;
  options: any;
  type: string;
}
export const searchDiscountAtom = atom('')
export const AddItemModal: React.FC<IAddItemModalProps> = (props) => {
  const [optionsSelected, setOptionSelected] = useState([]);
  const [itemOptions, setItemOptions] = useState([]);
  const [serviceItems, setServiceItems] = useAtom(serviceItemOptionSelected);
  const [productItems, setProductItems] = useAtom(productItemOptionSelected);
  const [query, setQuery] = useAtom(searchDiscountAtom);
  // const { isLoading, data } = useGetAllServicesQuery(query);
  console.log('itemOptions', itemOptions)
  useEffect(() => {
    if (props.type === 'products') {
      if (props?.options?.length) {
        const groupedItems = Object.entries(
          props?.options?.reduce((acc, item) => {
            const key = item.category;
            if (!acc[key]) {
              acc[key] = {
                name: key,
                subs: [],
              };
            }
            acc[key].subs.push(item);
            return acc;
          }, {})
        ).map(([key, value], index) => ({
          id: index + 1,
          name: value.name,
          subs: value.subs,
          show: false,
        }));
        setItemOptions(groupedItems);
      }
    } else {
      setItemOptions(
        props?.options?.map((srv) => ({
          ...srv,
          show: false,
          subs: srv.services,
        }))
      );
    }
  }, [props?.options]);

  const handleFirstGroupChange = (service: IService) => {
    setOptionSelected((prevState) => {
      if (prevState.some((serv) => serv.id === service.id)) {
        return prevState.filter((item) => item.id !== service.id);
      } else {
        return [...prevState, service];
      }
    });
  };

  const handleSelectAllOptions = () => {
    setItemOptions(props.options)
  };

  const handleDeSelectAllOptions = () => { };

  const showGroupHandler = (id: string) => {
    setItemOptions((prevState) => {
      return prevState.map((srv) => {
        if (srv.id === id) {
          return { ...srv, show: !srv.show };
        } else return srv;
      });
    });
  };

  const handleAddItemToTable = () => {
    if (props.type === 'service') {
      setServiceItems((prevState) => {
        return [
          ...prevState,
          {
            id: prevState.length + 1,
            services: optionsSelected,
            visits: 1,
            discounts: 1,
          },
        ];
      });
    } else {
      setProductItems((prevState) => {
        return [
          ...prevState,
          {
            id: prevState.length + 1,
            products: optionsSelected,
            visits: 1,
            discounts: 1,
          },
        ];
      });
    }
    props.onClose();
  };

  return (
    <Box
      sx={{
        position: 'absolute' as const,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 670,
        backgroundColor: '#101010CC',
        bgcolor: 'background.paper',
        borderRadius: (theme) => theme.spacing(3.5),
        boxShadow: 24,
        p: 4,
        pb: 10,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        maxHeight: 700,
        overflowY: 'scroll',
      }}
    >
      <Grid
        sx={{ width: '400px' }}
        container
        direction='column'
        alignItems={'center'}
      >
        <ButtonBase
          sx={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
          }}
          onClick={() => props.onClose()}
        >
          <CloseSvg />
        </ButtonBase>
        <Grid item lg={12} mt={2}>
          <Body2 sx={{ textAlign: 'center' }} fontSize={600} fontSize={28}>
            {props.title}
          </Body2>
        </Grid>
        <Grid lg={12} sx={{ width: '100%' }} item mt={4}>
          <InputText
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            size='tiny'
            sx={{
              width: '100%',
              '& .MuiInputBase-root': {
                borderRadius: (theme) => theme.spacing(1.9),
                backgroundColor: (theme) => theme.palette.background.paper,
                boxShadow: (theme) => theme.shadows[11],
                '& input ': {
                  padding: '8px 16px',
                },
              },
            }}
            placeholder={
              props.type === 'service'
                ? 'Search by Service'
                : 'Search by Product'
            }
            InputProps={{
              endAdornment: <SearchSvg />,
            }}
          />
        </Grid>
        <Grid
          lg={12}
          mt={2}
          item
          sx={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <Body2 sx={{ color: '#808080' }} fontSize={16} fontWeight={600}>
            {props.type === 'service' ? 'Service Category' : 'Product Category'}
          </Body2>
          <Body2 sx={{ color: '#5546A0', borderBottom: '1px solid #5546A0' }}>Create Group</Body2>
        </Grid>
        <Grid
          lg={12}
          mt={2}
          sx={{
            width: '100%',
            border: 'none',
            '& .MuiInputBase-root': {
              border: 'none',
            },
          }}
          item
        >
          <SelectMultipleChoiceGrouped
            options={itemOptions}
            onChange={(option: any) => handleFirstGroupChange(option)}
            selected={optionsSelected}
            selectAll={() => handleSelectAllOptions()}
            deSelectAll={() => handleDeSelectAllOptions()}
            showGroupHandler={(id: string) => {
              showGroupHandler(id);
            }}
            type={props.type}
          />
        </Grid>
        <Box
          mt={8}
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-around',
            gap: 2,
          }}
        >
          <Button
            sx={{ px: 8 }}
            variant='outlined'
            onClick={() => props.onClose()}
          >
            Cancel
          </Button>
          <Button
            sx={{ px: 8 }}
            variant='contained'
            onClick={() => handleAddItemToTable()}
          >
            Add
          </Button>
        </Box>
      </Grid>
    </Box>
  );
};
