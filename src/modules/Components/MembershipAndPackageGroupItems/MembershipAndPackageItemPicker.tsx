import { TextField } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import React, { useEffect, useState } from 'react';

import { Body2 } from '@flyksoft/design/components';
import { Box } from '@flyksoft/design/components/importer';
import { useSearchProducts } from 'apis/Product/ProductApi';
import { SearchServiceResponse, useGetServicesQuery } from 'apis/Service/serviceApis';
const ITEM_HEIGHT = 48;

type productResponseType = {
    currencyType: string;
    results: {
        id: string;
        name: string;
        price: number;
    }[];
};

export interface OptionTypeForGroupItemsSearch {
    id: string,
    name: string,
    price: number,
    currencyType: string,
}

const prepareProductsOptions = (products?: productResponseType): OptionTypeForGroupItemsSearch[] => {
    return products?.results?.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        currencyType: products.currencyType,
    })) ?? []
}

const prepareServicesOptions = (services?: SearchServiceResponse): OptionTypeForGroupItemsSearch[] => {
    let result: OptionTypeForGroupItemsSearch[] = [];
    for (const categories of (services?.results ?? [])) {
        for (const s of categories.services) {
            result.push({
                id: s.id,
                name: s.name,
                price: s.price,
                currencyType: s.currencyType,
            });
        }
    }
    return result;
}


interface IMembershipAndPackageItemPickerProps {
    id: string;
    selected?: string[],
    onClose?: () => void;
    onChange?: (selectedOptions: OptionTypeForGroupItemsSearch[], type: "service" | "product") => void;
    type: "service" | "product",
    boxRef?: any;
}

export const MembershipAndPackageItemPicker: React.FC<
    IMembershipAndPackageItemPickerProps
> = (props) => {

    const [selectedOptions, setSelectedOptions] = useState<OptionTypeForGroupItemsSearch[]>([]);
    const [productQuery, setProductQuery] = useState<string>('');
    const [serviceQuery, setServiceQuery] = useState<string>('');
    const { data: services, isLoading: serviceLoading } = useGetServicesQuery(serviceQuery);
    const { data: products, isLoading: productLoading } = useSearchProducts(productQuery);

    useEffect(() => {
        if (props.type == 'service') {
            let newSelectedOptions = prepareServicesOptions(services).filter(s => props.selected?.includes(s.id));
            setSelectedOptions(newSelectedOptions);
            return;
        }

        let newSelectedOptions = prepareProductsOptions(products).filter(p => props.selected?.includes(p.id));
        setSelectedOptions(newSelectedOptions);

    }, [props.selected, services, products]);

    const toggleCheckBoxHandle = (id: string, checked: boolean) => {
        let items: OptionTypeForGroupItemsSearch[] = [];
        if (props.type == "service") {
            items = prepareServicesOptions(services);
        } else {
            items = prepareProductsOptions(products);
        }

        let findItem = items.find(item => item.id == id);

        if (findItem && checked) {
            const updatedSelection = [...selectedOptions, findItem];
            setSelectedOptions(updatedSelection);
            props?.onChange?.(updatedSelection, props.type)

            return;
        }

        const filterOption = selectedOptions.filter(o => o.id != id)
        setSelectedOptions(filterOption);
        props?.onChange?.(filterOption, props.type);


    }

    const handleItemClick = (option: OptionTypeForGroupItemsSearch) => {
        const isSelected = selectedOptions.some(o => o.id === option.id);
        toggleCheckBoxHandle(option.id, !isSelected);
    }

    return (
        <div>
            <Menu
                id={props.id}
                variant='menu'
                onKeyDown={(e) => e.stopPropagation()}
                autoFocus={false}
                disableAutoFocusItem={true}
                MenuListProps={{
                    'aria-labelledby': 'long-button',
                }}
                anchorEl={props?.boxRef?.current}
                open={true}
                onClose={() => props?.onClose?.()}
                PaperProps={{
                    style: {
                        maxHeight: ITEM_HEIGHT * 4.5,
                        width: '400px',
                    },
                }}
                sx={{
                    '& .MuiList-root': { paddingTop: '0' },
                }}
            >
                <MenuItem
                    onKeyDown={(e) => e.stopPropagation()}
                    sx={{
                        background: '#fff',
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        position: 'sticky',
                        top: 0,
                        zIndex: 100,
                        p: 0
                    }}
                >
                    <TextField

                        sx={{
                            background: '#fff',
                            width: '100%',
                            // backgroundColor: 'none',
                            '& .MuiInputBase-root': { border: 'none' },
                            '& .MuiInputBase-root:focus-within': { border: 'none' },
                            '& .MuiInputBase-root:hover': { border: 'none' },
                        }}
                        placeholder='Search ...'
                        onChange={(e) => {
                            if (props.type == "service") {
                                setServiceQuery(e.target.value);
                                return;
                            }

                            setProductQuery(e.target.value);
                        }}
                    />
                </MenuItem>
                {
                    (serviceLoading || productLoading) && (
                        <MenuItem
                            sx={{ py: 0, justifyContent: 'space-between' }}
                        >
                            <Box>
                                <Body2 fontSize={12} fontWeight={600}>
                                    Loading ...
                                </Body2>
                            </Box>
                        </MenuItem>
                    )
                }
                {!(serviceLoading || productLoading) && (props.type == "service" ? prepareServicesOptions(services) : prepareProductsOptions(products))?.map((option) => (
                    <MenuItem
                        onClick={() => handleItemClick(option)}
                        key={option.id}
                        value={option.id}
                        sx={{ py: 0, justifyContent: 'space-between' }}
                    >
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: 'row',
                                alignItems: 'center',
                                width: '100%',
                            }}
                        >
                            <Checkbox
                                onClick={(e) => e.stopPropagation()} // Prevent MenuItem's onClick from firing
                                onChange={(e) => { toggleCheckBoxHandle(option.id, e.target.checked) }}
                                checked={selectedOptions.some(o => o.id === option.id)}
                            />
                            <ListItemText
                                autoFocus={false}
                                sx={{
                                    '& .MuiTypography-root': {
                                        fontSize: '14px',
                                        fontWeight: '600',
                                    },
                                }}
                                primary={option.name}
                            />
                            <Box>
                                <Body2 fontSize={12} fontWeight={600}>
                                    {`${option.currencyType} ${option.price}`}
                                </Body2>
                            </Box>
                        </Box>
                    </MenuItem>
                ))}
            </Menu>
        </div>
    );
};