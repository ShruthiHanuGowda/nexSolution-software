import { Box, Grid, Pagination } from '@flyksoft/design/components/importer';
import { FlashDiskSvg } from '@flyksoft/icons/svg/common/FlashDiskSvg';
import { UploadSvg } from '@flyksoft/icons/svg/common/UploadSvg';
import { AddBottomButton } from '@flyksoft/modules/Components/AddBottomButton/AddBottomButton';
import { DateRangePicker } from '@flyksoft/modules/Components/DateRangePicker/DaterangePicker';
import { ROUTES } from '@flyksoft/routes/router';
import { Stack, useMediaQuery, useTheme } from '@mui/material';
import { useGetPaginatedExpenses } from 'apis/settings/expenseApis';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { TExpensesInList } from 'types/expens';
import { ExpenseDrawer } from './partials/ExpenseDrawer/ExpenseDrawer';
import { ExpensesTable } from './partials/ExpensesTable/ExpensesTable';

export const ExpensesContent = ({ isSmallScreen }) => {
    const printAreaRef = useRef<HTMLDivElement>(null);
    const handlePrint = useReactToPrint({ content: () => printAreaRef.current });
    const [startDate, setStartDate] = useState<string | null>(null);
    const [endDate, setEndDate] = useState<string | null>(null);
    const {
        data: expenses,
        page,
        setPage,
        isLoading,
    } = useGetPaginatedExpenses({
        startDate,
        endDate
    });
    const navigate = useNavigate();
    const theme = useTheme();
    const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
    const [selectedExpense, setSelectedExpense] = useState<
        TExpensesInList | undefined
    >();

    return (
        <>
            <Grid
                sx={{ position: 'relative', overflow: 'scroll', height: 'calc(100vh - 135px)' }}
                item
                xl={9.5}
                lg={9}
                md={9}
                sm={12}
                xs={12}
            >
                <Box
                    sx={{
                        display: 'flex',
                        gap: 1,
                        alignItems: 'center',
                        position: 'sticky',
                        top: 0,
                        zIndex: 100,
                        height: 100,
                        backgroundColor: (theme) => theme.palette.grey[100],
                        justifyContent: 'space-between',
                    }}
                    mb={4}
                    pl={4}
                    mt={6}
                >
                    <Box >
                        <DateRangePicker
                            dateFormat={'dd-mm-yyyy'}
                            updateStartDate={setStartDate}
                            updateEndDate={setEndDate}
                        />
                    </Box>
                    <Box mr={2} sx={{ display: 'flex', flexDirection: 'row' }}>
                        <Box
                            p={1}
                            sx={{
                                borderRadius: (theme) => theme.spacing(1.9),
                                backgroundColor: (theme) => theme.palette.background.paper,
                                boxShadow: (theme) => theme.shadows[11],
                                border: (theme) => `2px solid ${theme.palette.grey[300]}`,
                            }}
                            mr={2}
                            onClick={handlePrint}
                        >
                            <FlashDiskSvg />
                        </Box>
                        <Box
                            p={1}
                            sx={{
                                borderRadius: (theme) => theme.spacing(1.9),
                                backgroundColor: (theme) => theme.palette.background.paper,
                                boxShadow: (theme) => theme.shadows[11],
                                border: (theme) => `2px solid ${theme.palette.grey[300]}`,
                            }}
                            onClick={() =>
                                window.navigator.share({
                                    title: 'Extenses',
                                    url: window.location.href,
                                })
                            }
                        >
                            <UploadSvg />
                        </Box>
                    </Box>
                </Box>
                <ExpensesTable
                    ref={printAreaRef}
                    isLoading={isLoading}
                    expenses={expenses?.results}
                    openDrawer={(expense) => setSelectedExpense(expense)}
                />
                <Stack
                    direction='row'
                    mt='auto'
                    alignItems='center'
                    width='100%'
                    justifyContent='space-between'
                    px={4}
                    py={2}
                >
                    <Pagination
                        sx={{

                            '& .MuiPaginationItem-previousNext ': {
                                backgroundColor: '#FCFCFC !important',
                            },
                        }}
                        page={page}
                        onChange={(_, value) => setPage(value)}
                        size={!isMatch ? 'large' : 'medium'}
                        count={expenses?.lastPage}
                        shape='rounded'
                    />
                    <AddBottomButton
                        onclick={() => navigate(ROUTES.SETTING_ADD_EXPENSES.main.href)}
                    />
                </Stack>
            </Grid>
            <ExpenseDrawer
                expenseID={selectedExpense?.id}
                onClose={() => setSelectedExpense(undefined)}
            />
        </>
    );
};
