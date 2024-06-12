
import {
    Autocomplete,
    Body2,
    Box,
    InputText,
    Typography,
} from '@flyksoft/design/components';
import { ListSubheader, Paper } from '@mui/material';
import { useSearchBackBarProduct } from 'apis/settings/backbar/useBackBar';
import { useEffect, useState } from 'react';
// import { appointmentAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/MainAppointmentScreen';

const SearchProductBackbar = ({
    setBackbarData
}: any) => {
    const [inputSearch, setInputSearch] = useState<string>('')
    const [selectOption, setSelectOption] = useState<any>()
    const { data: products } = useSearchBackBarProduct(String(inputSearch))
    const ProductList =
        products?.results?.flatMap((product) => {
            return [...product?.products.map(item => {
                return { ...item, category: product.name }
            })]
        });

    useEffect(() => {
        if (selectOption)
            setBackbarData(selectOption)
    }, [selectOption])

    return (
        <Box sx={{ pt: '0px', mb: '40px', mt: 0 }}>
            <Autocomplete
                disablePortal
                value={selectOption}
                id='combo-box-demo'
                options={ProductList ? ProductList : []}
                sx={{
                    mt: 1,
                    px: { lg: 0, xs: 0 },

                    '& .MuiInputBase-input': {
                        fontWeight: '500 !important',
                        fontSize: '14px',
                    },
                    '& .MuiOutlinedInput-root': {
                        padding: 0,
                        paddingLeft: '0px',
                    },
                }}
                onChange={(event, newdata: any) => {
                    setSelectOption(newdata)
                }}
                renderInput={(params) => (
                    <InputText
                        {...params}
                        onChange={(e) => {
                            setInputSearch(e.target.value)
                        }}
                        placeholder='Search product...'
                        sx={{
                            '& .MuiAutocomplete-endAdornment': {
                                display: 'none',
                            },
                        }}
                    />
                )}
                getOptionLabel={(option) => option.name}
                PaperComponent={({ children }) => (
                    <Paper
                        sx={{ backgroundColor: '#F7F7F9', border: '1px solid #E0E0E0' }}
                    >
                        {children}
                    </Paper>
                )}
                groupBy={(option) => option.category}
                renderOption={(props, option) => {

                    return (

                        <li {...props}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    width: '100%',
                                }}
                            >
                                <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                                    {option.name}
                                </Typography>
                                <Typography sx={{ fontSize: '12px', fontWeight: '600' }}>
                                    AED {option.businessCost}

                                </Typography>
                            </Box>
                        </li>

                    )
                }}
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
                noOptionsText={
                    <Box
                        display='flex'
                        // sx={{ mt: 1, pl: 3, pt: 1 }}
                        flexDirection='row'

                    >

                        <Body2
                            alignItems='center'
                            justifyContent='center'
                            display='flex'
                            sx={{
                                ml: 1,
                                color: (theme: any) => theme.palette.primary.main,
                                cursor: 'pointer',
                            }}
                        >
                            No Products
                        </Body2>
                    </Box >
                }
            // renderOption={(props, option) => (
            //     <Box
            //         component='li'
            //         {...props}
            //         sx={{
            //             display: 'flex',
            //             flexDirection: 'column',
            //             alignItems: 'flex-start !important',
            //             backgroundColor: '#F7F7F9',
            //         }}
            //     >

            //         <Body2 sx={{ fontSize: '14px', fontWeight: '500' }}>
            //             {option.name}
            //         </Body2>
            //         {/* <Body2
            //             sx={{
            //                 fontSize: '12px',
            //                 fontWeight: '500',
            //                 color: '#808080',
            //             }}
            //         >
            //             {option.phone}
            //         </Body2> */}
            //     </Box>
            // )}
            />
        </Box >
    );
};

export default SearchProductBackbar;
