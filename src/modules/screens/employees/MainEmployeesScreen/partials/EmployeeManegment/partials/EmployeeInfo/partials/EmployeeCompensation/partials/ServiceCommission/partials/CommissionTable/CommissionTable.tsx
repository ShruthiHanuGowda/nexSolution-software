import { Dispatch, SetStateAction, useEffect, useState } from 'react';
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
import { useAtom, useSetAtom } from 'jotai';
import { globalErrorAtom } from 'store/jotai/globalAtom';
import { preventContextMenu } from '@fullcalendar/core/internal';
import { SetEmployeeServiceCommissionRequest } from 'apis/Employee/EmployeeApis';
import { employeeServiceComission } from '../../ServiceCommission';

export const CommissionTable = ({ tiers, currencyType,  setUpdate }: {
  tiers: {
    id?: string,
    commission: number,
    from: number,
    to: number,
  }[],
  currencyType: string,
  setUpdate: Dispatch<SetStateAction<boolean>>
}) => {
  const [data, setData] = useAtom(employeeServiceComission);
  const matches = useMediaQuery('(max-width:450px)');
  const [tier, setTier] = useState<{
    id?: string;
    commission: number;
    from: number;
    to: number;
}[]>([]);
  const setErrorMessage = useSetAtom(globalErrorAtom);
  const [fromPrice, setFromPrice] = useState<number | null>(null);
  const [toPrice, setToPrice] = useState<number | null>(null);
  const [percentage, setPercentage] = useState<number | null>(null);

  useEffect(() => {
    setTier(tiers);
  }, []);
  
  const handleDeleteTier = (id: string) => {
    let newTier= tier.filter((prev) => prev.id !== id);
    setTier(newTier);

    
    setData({
      ...data,
      sliding: {
        type: data.sliding?.type ?? 'zeroBased',
        tiers: newTier.map(t=>{ 
          delete t.id
          return t;
        })
      }
    });
    setUpdate(true);
  };
  const handleNewTier = () => {
    if (!fromPrice || !toPrice || !percentage) {
      return setErrorMessage('Fill in the blank fields');
    }

    let newTier =[
      ...tier,
      { id: (tier?.[tier.length - 1]?.id ?? '1') + '1', from: fromPrice ?? 0, to: toPrice ?? 0, commission: percentage ?? 0 }
    ];
    setTier(newTier);
    setFromPrice(null);
    setToPrice(null);
    setPercentage(null);


    
  
    setData({
      ...data,
      sliding: {
        type: data.sliding?.type ?? 'zeroBased',
        tiers: newTier.map(t=>{ 
          delete t.id
          return t;
        })
      }
    });
    setUpdate(true);
  }

  const handleUpdateCommission = (id: string, commission: number) => {

    let newTier=tier.map((prev) => {
      if (prev.id == id) {
        prev.commission = commission;
      }
      return prev;
    })
    setTier(newTier);

    
    setData({
      ...data,
      sliding: {
        type: data.sliding?.type ?? 'zeroBased',
        tiers: newTier.map(t=>{ 
          delete t.id
          return t;
        })
      }
    });
    setUpdate(true);
  }
  
  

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
              <TableRow key={info.id} sx={{ border: 'none' }}>
                <TableCell
                  sx={{
                    fontSize: { lg: 14, xs: 10 },
                    color: '#808080',
                    border: 'none',
                    padding: 0,
                  }}
                >
                  <Body2 fontSize={{ lg: 15, xs: 12 }}>{currencyType} {info.from} </Body2>
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: { lg: 14, xs: 10 },
                    color: '#808080',
                    border: 'none',
                  }}
                >
                  {currencyType} {info.to}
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
                      width: 'fit-content',
                    }}
                  >
                    <InputText

                      type='number'
                      inputProps={{
                        style: {
                          padding: '5px 0',
                          fontSize: matches ? '10px' : '15px',
                        },
                      }}
                      sx={{
                        ml: 2,
                        width: matches ? '40px' : '50px',
                        ackgroundColor: '#F0F0F0',

                        '& .MuiInputBase-input': {
                          '& .MuiInputBase-root input ': {
                            padding: 0,
                          },
                        },
                      }}
                      value={info.commission ?? 0}
                      onChange={(e) => handleUpdateCommission(info.id!, Number(e.target.value))}
                    />

                  </Body2>
                  <ButtonBase onClick={() => handleDeleteTier(info.id!)}>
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
                  required
                  type='number'
                  inputProps={{
                    style: {
                      padding: '20px 0',
                      fontSize: matches ? '10px' : '15px',
                    },
                  }}
                  sx={{
                    ml: 2,
                    width: matches ? '40px' : '100px',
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
                  value={fromPrice ?? ''}
                  onChange={(e) => setFromPrice(Number(e.target.value))}
                />
                <Box
                  ml={2}
                  mt={-2}
                  sx={{
                    backgroundColor: ' #808080',
                    width: matches ? 40 : 100,
                    height: '1px',
                  }}
                ></Box>
              </TableCell>
              <TableCell
                sx={{
                  fontSize: { lg: 14, xs: 10 },
                  color: '#808080',
                  border: 'none',
                  padding: 0,
                }}
              >
                <InputText
                  required
                  type='number'
                  inputProps={{
                    style: {
                      padding: '20px 0',
                      fontSize: matches ? '10px' : '15px',
                    },
                  }}
                  sx={{
                    ml: 2,
                    width: matches ? '40px' : '100px',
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
                  value={toPrice ?? ''}
                  onChange={(e) => setToPrice(Number(e.target.value))}
                />
                <Box
                  ml={2}
                  mt={-2}
                  sx={{
                    backgroundColor: ' #808080',
                    width: matches ? 40 : 100,
                    height: '1px',
                  }}
                ></Box>
              </TableCell>
              <TableCell
                sx={{
                  fontSize: { lg: 14, xs: 10 },
                  color: '#808080',
                  border: 'none',
                  padding: 0,
                }}
              >
                <Box>
                  <InputText
                    required
                    type='number'
                    inputProps={{
                      style: {
                        padding: '20px 0',
                        fontSize: matches ? '10px' : '15px',
                      },
                    }}
                    sx={{
                      ml: 2,
                      width: matches ? 40 : 100,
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
                    value={percentage ?? ''}
                    onChange={(e) => setPercentage(Number(e.target.value))}
                  />
                  <Box
                    ml={2}
                    mt={-2}
                    sx={{
                      borderBottom: '1px solid #808080',
                      width: matches ? 40 : 100,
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
        onClick={handleNewTier}
        text={'Add tier'}
      />
    </Grid>
  );
};
