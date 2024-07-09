import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Box,
  Button,
  Grid,
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { detailsBackBar } from 'apis/settings/backbar/backBarApi';
import {
  useBackBarDetails,
  useCreateBackBar,
  useSearchBackBarProduct,
  useUpdateBackBar,
} from 'apis/settings/backbar/useBackBar';
import dayjs from 'dayjs';

import { Body2, InputText } from '@flyksoft/design/components';
import { AddSquare, DeleteSvg } from '@flyksoft/icons/svg';

import { AddMultipleProductModal } from '../../AddMultipleProducts/AddMultipleProducts';
import SearchProductEmployee from '../PaymentCheckoutBackBarSearchEmployee';
// import SearchProductBackbar from '../PaymentCheckoutBackBarSearchProduct';

const StyledDatePicker = styled(DatePicker)({
  flexShrink: 0,
  width: 'auto',
  border: 'none',
  '& .MuiInputBase-root': {
    border: 'none',
  },
  '& .MuiInputBase-root:hover': {
    border: 'none',
  },

  '& .MuiInputBase-root input': {
    padding: '11px 14px',
    border: 'none',
  },
});
const PaymentCheckoutNewBackbar = ({
  setNewBackBar,
  editItemID,
  editItemDialog,
  viewMode,
}: any) => {
  const { t } = useTranslation();
  const [queryProduct, setQueryProduct] = useState('');
  const { data } = useSearchBackBarProduct(queryProduct);
  const { handleCreateBackBar, isLoading } = useCreateBackBar();
  const details = useBackBarDetails();
  const updateFunction = useUpdateBackBar();
  const [addNewProduct, setAddNewProduct] = useState(false);
  const [date, setDate] = useState<
    string | number | Date | dayjs.Dayjs | null | undefined
  >(dayjs(new Date()).format('YYYY-MM-DD'));
  const [BackbarNumber, setBackbarNumber] = useState('');
  const [backbarData, setBackbarData] = useState<
    {
      barcode: string;
      businessCost: number;
      category: string;
      currencyType: string;
      id: string;
      name: string;
      employee?: string;
      employeeName?: string;
      QTY?: number;
    }[]
  >([]);

  const [Total, setTotal] = useState(0);

  const updateQTY = (index: number, newQTY: number) => {
    setBackbarData((prevData) => {
      // Create a copy of the current state
      const updatedData = [...prevData];

      // Ensure the index is within bounds
      if (index >= 0 && index < updatedData.length) {
        // Create a copy of the item to be updated
        const updatedItem = { ...updatedData[index], QTY: Number(newQTY) };

        // Update the item in the copied array
        updatedData[index] = updatedItem;
      }

      // Return the updated array to update the state
      return updatedData;
    });
  };
  const updateEmployee = (index: number, newEmployee: string) => {
    setBackbarData((prevData) => {
      // Create a copy of the current state
      const updatedData = [...prevData];

      // Ensure the index is within bounds
      if (index >= 0 && index < updatedData.length) {
        // Create a copy of the item to be updated
        const updatedItem = { ...updatedData[index], employee: newEmployee };

        // Update the item in the copied array
        updatedData[index] = updatedItem;
      }

      // Return the updated array to update the state
      return updatedData;
    });
  };
  useEffect(() => {
    // console.log(backbarData);
    let totalTemp = 0;
    backbarData.map((item) => {
      if (item.QTY) totalTemp = totalTemp + item.businessCost * item.QTY;
    });
    setTotal(totalTemp);
  }, [backbarData]);

  const getEditDate = async () => {
    const editdata = await detailsBackBar(editItemID);
    const convertedItems = editdata.items.map((item) => ({
      barcode: item.product.barcode,
      businessCost: item.businessCost,
      category: editdata.backbarNumber, // Assuming category is backbarNumber, modify as needed
      currencyType: editdata.currencyType,
      id: item.product.id,
      name: item.product.name,
      employee: item.employee.id,
      employeeName: item.employee.name,
      QTY: item.quantity,
    }));

    // Insert the converted items into the state
    setBackbarData((prevData) => [...prevData, ...convertedItems]);
    setDate(dayjs(editdata.date).format('DD-MM-YYYY'));
    setBackbarNumber(editdata.backbarNumber);
  };
  useEffect(() => {
    if (editItemID) getEditDate();
  }, [editItemID]);
  return (
    <>
      <Grid
        container
        bgcolor={'white'}
        border={1}
        borderRadius={'15px'}
        px={4}
        py={2}
        mr={1}
        borderColor={(theme) => theme.palette.grey['300']}
        m={'40px'}
        width={'auto'}
      >
        <Grid item mb={'40px'} mt={4} xs={12}>
          <Body2 fontWeight={600} fontSize={20}>
            {t('Backbar')}
          </Body2>
          {editItemID && (
            <Body2 fontWeight={600} fontSize={20} mt={'32px'}>
              {t('Backbar')} # {editItemID && BackbarNumber && BackbarNumber}
            </Body2>
          )}

          {/* <Grid item mt={2}>
    <Body2 fontWeight={600} fontSize={16} sx={{
      color: '#808080'
    }}>
      Make adjustments to the checkout and more advanced settings.
    </Body2>
  </Grid> */}
        </Grid>
        <Grid item mb={'40px'}>
          <Typography
            variant='body1'
            color='initial'
            fontSize={16}
            sx={{ color: '#808080', fontWeight: '500' }}
            mb={2}
          >
            {t('Date Order')}
          </Typography>
          <Typography
            variant='body1'
            color='initial'
            fontSize={16}
            sx={{
              color: '#808080',
              fontWeight: '400',
              borderBottom: '1px solid #808080',
              width: '120px',
            }}
          >
            <StyledDatePicker
              sx={{
                width: 'auto',
                '& .MuiInputBase-root:focus-within': {
                  border: 'none',
                },
                '& .MuiInputBase-root': {
                  paddingRight: '0',
                },
                '& .MuiInputBase-root input': {
                  padding: '11px 0px',
                  fontSize: '13px',
                },
                '& .Mui-disabled': {
                  color: 'black',
                  WebkitTextFillColor: 'black',
                },
                '& .MuiButtonBase-root': {
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  border: 'none',
                  boxShadow: 'none',
                  width: '100%!important',
                },
                '& .MuiButtonBase-root:hover': {
                  animation: 'none',
                  position: 'absolute',
                  left: 0,
                  border: 'none',
                  boxShadow: 'none',
                  bgcolor: 'transparent',
                },
                '& .MuiButtonBase-root svg': {
                  display: 'none',
                },
              }}
              disabled={viewMode}
              name={'startDate'}
              value={dayjs(date)}
              format='YYYY / MM / DD'
              // value={editItemID ? backbarDataEdit && backbarDataEdit.date : ''}
              defaultValue={dayjs().add(1, 'day')}
              // defaultValue={editItemID ? backbarDataEdit && backbarDataEdit.date : ''}
              onChange={(e: any) => {
                setDate(dayjs(e).format('YYYY-MM-DD'));
              }}
              // renderInput={(params) => <TextField defaultValue={dayjs(date)} {...params} />}
            />
            {/* <StyledDatePicker
              sx={{
                '& .MuiInputBase-root input': {
                  padding: '11px 14px',
                },
                '& .MuiSvgIcon-root': {
                  width: '20px',
                  height: '20px',
                },
              }}
              value={date}
              onChange={(date: any) => {
                setDate(date);
              }}
              renderInput={(params) => <TextField {...params} />}
            /> */}
            {/* {date} */}
          </Typography>
        </Grid>

        <Grid item xs={12}>
          <TableContainer component={Paper}>
            <Table aria-label='simple table'>
              <TableHead
                sx={{
                  width: '100%',
                  '& th': {
                    fontSize: '14px',
                    px: '5px',
                    fontWeight: 600,
                    color: (theme) => theme.palette.text.primary,
                  },
                }}
              >
                <TableRow>
                  <TableCell sx={{ fontSize: '14px', fontWeight: '600' }}>
                    {t('Product')}
                  </TableCell>
                  <TableCell sx={{ fontSize: '14px', fontWeight: '600' }}>
                    {t('Barcode')}
                  </TableCell>
                  <TableCell sx={{ fontSize: '14px', fontWeight: '600' }}>
                    {t('Employee')}
                  </TableCell>
                  <TableCell sx={{ fontSize: '14px', fontWeight: '600' }}>
                    {t('QTY')}
                  </TableCell>
                  <TableCell sx={{ fontSize: '14px', fontWeight: '600' }}>
                    {t('Business Cost')}
                  </TableCell>
                  <TableCell sx={{ fontSize: '14px', fontWeight: '600' }}>
                    {t('Total')}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody
                sx={{
                  backgroundColor: (theme) => theme.palette.grey[100],
                  '& tr': {
                    '& td': {
                      fontSize: '16px',
                      fontWeight: '600',
                      px: '5px',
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
                {backbarData &&
                  backbarData.map((item, index) => {
                    if (item) {
                      return (
                        <TableRow key={`index${index}`}>
                          <TableCell>
                            {item?.name}{' '}
                            {!viewMode && (
                              <DeleteSvg
                                sx={{
                                  width: '16px',
                                  height: '16px',
                                  ml: '6px',
                                }}
                                onClick={() => {
                                  setBackbarData((prevData) => {
                                    const newData = [...prevData];
                                    newData.splice(index, 1);
                                    return newData;
                                  });
                                }}
                              />
                            )}
                          </TableCell>
                          <TableCell>{item?.barcode}</TableCell>
                          <TableCell sx={{ minWidth: '120px' }}>
                            {viewMode ? (
                              <>{item.employeeName}</>
                            ) : (
                              <SearchProductEmployee
                                setEmploye={(e: any) => {
                                  updateEmployee(index, e);
                                }}
                                selectedEmploy={editItemID ? item.employee : {}}
                              />
                            )}
                          </TableCell>
                          <TableCell>
                            {viewMode ? (
                              <>{item.QTY}</>
                            ) : (
                              <InputText
                                name='QTY'
                                size='small'
                                placeholder='QTY'
                                type='number'
                                sx={{
                                  width: 'auto',
                                  maxWidth: '60px',
                                  '& .MuiInputBase-input': {
                                    '&::-webkit-inner-spin-button': {
                                      appearance: 'none',
                                    },
                                    '&::-webkit-outer-spin-button': {
                                      appearance: 'none',
                                    },
                                    appearance: 'none',
                                  },
                                  appearance: 'none',
                                }}
                                value={item.QTY}
                                onChange={(e: any) => {
                                  updateQTY(index, e.target.value);
                                }}
                              />
                            )}
                          </TableCell>
                          <TableCell>
                            {item.currencyType} {item?.businessCost}
                          </TableCell>
                          <TableCell>
                            {item.currencyType}{' '}
                            {item?.QTY ? item?.QTY * item?.businessCost : '--'}
                          </TableCell>
                        </TableRow>
                      );
                    }
                  })}
              </TableBody>
              {!viewMode && (
                <TableFooter>
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      onClick={() => {
                        setAddNewProduct(true);
                      }}
                    >
                      <Box width={'30%'}>
                        <Typography
                          sx={{
                            color: (theme) => theme.palette.primary.main,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            position: 'relative',
                            zIndex: 1,
                          }}
                        >
                          <AddSquare sx={{ marginRight: 1 }} />{' '}
                          {t('Add Product')}
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                </TableFooter>
              )}
            </Table>
          </TableContainer>
        </Grid>
        <Grid item xs={12}>
          <Typography
            sx={{
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
              zIndex: 1,
              fontSize: '16px',
              fontWeight: '600',
              mt: 4,
            }}
          >
            {t('Total')}:{' '}
            {backbarData.length > 0 &&
              backbarData[0].currencyType &&
              backbarData[0]?.currencyType}{' '}
            {Total}
          </Typography>
        </Grid>
        <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'end' }}>
          <Button
            sx={{
              width: '120px',
            }}
            onClick={() =>
              editItemID ? editItemDialog() : setNewBackBar(false)
            }
          >
            {t('Cancel')}
          </Button>
          {viewMode ? (
            <></>
          ) : editItemID ? (
            <Button
              variant='contained'
              sx={{
                bgcolor: (theme) => theme.palette.primary.main,
                ml: 2,
                borderRadius: '5px',
                width: '120px',
              }}
              onClick={async () => {
                try {
                  await updateFunction.mutateAsync({
                    id: editItemID,
                    date: String(dayjs(date).format('YYYY-MM-DD')),
                    items: backbarData.map((item) => {
                      return {
                        ...item,
                        employee: String(item.employee),
                        product: item.id,
                        quantity: Number(item.QTY),
                        busienssCost: item.businessCost,
                      };
                    }),
                  });
                  editItemDialog();
                } catch (error: any) {
                  console.log(error && error.message.data.error);
                }
              }}
            >
              {t('save')}
            </Button>
          ) : (
            <Button
              variant='contained'
              sx={{
                bgcolor: (theme) => theme.palette.primary.main,
                ml: 2,
                borderRadius: '5px',
                width: '120px',
              }}
              onClick={async () => {
                try {
                  await handleCreateBackBar({
                    date: String(date),
                    items: backbarData.map((item) => {
                      return {
                        ...item,
                        employee: String(item.employee),
                        product: item.id,
                        quantity: Number(item.QTY),
                        busienssCost: item.businessCost,
                      };
                    }),
                  });
                  setNewBackBar(false);
                } catch (error: any) {
                  console.log(error && error.message.data.error);
                }
              }}
            >
              {t('Save')}
            </Button>
          )}
        </Grid>
      </Grid>
      {addNewProduct && (
        <>
          <AddMultipleProductModal
            open={addNewProduct}
            onClose={() => {
              setAddNewProduct(false);
            }}
            setData={(data: any) =>
              setBackbarData((prev) => {
                const dataresult = [...prev, ...data];
                return dataresult.filter(
                  (item, index, self) =>
                    index === self.findIndex((t) => t.id === item.id)
                );
              })
            }
          />
          {/* <SearchProductBackbar
                            setBackbarData={(newItem: {
                              barcode: string;
                              businessCost: number;
                              category: string;
                              currencyType: string;
                              id: string;
                              name: string;
                              employee?: string;
                              QTY?: number;
                            }) => {
                              setBackbarData((prevData) => [
                                ...prevData,
                                newItem,
                              ]);
                              setAddNewProduct(false);
                            }}
                          /> */}
        </>
      )}
    </>
  );
};

export default PaymentCheckoutNewBackbar;
