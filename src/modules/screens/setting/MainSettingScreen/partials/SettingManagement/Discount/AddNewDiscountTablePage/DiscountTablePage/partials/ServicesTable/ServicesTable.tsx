import { useNavigate } from 'react-router-dom';
import { TextField } from '@mui/material';
import { useAtom } from 'jotai';
import { IOption } from 'types/menuGroupTypes';
import { IDiscountItemService } from 'types/Setting/Discount/Discount';

import {
  Body2,
  ButtonBase,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { DeleteSvg } from '@flyksoft/icons/svg';

import { serviceItemOptionSelected } from '../../DiscountTablePage';
interface ItemOptionsSelected {
  items: IOption[];
  discounts: number;
  visits: number;
  id: string;
}

interface IServiceTableProps {
  serviceItemOptionSelected: ItemOptionsSelected[];
}

export const ServiceTable: React.FC<IServiceTableProps> = (props) => {
  const navigate = useNavigate();
  const [serviceItems, setServiceItems] = useAtom<IDiscountItemService[]>(
    serviceItemOptionSelected
  );

  const handleDiscountChange = (id: string | number, discount: number) => {
    setServiceItems((prevState) => {
      return prevState.map((service) => {
        if (service.id === id) {
          return {
            ...service,
            discounts: discount,
          };
        } else return service;
      });
    });
  };

  const handleVisitChange = (id: string | number, visits: number) => {
    setServiceItems((prevState) => {
      return prevState.map((service) => {
        if (service.id === id) {
          return {
            ...service,
            visits: visits,
          };
        } else return service;
      });
    });
  };

  const handleDeleteService = (id: string | number) => {
    setServiceItems((prevState) => {
      return prevState.filter((service) => {
        return service.id !== id;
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
          }}
        >
          <TableRow>
            <TableCell>Services</TableCell>
            <TableCell>Discounts</TableCell>
            <TableCell>Visits</TableCell>
            <TableCell>&nbsp;</TableCell>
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
          {props?.serviceItemOptionSelected.map((service, index) => (
            <TableRow
              sx={{
                cursor: 'pointer',
                '& td': {
                  fontWeight: '600',
                },
              }}
              key={service?.id || index}
            >
              <TableCell scope='row'>
                {service?.services?.map((srv) => {
                  return <Body2>{srv?.name}</Body2>;
                })}
              </TableCell>
              <TableCell>
                {' '}
                <TextField
                  type='number'
                  sx={{
                    '&.MuiTextField-root': { width: '6rem' },
                    '& input': {
                      padding: '0rem !important',
                      paddingTop: '.5rem !important',
                    },
                  }}
                  onChange={(e) =>
                    handleDiscountChange(service.id, parseInt(e.target.value))
                  }
                  value={service.discounts}
                />{' '}
              </TableCell>
              <TableCell>
                {' '}
                <TextField
                  type='number'
                  sx={{
                    '&.MuiTextField-root': { width: '6rem' },
                    '& input': {
                      padding: '0rem !important',
                      paddingTop: '.5rem !important',
                    },
                  }}
                  onChange={(e) =>
                    handleVisitChange(service.id, parseInt(e.target.value))
                  }
                  value={service.visits}
                />{' '}
              </TableCell>
              <TableCell>
                <ButtonBase
                  onClick={(event) => {
                    event.stopPropagation();
                    handleDeleteService(service.id);
                  }}
                >
                  <DeleteSvg />
                </ButtonBase>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
