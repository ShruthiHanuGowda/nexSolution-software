import { ListSubheader, Typography } from '@mui/material';

import {
    Autocomplete,
    Box,
    InputText,
    Paper
} from '@flyksoft/design/components';
import { useGetComboServiceSearch } from 'apis/settings/combo/comboApis';
import { addMinutes, get24HourTimeFromISOString } from 'helpers/date';
import { useAtom, useAtomValue } from 'jotai';
import { useState } from 'react';
import { appintmentTimeAtom, appointmentAtom } from '../MainAppointmentScreen';


const ComboServices = ({ startTime }) => {
    const [serviceQuery, setServiceQuery] = useState(' ');
    const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);

    const [services, setServices] = useState([]);
    const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);

    const { data: searchService } = useGetComboServiceSearch(
        serviceQuery,
    );

    const serviceList =
        searchService?.results?.map((item) => ({
            label: item.name,
            services: item.services,
            discountPercent: item.discountPercent.toFixed(2)
        })) || [];

    const addService = (service) => {
        // Calculate the startAt for the new service
        const lastService = services[services.length - 1];
        const startAt = lastService
            ? addMinutes(lastService.startAt, lastService.duration)
            : get24HourTimeFromISOString(startTime);
        // Add the new service with the calculated startAt
        const newService = { ...service, startAt };
        setServices([...services, newService]);

        // Update the appointment info
        setAppointmentInfo((prev) => ({
            ...prev,
            services: [...(prev?.services ?? []), newService],
        }));



        setServiceQuery(' ');
    };
    return (
        <Autocomplete
            PaperComponent={({ children }) => (
                <Paper
                    sx={{ backgroundColor: '#F7F7F9', border: '1px solid #E0E0E0' }}
                >
                    {children}
                </Paper>
            )}
            disablePortal
            id='combo-box-demo'
            options={serviceList.sort(
                (a, b) => -b.category.localeCompare(a.category)
            )}
            groupBy={(option) => option.category}
            getOptionLabel={(option) => option.label}
            renderOption={(props, option) => (
                <li {...props}>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            width: '100%',
                        }}
                    >
                        <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                            {option.label}
                        </Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: '600' }}>
                            {option.discountPercent}
                        </Typography>
                    </Box>
                </li>
            )}
            renderGroup={(params) => (
                <li
                    key={params.key}
                    style={{
                        backgroundColor: '#F7F7F9',
                    }}
                >
                    <ul
                        style={{
                            padding: 0,
                            paddingLeft: '16px',
                            backgroundColor: '#F7F7F9',
                        }}
                    >
                        <Box>
                            <ListSubheader
                                sx={{ padding: 0, backgroundColor: '#F7F7F9' }}
                            >
                                {params.group}
                            </ListSubheader>
                        </Box>
                        {params.children}
                    </ul>
                </li>
            )}
            sx={{
                mt: 2,
                px: { lg: 3, xs: 4 },
                alignContent: 'center',
                '& .MuiInputBase-input': {
                    fontWeight: '500 !important',
                    fontSize: '14px',
                },

                '& .MuiOutlinedInput-root': {
                    padding: 0,
                    paddingLeft: '8px',
                },
                '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 600,
                },
            }}
            onChange={(event, newValue) => {
                if (newValue) {
                    addService(newValue);
                }
            }}
            renderInput={(params) => (
                <InputText
                    {...params}
                    value={serviceQuery}
                    onChange={(e) => setServiceQuery(e.target.value)}
                    placeholder='Search combo...'
                    sx={{
                        '& .MuiAutocomplete-endAdornment': {
                            display: 'none',
                        },
                    }}
                />
            )}
        />
    )
}

export default ComboServices