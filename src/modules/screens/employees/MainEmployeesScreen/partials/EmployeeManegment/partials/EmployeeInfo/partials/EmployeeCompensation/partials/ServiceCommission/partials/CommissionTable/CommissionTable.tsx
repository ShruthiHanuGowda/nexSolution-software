import { useState } from 'react';
import {
  Box,
  ButtonBase,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

import { Body2, InputText } from '@flyksoft/design/components';
import { AddSquare, DeleteSvg } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';

export const CommissionTable = () => {
  const matches = useMediaQuery('(max-width:450px)');
  const [tier, setTier] = useState([
    { id: 1, from: 'AED 00.00', to: 'AED 49.99', commission: '10%' },
  ]);
  const [fromPrice, setFromPrice] = useState('');
  const [percentage, setPercentage] = useState('');
  const handleDeleteTier = (id: number) => {
    setTier((prevState) => prevState.filter((prev) => prev.id !== id));
  };
  return (
    <Grid>
      <TableContainer
        component={Paper}
        sx={{ marginBottom: matches ? '1rem' : '' }}
      >
        <Table size={matches ? 'small' : 'medium'} sx={{ border: 'none' }}>
          <TableHead>
            <TableRow sx={{ borderBottom: '1px solid  #808080' }}>
              <TableCell
                sx={{
                  fontWeight: 600,
                  fontSize: { lg: 15, xs: 12 },
                  border: 'none',
                  color: '#808080',
                }}
              >
                From
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  fontSize: { lg: 15, xs: 12 },
                  border: 'none',
                  color: '#808080',
                }}
              >
                To
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  fontSize: { lg: 15, xs: 12 },
                  border: 'none',
                  color: '#808080',
                }}
              >
                Commission%
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tier?.map((info) => (
              <TableRow sx={{ border: 'none' }}>
                <TableCell
                  sx={{
                    fontSize: { lg: 14, xs: 10 },
                    color: '#808080',
                    border: 'none',
                    padding: 0,
                  }}
                >
                  <Body2 fontSize={{ lg: 15, xs: 12 }}>AED 50.00</Body2>
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: { lg: 14, xs: 10 },
                    color: '#808080',
                    border: 'none',
                  }}
                >
                  AED 49.99
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: { lg: 14, xs: 10 },
                    color: '#808080',
                    border: 'none',
                    padding: 0,
                    display: 'flex',
                    paddingTop: 3,
                    marginLeft: '2rem',
                  }}
                >
                  <Body2
                    sx={{
                      borderBottom: '1px solid #808080',
                      width: 'fit-content',
                    }}
                  >
                    10%
                  </Body2>
                  <ButtonBase onClick={() => handleDeleteTier(info.id)}>
                    <DeleteSvg
                      style={{
                        width: !matches ? '25px' : '15px',
                        height: !matches ? '25px' : '15px',
                        marginLeft: '10px',
                      }}
                    />
                  </ButtonBase>
                </TableCell>
              </TableRow>
            ))}
            <TableRow sx={{ border: 'none' }}>
              <TableCell
                sx={{
                  fontSize: { lg: 14, xs: 10 },
                  color: '#808080',
                  border: 'none',
                  padding: 0,
                }}
              >
                <InputText
                  type='number'
                  inputProps={{
                    style: {
                      padding: '20px 0',
                      fontSize: matches ? '10px' : '15px',
                    },
                  }}
                  sx={{
                    width: matches ? '40px' : '130px',
                    ackgroundColor: '#F0F0F0',
                    '& .MuiInputBase-root': { border: 'none' },
                    '& .MuiInputBase-root:focus-within': { border: 'none' },
                    '& .MuiInputBase-root:hover': { border: 'none' },
                    '& .MuiInputBase-input': {
                      '& .MuiInputBase-root input ': {
                        padding: 0,
                      },
                    },
                  }}
                  placeholder='e.g. AED 100.00'
                  value={fromPrice}
                  onChange={(e) => setFromPrice(e.target.value)}
                />
                <Box
                  ml={1}
                  mt={-2}
                  sx={{
                    backgroundColor: ' #808080',
                    width: matches ? 40 : 120,
                    height: '1px',
                  }}
                ></Box>
              </TableCell>
              <TableCell
                sx={{
                  fontSize: { lg: 14, xs: 10 },
                  color: '#808080',
                  border: 'none',
                }}
              >
                AED 49.99
              </TableCell>
              <TableCell
                sx={{
                  fontSize: { lg: 14, xs: 10 },
                  color: '#808080',
                  border: 'none',
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Box>
                  <InputText
                    type='number'
                    inputProps={{
                      style: {
                        padding: '20px 20px',
                        fontSize: matches ? '10px' : '15px',
                      },
                    }}
                    sx={{
                      ackgroundColor: '#F0F0F0',
                      fontSize: '10px',
                      '& .MuiInputBase-root': {
                        border: 'none',
                        padding: '0rem  ',
                      },
                      '& .MuiInputBase-root:focus-within': { border: 'none' },
                      '& .MuiInputBase-root:hover': { border: 'none' },
                    }}
                    placeholder='e.g 10%'
                    value={percentage}
                    onChange={(e) => setPercentage(e.target.value)}
                  />
                  <Box
                    ml={2}
                    mt={-2}
                    sx={{
                      borderBottom: '1px solid #808080',
                      width: 60,
                      height: '1px',
                    }}
                  ></Box>
                </Box>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <ClickText
        ClickIcon={
          <AddSquare
            style={{
              width: !matches ? '25px' : '15px',
              height: !matches ? '25px' : '15px',
            }}
          />
        }
        onClick={() =>
          setTier([
            ...tier,
            {
              id: tier.length + 1,
              from: 'AED 100.00',
              to: 'AED 99.99',
              commission: '15%',
            },
          ])
        }
        text={'Add tier'}
      />
    </Grid>
  );
};
