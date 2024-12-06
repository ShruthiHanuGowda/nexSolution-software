import { Body2 } from '@flyksoft/design/components';
import { CloseSvg, DownloadSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { Box, ButtonBase, IconButton, Modal, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { salesReportApiRequest, salesReportServiceExportApi } from 'apis/Report/ReportApi';
import { usesalesReportService } from 'apis/Report/useReport';
import dayjs from 'dayjs';
import { downloadPDF } from 'helpers/downloadCSV';
import { useAtomValue } from 'jotai';
import { FC, useEffect } from 'react';
import { useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';


interface summerModalProps {
    open: boolean,
    onClose: () => void,
    filterValue: salesReportApiRequest;
}
const SummeryModalService: FC<summerModalProps> = ({ open, onClose, filterValue }) => {
    const queryClient = useQueryClient();
    const { data, isLoading, refetch } = usesalesReportService({ ...filterValue, refetchOnWindowFocus: false, staleTime: 0, })
    console.log("datadatadata", data)
    const branchId: any = useAtomValue(selectedBranchIdAtom);
    useEffect(() => {
        if (open) {
            // Invalidate the query to ensure fresh data
            queryClient.invalidateQueries('salesReport'); // Make sure the query name matches the one used
            refetch();
        }
    }, [open, filterValue, queryClient, refetch]);
    const DownloadSaledReport = async () => {
        const url = await salesReportServiceExportApi(filterValue, branchId);
        downloadPDF(url.file, "SummeryModalService")
    }
    if (isLoading) {
        return <Loading></Loading>
    }
    return (

        <Modal open={open} onClose={onClose}>
            <>
                <Box
                    sx={{
                        position: 'absolute' as const,
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 1080,
                        backgroundColor: '#101010CC',
                        bgcolor: 'background.paper',
                        borderRadius: (theme) => theme.spacing(3.5),
                        boxShadow: 24,
                        p: 4,
                        pb: 10,
                        px: '100px',
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: 6,
                            position: 'absolute',
                            bgcolor: 'red',
                            right: '20px'
                        }}
                    >
                        <ButtonBase sx={{
                            position: 'absolute',
                            top: '.1rem',
                            right: '1rem'
                        }}
                            onClick={() => onClose()}
                        >
                            <CloseSvg />
                        </ButtonBase>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'start' }} mt={2}>
                        <Body2 mt={4} display={'flex'} justifyContent={'space-between'} width={'100%'} alignItems={'center'}>
                            <Body2 fontWeight={600} fontSize={20} textAlign={'left'}>
                                Service Details for {dayjs(filterValue.startDate).format("DD-MM-YYYY")}{filterValue.endDate && <> to {dayjs(filterValue.endDate).format("DD-MM-YYYY")}</>}

                            </Body2>
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: 2,

                                }}
                            >
                                {/* <IconButton sx={{ width: '40px', height: '40px' }}>
                <FlashDiskSvg />
              </IconButton> */}
                                <IconButton sx={{ width: '40px', height: '40px' }}
                                    onClick={DownloadSaledReport}
                                >
                                    <DownloadSvg />
                                </IconButton>
                            </Box>
                        </Body2>


                        <Body2 mt={4} fontSize={16} fontWeight={600} sx={{
                            bgcolor: '#f7f7f9',
                            width: '100%',
                            mt: 7,
                            mb: '16px',
                        }}>
                            <TableContainer component={Paper}
                                sx={{
                                    // padding: '2%',

                                    maxHeight: '250px',
                                    overflow: 'auto',

                                    bgcolor: 'transparent',
                                    width: '100%',
                                    // border: '1px solid',
                                    // borderColor: theme => theme.palette.grey['300']

                                }}>
                                <Table aria-label='simple table'
                                    sx={{
                                        textAlign: "center",
                                        position: "relative",
                                        borderCollapse: "separated",
                                        width: "100%",
                                    }}>
                                    <TableHead
                                        sx={{
                                            '& th': {
                                                backgroundColor: (theme) => theme.palette.grey[100],
                                                fontSize: '14px',
                                                fontWeight: 600,
                                                color: (theme) => theme.palette.text.primary,
                                                top: '0px',
                                                position: 'sticky',
                                                background: 'white',
                                                boxShadow: ' 0px 5px 13px -3px rgba(0,0,0,0.75)'
                                            },
                                        }}
                                    >
                                        <TableRow>
                                            <TableCell>Service ID</TableCell>
                                            <TableCell>Customer</TableCell>
                                            <TableCell>Service Name</TableCell>
                                            <TableCell>Date Closed</TableCell>
                                            <TableCell>Time Closed</TableCell>
                                            <TableCell>Amount</TableCell>

                                        </TableRow>
                                    </TableHead>
                                    <TableBody
                                        sx={{
                                            // backgroundColor: (theme) => theme.palette.grey[100],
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
                                            '& tr:nth-of-type(even)': {
                                                backgroundColor: (theme) => theme.palette.common.white,
                                            },
                                        }}
                                    >
                                        {data && data?.results.length > 0 ?
                                            data?.results.map(table =>
                                                <TableRow sx={{ cursor: 'pointer' }} key={table.code}>
                                                    <TableCell scope='row'>{table.code}</TableCell>
                                                    <TableCell scope='row'>{table.customer}</TableCell>
                                                    <TableCell scope='row'>{table.name}</TableCell>
                                                    <TableCell scope='row'>{table.date}</TableCell>
                                                    <TableCell scope='row'>{table.time}</TableCell>
                                                    <TableCell scope='row'>{table.price}</TableCell>
                                                </TableRow>
                                            )
                                            :
                                            <TableRow sx={{ cursor: 'pointer' }} key={"Cash"}>
                                                <TableCell scope='row' colSpan={6} sx={{ textAlign: 'center' }}> {'no data to show'}</TableCell>

                                            </TableRow>}








                                    </TableBody>

                                </Table>

                            </TableContainer>
                            <Box
                                sx={{
                                    '& td': {
                                        backgroundColor: 'white',
                                        fontSize: '14px',
                                        fontWeight: 600,
                                        color: (theme) => theme.palette.text.primary,
                                        bottom: '0px',
                                        position: 'absolute',
                                        background: 'white',
                                        boxShadow: ' 0px 5px 13px -3px rgba(0,0,0,0.75)'
                                    },
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    py: 2,
                                    px: 1
                                }}
                            >

                                <Body2 >Total</Body2>
                                <Body2 >{data?.currencyType} {data?.total}</Body2>



                            </Box>
                        </Body2>

                    </Box>
                </Box>
            </>
        </Modal>
        // <Modal

        //  open={open}
        //     onClose={onClose}
        // // aria-labelledby='responsive-dialog-title'
        // // fullWidth
        // // sx={{ minWidth: '1000px', px: '177px', py: '77px' }}
        // >
        //     <>
        //         <DialogTitle id='responsive-dialog-title'>
        //             {/* Service Details for{dayjs(filterValue.startDate).format("DD-MM-YYYY")} to {dayjs(filterValue.endDate).format("DD-MM-YYYY")} */}
        //             Service Details for {filterValue.startDate} to {filterValue.endDate}
        //         </DialogTitle>
        //         <DialogContent>
        //             <DialogContentText
        //                 sx={{
        //                     color: (theme) => theme.palette.text.secondary,
        //                     fontWeight: 600,
        //                 }}
        //             >
        //                
        //             </DialogContentText>
        //         </DialogContent>
        //         <DialogActions>
        //             <Button
        //                 autoFocus
        //                 // onClick={onCancel}
        //                 variant='outlined'
        //                 color='secondary'
        //             >
        //                 {'cancelText'}
        //             </Button>
        //         </DialogActions>
        //     </>
        // </Modal>
    )
}

export default SummeryModalService