import { Button } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import { styled } from '@mui/system';
import { useGetReceiptOptions } from 'apis/settings/receipt/receiptApi';
import { formatDate, get24HourTimeFromISOString } from 'helpers/date';
import { useLayoutEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next'; // Add this import
import { useReactToPrint } from 'react-to-print';

import {
    Box,
    Grid,
    Modal,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { CloseSvg } from '@flyksoft/icons/svg';
import { GetInvoiceDetailsResponse } from 'apis/Invoice/invoiceApi';

interface SendPrintModalProps {
    open: boolean;
    onClose: () => void;
    invoiceDetails: GetInvoiceDetailsResponse;
    hidden?: boolean;
}

export const SendPrintModal = ({ open, onClose, invoiceDetails, hidden }: SendPrintModalProps) => {
    const printAreaRef = useRef<HTMLDivElement>(null);
    const handlePrint = useReactToPrint({
        content: () => printAreaRef.current,
    });
    const { data: receiptOptions } = useGetReceiptOptions();
    const { t } = useTranslation(); // Add this hook

    useLayoutEffect(() => {
        if (open && receiptOptions?.enableAutoPrint) {
            const timer = setTimeout(() => {
                if (printAreaRef.current) {
                    handlePrint();
                    onClose();
                }
            }, 500); // Adjust the delay as necessary

            return () => clearTimeout(timer); // Clear the timeout if the effect re-runs
        }
    }, [open, receiptOptions, handlePrint]);

    return (
        <>
            <Modal
                id='modalprint'
                aria-labelledby='transition-modal-title'
                aria-describedby='transition-modal-description'
                open={open}
                onClose={() => {
                    onClose();
                }}
                closeAfterTransition
                slots={{ backdrop: Backdrop }}
                slotProps={{
                    backdrop: {
                        timeout: 500,
                    },
                }}
                sx={{
                    ...(hidden && {
                        display: 'none',
                    }),
                }}
            >
                <Fade in={open}>
                    <Box
                        sx={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            maxWidth: 600,
                            width: '100%',
                            maxHeight: '90vh', // Limit the height to 90% of the viewport
                            bgcolor: 'background.paper',
                            boxShadow: 24,
                            display: 'flex',
                            flexDirection: 'column', // Change to column layout
                            justifyContent: 'flex-start',
                            alignItems: 'center',
                            zIndex: '100',
                            borderRadius: (theme) => theme.spacing(2.5),
                            border: (theme) => `2px solid ${theme.palette.grey[200]}`,
                            overflow: 'hidden', // Hide overflow
                            '@media print': {
                                overflow: 'visible',
                                maxHeight: 'none',
                            },
                        }}
                    >
                        {/* Close button */}
                        <Grid
                            sx={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                zIndex: 1,
                            }}
                            onClick={() => onClose()}
                        >
                            <StyledCloseSvg
                                style={{ width: '30px', height: '30px', cursor: 'pointer' }}
                            />
                        </Grid>

                        {/* Scrollable content area */}
                        <Box
                            sx={{
                                overflowY: 'auto',
                                maxHeight: 'calc(90vh - 80px)', // Adjust for print button height
                                width: '100%',
                                p: 4,
                                '@media print': {
                                    overflow: 'visible',
                                    maxHeight: 'none',
                                },
                            }}
                        >
                            <Box
                                ref={printAreaRef}
                                sx={{
                                    display: 'flex',
                                    flexDirection: 'column',

                                    '@media print': {
                                        fontSize: '16px !important',
                                        // '& #tbody': {
                                        //   '& tr': {
                                        //     '& td': {
                                        //       fontSize: '1px',
                                        //     },
                                        //   },
                                        // },
                                        marginTop: '16px',
                                        '& #tableHead': {
                                            '& th': {
                                                fontSize: '14px',
                                            },
                                            // '& th:first-child': {
                                            //   px: 0,
                                            // },
                                            '& th:not(:first-child):not(:last-child)': {
                                                px: '8px',
                                            },
                                        },
                                        '& #wrapper1': {
                                            maxHeight: 'unset !important',
                                        },
                                        '& #wrapper2': {
                                            maxHeight: 'unset !important',
                                        },
                                        '& #headerBox': {
                                            backgroundColor: 'white',
                                            border: '1px solid #e0dddd',
                                            color: '#000',
                                        },
                                    },
                                    '@media (max-width: 400px)': {
                                        '& #tbody': {
                                            '& tr': {
                                                '& td': {
                                                    fontSize: '14px',
                                                },
                                            },
                                        },
                                        '& #tableHead': {
                                            '& th': {
                                                fontSize: '16px',
                                            },
                                        },
                                    },
                                }}
                            >
                                <Box
                                    id='logoBox'
                                    sx={{
                                        borderTopLeftRadius: '20px',
                                        borderTopRightRadius: '20px',
                                        px: 4,
                                        py: 4,
                                        backgroundColor: '#fff',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                    }}
                                >
                                    {receiptOptions?.image ? (
                                        <img src={receiptOptions?.image} alt='logo' height={60} />
                                    ) : (
                                        <Typography fontSize={14} fontWeight={600}>
                                            Logo
                                        </Typography>
                                    )}
                                    <Typography
                                        fontSize={14}
                                        fontWeight={600}
                                        sx={{ whiteSpace: 'pre' }}
                                    >
                                        {receiptOptions?.header}
                                    </Typography>
                                </Box>
                                <Box
                                    id='container'
                                    sx={{
                                        display: 'flex',
                                        width: '100%',
                                        px: 1,
                                        flexDirection: 'column',
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            borderRadius: '20px',
                                        }}
                                    >
                                        <Box
                                            id='headerBox'
                                            sx={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                backgroundColor: '#5546A0',
                                                borderRadius: '20px',
                                                color: '#fff',
                                                p: 3,
                                            }}
                                        >
                                            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                                <Typography fontSize={13} fontWeight={600}>
                                                    INVOICE TO:
                                                    <Typography
                                                        component="span"
                                                        fontSize={14}
                                                        fontWeight="bold"
                                                        sx={{
                                                            display: 'block',
                                                        }}
                                                    >
                                                        فاتورة إلى
                                                    </Typography>
                                                </Typography>
                                                <Typography fontSize={16} fontWeight={600}>
                                                    {!invoiceDetails?.customer
                                                        ? 'Walk in'
                                                        : `${invoiceDetails?.customer?.firstName} ${invoiceDetails?.customer?.lastName}`}
                                                </Typography>
                                                <Typography fontSize={13} fontWeight={600}>
                                                    {invoiceDetails?.customer?.phone?.prefix}{' '}
                                                    {invoiceDetails?.customer?.phone?.number}
                                                </Typography>
                                                <Typography fontSize={13} fontWeight={600}>
                                                    {invoiceDetails?.customer?.address}
                                                </Typography>
                                            </Box>
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    backgroundColor: '#FFFFFF',
                                                    color: '#000000',
                                                    borderRadius: '10px',
                                                    p: 1,
                                                }}
                                            >
                                                <Typography fontSize={"13px"} fontWeight={600}>
                                                    Amount Due
                                                </Typography>
                                                <Typography fontSize={"20px"} fontWeight={600}>
                                                    {invoiceDetails?.currencyType}{' '}
                                                    {invoiceDetails?.grandTotal}
                                                </Typography>
                                                <Typography fontSize={"16px"} fontWeight={600}>
                                                    {formatDate(invoiceDetails?.addedBy?.createdAt)}
                                                </Typography>
                                            </Box>
                                        </Box>
                                        <TableContainer component={Paper}>
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    borderRadius: '10px',
                                                    backgroundColor: '#ffffff',
                                                    py: 2,
                                                    px: 2,
                                                    '@media print': {
                                                        color: '#000000',
                                                    },
                                                }}
                                            >
                                                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                                    <Typography
                                                        fontSize={16}
                                                        color='#808080'
                                                        fontWeight="bold"
                                                        sx={{
                                                            '@media print': {
                                                                color: '#000000',
                                                            },
                                                        }}
                                                    >
                                                        Invoice Number:
                                                        <Typography
                                                            component="span"
                                                            fontSize={14}
                                                            fontWeight="bold !important"
                                                            sx={{
                                                                display: 'block',

                                                            }}
                                                        >
                                                            رقم الفاتورة
                                                        </Typography>
                                                    </Typography>
                                                    <Typography fontSize={14} fontWeight={600}>
                                                        #{invoiceDetails?.invoiceNumber}
                                                    </Typography>
                                                </Box>
                                                {!receiptOptions?.enableHidePaymentMethod && (
                                                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                                        <Typography
                                                            fontSize={14}
                                                            fontWeight="bold"
                                                            color='#808080'
                                                            sx={{
                                                                '@media print': {
                                                                    color: '#000000',
                                                                },
                                                            }}
                                                        >
                                                            Payment Method:
                                                            <Typography
                                                                component="span"
                                                                fontSize={14}
                                                                fontWeight="bold"
                                                                sx={{
                                                                    display: 'block',
                                                                }}
                                                            >
                                                                طريقة الدفع
                                                            </Typography>
                                                        </Typography>
                                                        <Typography fontSize={14} fontWeight={600} display={"flex"} flexDirection={"column"}>
                                                            {invoiceDetails?.paymentMethods?.map((item) => (
                                                                <span style={{ marginRight: '4px' }}>
                                                                    {item?.method === 'creditCard' ? (
                                                                        <>
                                                                            Credit Card
                                                                            <Typography
                                                                                component="span"
                                                                                fontSize={14}
                                                                                fontWeight="bold"
                                                                                sx={{
                                                                                    display: 'block',
                                                                                }}
                                                                            >
                                                                                بطاقة ائتمان
                                                                            </Typography>
                                                                        </>
                                                                    ) : item?.method === 'cash' ? (
                                                                        <>
                                                                            Cash
                                                                            <Typography
                                                                                component="span"
                                                                                fontSize={14}
                                                                                fontWeight="bold"
                                                                                sx={{
                                                                                    display: 'block',
                                                                                }}
                                                                            >
                                                                                نقدا
                                                                            </Typography>
                                                                        </>
                                                                    ) : item?.method === 'giftcard' ? (
                                                                        <>
                                                                            Gift Card
                                                                            <Typography
                                                                                component="span"
                                                                                fontSize={14}
                                                                                fontWeight="bold"
                                                                                sx={{
                                                                                    display: 'block',
                                                                                }}
                                                                            >
                                                                                بطاقة هدية
                                                                            </Typography>
                                                                        </>
                                                                    ) : (
                                                                        item?.method
                                                                    )}
                                                                </span>
                                                            ))}
                                                        </Typography>
                                                    </Box>
                                                )}
                                                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                                    <Typography
                                                        fontSize={16}
                                                        fontWeight="bold"
                                                        color='#808080'
                                                        sx={{
                                                            '@media print': {
                                                                color: '#000000',
                                                            },
                                                        }}
                                                    >
                                                        Time:
                                                        <Typography
                                                            component="span"
                                                            fontSize={14}
                                                            fontWeight="bold"
                                                            sx={{
                                                                display: 'block',
                                                            }}
                                                        >
                                                            الوقت
                                                        </Typography>
                                                    </Typography>
                                                    <Typography fontSize={14} fontWeight={600}>
                                                        {get24HourTimeFromISOString(
                                                            invoiceDetails?.addedBy?.createdAt
                                                        )}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                            <div
                                                id='wrapper1'
                                            >
                                                <Table aria-label='simple table'>
                                                    <TableHead
                                                        id='tableHead'
                                                        sx={{
                                                            '& th': {
                                                                fontSize: '14px',
                                                                fontWeight: 600,
                                                                color: '#000',
                                                            },
                                                        }}
                                                    >
                                                        <TableRow>
                                                            <TableCell>
                                                                Description
                                                                <Typography
                                                                    component="span"
                                                                    fontSize={14}
                                                                    fontWeight="bold"
                                                                    sx={{
                                                                        display: 'block',
                                                                    }}
                                                                >
                                                                    الوصف
                                                                </Typography>
                                                            </TableCell>
                                                            {!receiptOptions?.enableHideQuantity && (
                                                                <TableCell>
                                                                    QTY
                                                                    <Typography
                                                                        component="span"
                                                                        fontSize={14}
                                                                        fontWeight="bold"
                                                                        sx={{
                                                                            display: 'block',
                                                                        }}
                                                                    >
                                                                        الكمية
                                                                    </Typography>
                                                                </TableCell>
                                                            )}
                                                            <TableCell align='center'>
                                                                Price
                                                                <Typography
                                                                    component="span"
                                                                    fontSize={14}
                                                                    fontWeight="bold"
                                                                    sx={{
                                                                        display: 'block',
                                                                    }}
                                                                >
                                                                    السعر
                                                                </Typography>
                                                            </TableCell>
                                                            <TableCell align='center'>
                                                                {receiptOptions?.discountText ? receiptOptions?.discountText : 'Discount'}
                                                                <Typography
                                                                    component="span"
                                                                    fontSize={10}
                                                                    fontWeight="bold"
                                                                    sx={{
                                                                        display: 'block',
                                                                    }}
                                                                >
                                                                    الخصم
                                                                </Typography>
                                                            </TableCell>
                                                            {!receiptOptions?.enableHideVat && (
                                                                <TableCell align='center'>
                                                                    {receiptOptions?.vatText ? receiptOptions?.vatText : 'Vat'}
                                                                    <Typography
                                                                        component="span"
                                                                        fontSize={10}
                                                                        fontWeight="bold"
                                                                        sx={{
                                                                            display: 'block',
                                                                        }}
                                                                    >
                                                                        ضريبة القيمة المضافة
                                                                    </Typography>
                                                                </TableCell>
                                                            )}
                                                            <TableCell align='center'>
                                                                Tip
                                                                <Typography
                                                                    component="span"
                                                                    fontSize={10}
                                                                    fontWeight="bold"
                                                                    sx={{
                                                                        display: 'block',
                                                                    }}
                                                                >
                                                                    البقشيش
                                                                </Typography>
                                                            </TableCell>
                                                            <TableCell align='center'>
                                                                Total
                                                                <Typography
                                                                    component="span"
                                                                    fontSize={14}
                                                                    fontWeight="bold"
                                                                    sx={{
                                                                        display: 'block',
                                                                    }}
                                                                >
                                                                    الإجمالي
                                                                </Typography>
                                                            </TableCell>
                                                        </TableRow>
                                                    </TableHead>
                                                    <TableBody
                                                        id='tbody'
                                                        sx={{
                                                            backgroundColor: (theme) => theme.palette.grey[100],
                                                            '& tr': {
                                                                '& td': {
                                                                    fontSize: '14px',
                                                                    fontWeight: '600',
                                                                    color: '#000',
                                                                    py: '19px',
                                                                    px: 0,
                                                                    '&:first-of-type, &:last-of-type': {
                                                                        paddingInline: '12px',
                                                                    },
                                                                },
                                                            },
                                                            '& th': {
                                                                fontSize: '16px',
                                                                fontWeight: '500',
                                                                color: (theme) => theme.palette.common.black,
                                                            },
                                                            borderRadius: '0',
                                                            '& tr:nth-of-type(even)': {
                                                                backgroundColor: (theme) =>
                                                                    theme.palette.common.white,
                                                            },
                                                        }}
                                                    >
                                                        {invoiceDetails?.services?.map((row) => (<>
                                                            <TableRow
                                                                key={row?.service?.id}
                                                                sx={{ position: 'relative' }}
                                                            >
                                                                <TableCell
                                                                    sx={{
                                                                        color: '#000 !important',
                                                                        fontSize: '16px !important',
                                                                        fontWeight: '600 !important',
                                                                    }}
                                                                >
                                                                    <span>{row?.service?.name}</span>
                                                                </TableCell>

                                                                {!receiptOptions?.enableHideQuantity && (
                                                                    <TableCell
                                                                        align='center'
                                                                        sx={{ color: '#000' }}
                                                                    >
                                                                        {row.quantity}
                                                                    </TableCell>
                                                                )}
                                                                <TableCell align='center'>
                                                                    {row.actualPrice}
                                                                </TableCell>
                                                                <TableCell align='center'>
                                                                    {row.price - row.discountedPrice}
                                                                </TableCell>
                                                                {!receiptOptions?.enableHideVat && (
                                                                    <TableCell align='center'>
                                                                        {row.vatAmount}
                                                                    </TableCell>
                                                                )}
                                                                <TableCell align='center'>{row.tip}</TableCell>

                                                                <TableCell
                                                                    align='center'
                                                                    sx={{
                                                                        color: '#000 !important',
                                                                    }}
                                                                >
                                                                    {row.discountedPrice}
                                                                </TableCell>
                                                                {receiptOptions?.enableShowEmployee && (
                                                                    <Typography
                                                                        sx={{
                                                                            position: 'absolute',
                                                                            bottom: '4px',
                                                                            left: '11px',
                                                                            color: '#000 !important',
                                                                            fontSize: '14px !important',
                                                                            lineHeight: '1rem',
                                                                        }}
                                                                    >
                                                                        {row?.employee?.firstName}{' '}
                                                                        {row?.employee?.lastName}
                                                                    </Typography>
                                                                )}
                                                            </TableRow>
                                                        </>
                                                        ))}
                                                        {invoiceDetails?.products?.map((row) => (
                                                            <TableRow
                                                                key={row?.product?.id}
                                                                sx={{ position: 'relative' }}
                                                            >
                                                                <TableCell
                                                                    sx={{
                                                                        color: '#000 !important',
                                                                        fontSize: '16px !important',
                                                                        fontWeight: '600 !important',
                                                                    }}
                                                                >
                                                                    <span>{row?.product?.name}</span>
                                                                </TableCell>

                                                                {!receiptOptions?.enableHideQuantity && (
                                                                    <TableCell
                                                                        align='center'
                                                                        sx={{ color: '#000' }}
                                                                    >
                                                                        {row.quantity}
                                                                    </TableCell>
                                                                )}
                                                                <TableCell align='center'>
                                                                    {row.actualPrice}
                                                                </TableCell>
                                                                <TableCell align='center'>
                                                                    {/* {(Number(row?.actualPrice) - Number(row?.discountedPrice)).toFixed(2)} */}
                                                                    {(Math.floor((Number(row?.actualPrice) - Number(row?.discountedPrice)) * 100) / 100).toFixed(2)}
                                                                </TableCell>
                                                                {!receiptOptions?.enableHideVat && (
                                                                    <TableCell align='center'>
                                                                        {row.vatAmount}
                                                                    </TableCell>
                                                                )}
                                                                <TableCell align='center'>{row.tip}</TableCell>
                                                                <TableCell
                                                                    align='center'
                                                                    sx={{
                                                                        color: '#000 !important',
                                                                    }}
                                                                >
                                                                    {row.discountedPrice}
                                                                </TableCell>
                                                                {receiptOptions?.enableShowEmployee && (
                                                                    <Typography
                                                                        sx={{
                                                                            position: 'absolute',
                                                                            bottom: '4px',
                                                                            left: '11px',
                                                                            color: '#000 !important',
                                                                            fontSize: '14px !important',
                                                                            lineHeight: '1rem',
                                                                        }}
                                                                    >
                                                                        {row?.employee?.firstName}{' '}
                                                                        {row?.employee?.lastName}
                                                                    </Typography>
                                                                )}
                                                            </TableRow>
                                                        ))}
                                                        {invoiceDetails?.packages?.map((row) => (
                                                            <TableRow
                                                                sx={{ cursor: 'pointer' }}
                                                                key={row?.package?.id}
                                                            >
                                                                <TableCell

                                                                    sx={{
                                                                        color: '#000 !important',
                                                                        fontSize: '16px !important',
                                                                        fontWeight: '600 !important',
                                                                    }}
                                                                >
                                                                    {row?.package?.name}
                                                                </TableCell>
                                                                {!receiptOptions?.enableHideQuantity && (
                                                                    <TableCell align='center'>{row.quantity}</TableCell>
                                                                )}
                                                                <TableCell align='center'>
                                                                    {row.actualPrice}
                                                                </TableCell>
                                                                <TableCell align='center'>
                                                                    {row.actualPrice - row.discountedPrice}
                                                                </TableCell>
                                                                {!receiptOptions?.enableHideVat && (
                                                                    <TableCell align='center'>
                                                                        {row.vatAmount}
                                                                    </TableCell>
                                                                )}
                                                                <TableCell align='center'>
                                                                    {row.tip ? row.tip : '-'}
                                                                </TableCell>
                                                                <TableCell
                                                                    align='center'
                                                                    sx={{
                                                                        color: '#000 !important',
                                                                    }}
                                                                >
                                                                    {row.discountedPrice}
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                        {invoiceDetails?.memberships?.map((row) => (
                                                            <TableRow
                                                                sx={{ cursor: 'pointer' }}
                                                                key={row?.membership?.id}
                                                            >
                                                                <TableCell
                                                                    sx={{
                                                                        color: '#000 !important',
                                                                        fontSize: '16px !important',
                                                                        fontWeight: '600 !important',
                                                                    }}
                                                                >
                                                                    {row?.membership?.name}
                                                                </TableCell>
                                                                {!receiptOptions?.enableHideQuantity && (
                                                                    <TableCell align='center'>{row.quantity}</TableCell>
                                                                )}
                                                                <TableCell align='center'>
                                                                    {row.actualPrice}
                                                                </TableCell>
                                                                <TableCell align='center'>
                                                                    {row.actualPrice - row.discountedPrice}
                                                                </TableCell>
                                                                {!receiptOptions?.enableHideVat && (
                                                                    <TableCell align='right'>
                                                                        {row.vatAmount}
                                                                    </TableCell>
                                                                )}
                                                                <TableCell align='center'>
                                                                    {row.tip ? row.tip : '-'}
                                                                </TableCell>
                                                                <TableCell
                                                                    align='center'
                                                                    sx={{
                                                                        color: '#000 !important',
                                                                    }}
                                                                >
                                                                    {row.discountedPrice}
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                        {invoiceDetails?.giftCertificates?.map((row) => (
                                                            <TableRow
                                                                sx={{ cursor: 'pointer' }}
                                                                key={row?.code}
                                                            >
                                                                <TableCell
                                                                    sx={{
                                                                        color: '#000 !important',
                                                                        fontSize: '16px !important',
                                                                        fontWeight: '600 !important',
                                                                    }}
                                                                >
                                                                    Gift Card #{row?.code}
                                                                </TableCell>
                                                                {!receiptOptions?.enableHideQuantity && (
                                                                    <TableCell>{1}</TableCell>
                                                                )}
                                                                <TableCell align='right'>{row.price}</TableCell>
                                                                <TableCell align='center'>
                                                                    {row.actualPrice - row.discountedPrice}
                                                                </TableCell>
                                                                {!receiptOptions?.enableHideVat && (
                                                                    <TableCell align='right'>
                                                                        {row.vatAmount}
                                                                    </TableCell>
                                                                )}
                                                                <TableCell align='right'>
                                                                    {row.tip ? row.tip : '-'}
                                                                </TableCell>
                                                                <TableCell
                                                                    align='right'
                                                                    sx={{
                                                                        color: '#000 !important',
                                                                    }}
                                                                >
                                                                    {row.discountedPrice}
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </div>
                                            <div
                                                id='wrapper2'
                                                style={{
                                                    overflow: 'auto',
                                                    paddingTop: '15px',
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        justifyContent: 'space-between',
                                                        borderRadius: '10px',
                                                        backgroundColor: '#fff',
                                                        py: 2,
                                                    }}
                                                >
                                                    <Box
                                                        sx={{
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            gap: '4px',
                                                            '@media print': {
                                                                paddingInline: '20px', // Increased horizontal padding
                                                            },
                                                        }}
                                                    >
                                                        {[
                                                            { label: receiptOptions?.subtotalText, value: invoiceDetails?.subTotal, translation: 'المجموع الفرعي' },
                                                            { label: 'Vat Total', value: invoiceDetails?.vatTotal, translation: 'إجمالي ضريبة القيمة المضافة' },
                                                            { label: 'Tip Total', value: invoiceDetails?.tipTotal, translation: 'إجمالي البقشيش' },
                                                            { label: receiptOptions?.grandtotalText, value: invoiceDetails?.grandTotal, translation: 'المجموع الكلي' },
                                                        ].map((item, index) => (
                                                            <Box
                                                                key={index}
                                                                sx={{
                                                                    display: 'flex',
                                                                    justifyContent: 'space-between',
                                                                    mb: '5px',
                                                                    '@media print': {
                                                                        flexWrap: 'wrap',
                                                                    },
                                                                }}
                                                            >
                                                                <Typography
                                                                    fontSize={16}
                                                                    fontWeight={600}
                                                                >
                                                                    {item.label}:
                                                                    <Typography
                                                                        component="span"
                                                                        fontSize={14}
                                                                        fontWeight="bold"
                                                                        sx={{
                                                                            display: 'block',
                                                                        }}
                                                                    >
                                                                        {item.translation}
                                                                    </Typography>
                                                                </Typography>
                                                                <Typography
                                                                    fontSize={16}
                                                                    fontWeight={600}
                                                                >
                                                                    {invoiceDetails?.currencyType} {item.value}
                                                                </Typography>
                                                            </Box>
                                                        ))}
                                                        {invoiceDetails?.paymentHistory?.length > 0 && (
                                                            <Box
                                                                sx={{
                                                                    display: 'flex',
                                                                    flexDirection: 'column',
                                                                    gap: '4px',
                                                                    mt: 2,
                                                                }}
                                                            >
                                                                {invoiceDetails?.paymentHistory?.map?.((item) => (
                                                                    <Box
                                                                        sx={{
                                                                            display: 'flex',
                                                                            justifyContent: 'space-between',
                                                                        }}
                                                                    >
                                                                        <Typography fontSize={16} fontWeight={600}>
                                                                            {item?.method === 'creditCard'
                                                                                ? 'Credit Card'
                                                                                : item?.method === 'cash'
                                                                                    ? 'Cash'
                                                                                    : item?.method === 'giftcard'
                                                                                        ? 'Gift Card'
                                                                                        : item?.method}
                                                                            :
                                                                        </Typography>
                                                                        <Typography fontSize={16} fontWeight={600}>
                                                                            {invoiceDetails?.currencyType}{' '}
                                                                            {item?.amount}
                                                                        </Typography>
                                                                    </Box>
                                                                ))}
                                                            </Box>
                                                        )}
                                                    </Box>
                                                    <Box
                                                        sx={{
                                                            display: 'flex',
                                                            justifyContent: 'space-between',
                                                            alignItems: 'center',
                                                            mt: 3,
                                                        }}
                                                    >
                                                        <Box
                                                            sx={{ pl: 1, display: 'flex', flexDirection: 'column' }}
                                                        >
                                                            <Typography
                                                                fontSize={14}
                                                                fontWeight={600}
                                                                sx={{ whiteSpace: 'pre' }}
                                                            >
                                                                {receiptOptions?.footer}
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </Box>
                                            </div>
                                        </TableContainer>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>

                        {/* Print button */}
                        <StyledButton
                            sx={{
                                borderRadius: '10px !important',
                                px: 6,
                                my: 2,
                                position: 'sticky',
                                bottom: 0,
                                alignSelf: 'center',
                            }}
                            variant='contained'
                            onClick={() => {
                                handlePrint();
                            }}
                        >
                            Print Receipt
                        </StyledButton>
                    </Box>
                </Fade>
            </Modal>
        </>
    );
};

const StyledButton = styled(Button)`
  @media print {
    display: none;
  }
`;

const StyledCloseSvg = styled(CloseSvg)`
  @media print {
    display: none;
  }
`;