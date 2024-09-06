import {
    Autocomplete,
    Body2,
    Box,
    InputText,
    Typography,
} from '@flyksoft/design/components';
import { useSearchBackBarEmploee } from 'apis/settings/backbar/useBackBar';
import { useEffect, useState } from 'react';
// import { appointmentAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/MainAppointmentScreen';

const SearchProductEmployee = ({ setEmploye, selectedEmploy }: any) => {
    const [inputSearch, setInputSearch] = useState<string>('');
    const [selectOption, setSelectOption] = useState<any>();
    const { data: products, isLoading, refetch } = useSearchBackBarEmploee(String(inputSearch));
    const [ProductList, setProductList] = useState<any[]>()

    useEffect(() => {
        if (selectOption) setEmploye(selectOption.id);
        console.log({ selectOption })

    }, [selectOption]);

    useEffect(() => {
        if (products) {
            // setProductList((prev) =>  {return ...products?.results?.flatMap((product) => {return { ...product }})})
            const temp = products?.results?.flatMap((product) => { return { ...product } })
            setProductList([...temp])
        }
    }, [products])
    useEffect(() => {

        if (selectedEmploy && ProductList) {
            // alert("selectedEmploy")

            setSelectOption(products?.results[0]);
            console.log(products?.results[0])
        }
    }, [ProductList]);
    useEffect(() => {
        if (selectedEmploy && selectedEmploy.name) {
            alert(selectedEmploy.name)
            setInputSearch(selectedEmploy.name);
        }
    }, [selectedEmploy])
    useEffect(() => {
        console.log("inputSearch", selectedEmploy)
    }, [selectedEmploy])
    return (
        <Box>
            <Autocomplete
                disablePortal
                value={selectOption}
                // isOptionEqualToValue={ }
                defaultValue={selectedEmploy ? { name: selectOption?.name, id: selectOption?.id } : ""}
                id='combo-box-demo'
                options={ProductList ? ProductList : []}

                sx={{
                    px: { lg: 0, xs: 0 },
                    // width: '100px',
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
                    console.log({ newdata })
                    setSelectOption(newdata);
                }}
                renderInput={(params) => (
                    <InputText
                        {...params}
                        onChange={(e) => {
                            setInputSearch(e.target.value);
                        }}
                        // defaultValue={'inputSearch'}
                        placeholder='Search employee...'
                        sx={{
                            '& .MuiInputBase-root': {
                                paddingRight: '0!important',
                            },
                            '& .MuiAutocomplete-endAdornment': {
                                display: 'none',
                            },
                        }}
                    />
                )}
                getOptionLabel={(option) => { console.log("=====<", !!option.name, !!Object.keys(selectedEmploy), selectOption); return (option.name ? option.name : selectedEmploy ? selectOption?.name ? selectOption?.name : 'select emploee' : '') }}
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
                            </Box>
                        </li>
                    );
                }}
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
                            No Employee
                        </Body2>
                    </Box>
                }
            />
        </Box >
    );
};

export default SearchProductEmployee;
