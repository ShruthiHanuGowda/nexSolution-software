import { Body2, InputText } from '@flyksoft/design/components';
import { AddSquare, DeleteSvg } from '@flyksoft/icons/svg';
import {
  Box,
  Button,
  ButtonBase,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useAtom, useSetAtom } from 'jotai';
import { Dispatch, SetStateAction, useCallback, useEffect, useState } from 'react';
import { globalErrorAtom } from 'store/jotai/globalAtom';
import { employeeServiceComission } from '../../ServiceCommission';


export const CommissionTable = ({ tiers, currencyType, setUpdate }: {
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
    commission: number;
    from: number;
    to: number;
  }[]>([]);
  const setErrorMessage = useSetAtom(globalErrorAtom);
  const [fromPrice, setFromPrice] = useState<number | null>(null);
  const [toPrice, setToPrice] = useState<number | null>(null);
  const [percentage, setPercentage] = useState<number | null>(null);
  const [showNewTier, setShowNewTier] = useState<boolean>(false);

  useEffect(() => {
    setTier(tiers);
  }, []);

  const handleDeleteTier = (id: number) => {
    let newTier = tier.filter((prev, index) => index !== id);
    setTier(newTier);

    setData({
      ...data,
      sliding: {
        type: data.sliding?.type ?? 'zeroBased',
        tiers: newTier
      }
    });
    setUpdate(true);
  };

  const handleSaveTier = useCallback(() => {
    if (!fromPrice || !toPrice) {
      setErrorMessage('You must fill range price')
      return
    }
    let newTier = [
      ...tier,
      { from: fromPrice || 0, to: toPrice || 0, commission: percentage || 0 }
    ];
    setTier(newTier);
    setFromPrice(null);
    setToPrice(null);
    setPercentage(null);
    setData({
      ...data,
      sliding: {
        type: data.sliding?.type || 'zeroBased',
        tiers: newTier
      }
    });
    setUpdate(true);
    setShowNewTier(false)
  }, [fromPrice, percentage, toPrice])


  const handleUpdateCommission = (id: number, commission: number) => {
    let newTier = tier.map((prev, index) => {
      if (index == id) {
        prev.commission = commission;
      }
      return prev;
    })
    setTier(newTier);

    setData({
      ...data,
      sliding: {
        type: data.sliding?.type ?? 'zeroBased',
        tiers: newTier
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
              <TableCell
                sx={{
                  fontWeight: 600,
                  fontSize: { lg: 15, xs: 12 },
                  border: 'none',
                  color: '#808080',
                }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tier?.map((info, i) => (
              <TableRow key={i} sx={{ border: 'none', }}>
                <TableCell
                  sx={{
                    fontSize: { lg: 14, xs: 10 },
                    color: '#808080',
                    border: 'none',
                    padding: '0 16px',
                    position: 'relative',
                    minWidth: '120px'
                  }}
                >
                  <Body2 fontSize={{ lg: 15, xs: 12, position: 'absolute' }}>{currencyType} {info.from} </Body2>
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: { lg: 14, xs: 10 },
                    color: '#808080',
                    border: 'none',
                    padding: '0 16px',
                    position: 'relative',
                    minWidth: '120px'
                    // display: 'flex'
                  }}
                >
                  <Body2 fontSize={{ lg: 15, xs: 12, position: 'absolute' }}>{currencyType} {info.to}</Body2>

                </TableCell>
                <TableCell
                  sx={{
                    fontSize: { lg: 14, xs: 10 },
                    color: '#808080',
                    border: 'none',
                    padding: 0,
                    paddingTop: 3,
                    // marginLeft: '2rem',
                    display: 'flex',
                    // justifyContent: 'space-around',
                    alignItems: 'end'
                  }}
                >
                  <Body2
                    component={'div'}
                    sx={{
                      width: 'fit-content',
                      display: 'flex',
                      justifyContent: 'space-around',
                      alignItems: 'end',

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
                      onChange={(e) => handleUpdateCommission(i, Number(e.target.value))}
                    />

                  </Body2>

                </TableCell>
                <TableCell
                  sx={{
                    fontSize: { lg: 14, xs: 10 },
                    color: '#808080',
                    border: 'none',
                    position: 'relative'
                  }}
                >
                  <ButtonBase style={{

                    position: 'absolute',
                    right: '50%'
                  }} onClick={() => handleDeleteTier(i)}>
                    <DeleteSvg
                      style={{
                        width: !matches ? '25px' : '15px',
                        height: !matches ? '25px' : '15px',

                      }}
                    />
                  </ButtonBase>
                </TableCell>
              </TableRow>
            ))}
            {showNewTier && <TableRow sx={{ border: 'none' }}>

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
                  display: 'flex',
                  alignItems: 'end'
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
              <TableCell
                sx={{
                  fontSize: { lg: 14, xs: 10 },
                  color: '#808080',
                  border: 'none',
                  padding: 0,
                  position: 'relative'
                }}
              >
                <ButtonBase
                  style={{
                    position: 'absolute',
                    right: '48%'
                  }}
                  onClick={handleSaveTier}>
                  <AddSquare
                    style={{
                      width: !matches ? '25px' : '15px',
                      height: !matches ? '25px' : '15px',

                    }}
                  />
                </ButtonBase>
              </TableCell>

            </TableRow>}
          </TableBody>
        </Table>
      </TableContainer>
      <Button
        sx={{ width: '155px' }}
        variant='contained'
        style={{
          marginTop: '20px'
        }}
        onClick={() => setShowNewTier(true)}
      >
        New Tier
      </Button>
      {/* <ButtonBase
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
      /> */}
    </Grid >
  );
};
