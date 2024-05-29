import { useNavigate } from 'react-router-dom';
import { TextField } from '@mui/material';
import { useAtom } from 'jotai';
import { IOption } from 'types/menuGroupTypes';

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
  const [serviceItems, setServiceItems] = useAtom(serviceItemOptionSelected);

  const handleDiscountChange = (id: string | number) => {
    // setServiceItems((prevState) => {
    //  return prevState.map(())
    // })
  };

  const handleVisitChange = (id: string | number) => {};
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
                {service?.items?.map((srv) => {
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
                />{' '}
              </TableCell>
              <TableCell onClick={(event) => event.stopPropagation()}>
                <ButtonBase>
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
