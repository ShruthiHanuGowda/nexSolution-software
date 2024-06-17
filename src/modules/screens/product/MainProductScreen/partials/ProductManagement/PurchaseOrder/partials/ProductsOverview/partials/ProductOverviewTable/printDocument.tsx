import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import {
    Body1,
    Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
    Box,
    Divider,
    Grid,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';



export const ProductPurchaseCheckoutPrint = ({ id, purchaseOrdersDetails }: any) => {



    const [receivedQuantity, setReceivedQuantity] = useState<any>([]);

    useEffect(() => {
        // Map purchaseOrdersDetails.products to an array of objects containing id and receivedQuantity
        const initialReceivedQuantity =
            purchaseOrdersDetails?.products?.map((product: { id: any; receivedQuantity: any; }) => ({
                id: product.id,
                receivedQuantity: product.receivedQuantity,
            })) || [];
        setReceivedQuantity(initialReceivedQuantity);
    }, [purchaseOrdersDetails]);


    const location = useLocation();

    return (
        <>
            <Grid
                container
                mr={25}
                p={2}
                lg={8}
                sx={{
                    borderRadius: (theme: any) => theme.spacing(2.5),
                    border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                    backgroundColor: (theme: any) => theme.palette.background.paper,
                    width: 'auto',
                    maxWidth: '100% !important',
                }}
                direction='column'
                m={2}
            >
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box >

                        <Grid item mb={2}>
                            <Body1 ml={2} fontSize={20} fontWeight={500}>
                                PO #{purchaseOrdersDetails?.number}
                            </Body1>
                        </Grid>
                        <Grid item>
                            <Body2 ml={2} fontSize={16} fontWeight={500}>
                                {purchaseOrdersDetails?.orderDate}
                            </Body2>
                        </Grid>

                    </Box>

                </Box>
                <Grid
                    ml={2}
                    item
                    mt={10}
                    sx={{ display: 'flex', justifyContent: 'start' }}
                >
                    <Grid mr={30}>
                        <Body2
                            mb={1}
                            fontSize={16}
                            fontWeight={500}
                            sx={{ color: '#808080' }}
                        >
                            Vendor
                        </Body2>
                        <Body1 mb={2} fontSize={15} fontWeight={500}>
                            {purchaseOrdersDetails?.vendor?.name}
                        </Body1>
                        <Body1 mb={2} fontSize={15} fontWeight={500}>
                            {purchaseOrdersDetails?.vendor?.address}
                        </Body1>
                        <Body1 mb={2} fontSize={15} fontWeight={500}>
                            {purchaseOrdersDetails?.vendor?.email}
                        </Body1>
                        <Body1 mb={2} fontSize={15} fontWeight={500}>
                            {purchaseOrdersDetails?.vendor?.phone}
                        </Body1>
                    </Grid>
                    <Grid>
                        <Body2
                            mb={1}
                            fontSize={16}
                            fontWeight={500}
                            sx={{ color: '#808080' }}
                        >
                            Ship to
                        </Body2>
                        <Body1 mb={2} fontSize={15} fontWeight={500}>
                            {purchaseOrdersDetails?.recipientAddress?.name}
                        </Body1>
                        <Body1 mb={2} fontSize={15} fontWeight={500}>
                            {purchaseOrdersDetails?.recipientAddress?.address}
                        </Body1>
                        <Body1 mb={2} fontSize={15} fontWeight={500}>
                            {purchaseOrdersDetails?.recipientAddress?.email}
                        </Body1>
                        <Body1 mb={2} fontSize={15} fontWeight={500}>
                            {purchaseOrdersDetails?.recipientAddress?.phone}
                        </Body1>
                    </Grid>
                </Grid>
                <Grid item mt={4}>
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label='simple table'>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 600 }} align='center'>
                                        Barcode
                                    </TableCell>

                                    <TableCell sx={{ fontWeight: 600 }} align='center'>
                                        Brand
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600 }} align='center'>
                                        Product Name
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600 }} align='center'>
                                        Order QTY
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600 }} align='center'>
                                        Received
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600 }} align='center'>
                                        Price
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600 }} align='center'>
                                        Vat&nbsp;
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 600 }} align='center'>
                                        Total&nbsp;
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {purchaseOrdersDetails?.products?.map((row: any, index: any) => (
                                    <TableRow
                                        key={row.id}
                                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                    >
                                        <TableCell
                                            component='th'
                                            sx={{ fontWeight: 600, fontSize: 14 }}
                                            scope='row'
                                            align='center'
                                        >
                                            {row.barcode}
                                        </TableCell>
                                        <TableCell align='center'>{row.brand}</TableCell>
                                        <TableCell align='center'>{row.name}</TableCell>
                                        <TableCell align='center'>{row.quantity}</TableCell>
                                        {location.pathname.includes('purchase-received') ? (
                                            <TableCell align='center'>
                                                <InputText
                                                    type='number'
                                                    inputProps={{
                                                        min: 0,
                                                        max: row.quantity,
                                                        style: {
                                                            padding: '.3rem',
                                                            height: '30px',
                                                        },
                                                    }}
                                                    sx={{ width: '55px' }}
                                                    value={receivedQuantity[index]?.receivedQuantity}
                                                    onChange={(e) => {
                                                        const newReceivedQuantity: any = [...receivedQuantity];
                                                        newReceivedQuantity[index] = {
                                                            id: newReceivedQuantity[index].id,
                                                            receivedQuantity: Number(e.target.value),
                                                        };
                                                        setReceivedQuantity(newReceivedQuantity);
                                                    }}
                                                />
                                            </TableCell>
                                        ) : (
                                            <TableCell align='center'>
                                                {row.receivedQuantity}
                                            </TableCell>
                                        )}
                                        <TableCell align='center'>{row.price}</TableCell>
                                        <TableCell align='center'>{row.vat}</TableCell>
                                        <TableCell align='center'>{row.total}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Grid>
                <Divider />
                <Grid
                    mt={2}
                    sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end' }}
                >
                    <Body2>
                        Sub Total: {purchaseOrdersDetails?.currencyType}{' '}
                        {purchaseOrdersDetails?.subTotal}
                    </Body2>
                    <Body2 mt={2}>
                        Vat: {purchaseOrdersDetails?.currencyType}{' '}
                        {purchaseOrdersDetails?.totalVat}
                    </Body2>
                    <Body2 mt={2} fontWeight={600}>
                        Total: {purchaseOrdersDetails?.currencyType}{' '}
                        {purchaseOrdersDetails?.totalPrice}
                    </Body2>
                </Grid>
            </Grid>

        </>
    );
};
