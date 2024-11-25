import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { ArrowLeft } from '@flyksoft/icons/svg/common copy/ArrowLeft';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { ArrowRight } from '@flyksoft/icons/svg/common/ArrowRight';
import { ROUTES } from '@flyksoft/routes/router';
import { Stack, Typography } from '@mui/material';
import { useGetToDos } from 'apis/settings/todoApis';
import moment from 'moment';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import ToDoItem from './partials/ToDoItem';
import ToDoItemSkeleton from './partials/ToDoItemSkeleton';

export const ToDoListContent = ({ isSmallScreen }) => {
    const [date, setDate] = useState(moment());
    const navigate = useNavigate();
    const { todos, isLoading } = useGetToDos(date);
    const { t } = useTranslation();
    return (
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} sx={{ overflow: 'scroll', height: 'calc(100vh - 135px)' }}>
            <Grid item mt={4}>
                <Body2 fontWeight={600} fontSize={20}>
                    {t('To-Do-list')}
                </Body2>
            </Grid>
            <Grid item mt={2}>
                <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
                    {t('Manage your daily to-do list, appointments or new hires.')}
                </Body2>
            </Grid>
            <Grid item mt={4}>
                <Button
                    sx={{
                        borderRadius: (theme) => theme.spacing(1.5),
                        p: 0.5,
                        py: 1.2,
                        mt: 0,
                        mb: 3,
                        fontSize: '14px !important',
                        width: '170px',
                    }}
                    variant='contained'
                    size='small'
                    fullWidth
                    startIcon={<AddSvg />}
                    onClick={() => navigate(ROUTES.SETTING_ADD_TODO_LIST.main.href)}
                >
                    {t('Add To-Do-List')}
                </Button>
            </Grid>
            <Grid item mb={2}>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                    }}
                >
                    <ArrowLeft
                        onClick={() => setDate(date.clone().add(-1, 'month'))}
                    />
                    <Body2
                        fontSize={15}
                        fontWeight={500}
                        sx={{ minWidth: '120px', textAlign: 'center' }}
                    >
                        {date.format('MMMM, yyyy')}
                    </Body2>
                    <ArrowRight
                        onClick={() => setDate(date.clone().add(1, 'month'))}
                    />
                </Box>
            </Grid>
            <Stack gap='12px'>
                {isLoading &&
                    new Array(5).fill(0).map((_, i) => <ToDoItemSkeleton key={i} />)}
                {todos?.results?.map((item) => (
                    <ToDoItem key={item.id} item={item} />
                ))}
                {!isLoading && !todos?.results?.length && (
                    <Typography fontSize='18px' fontWeight={600}>
                        {t(
                            'There are no to-do lists or reminders. Add a daily salon to-do list.'
                        )}
                    </Typography>
                )}
            </Stack>
        </Grid>
    );
};
