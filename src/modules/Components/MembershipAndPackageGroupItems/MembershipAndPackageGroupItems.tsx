import { useTranslation } from 'react-i18next';
import { IService } from 'types/menuGroupTypes';
import { GroupMember } from 'types/PackageSetup/GroupMember';

import {
    Body2,
    Box,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@flyksoft/design';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';
import { useEffect, useRef, useState } from 'react';
import { MembershipAndPackageItemPicker } from './MembershipAndPackageItemPicker';

interface IDefault {
    currencyType: string;
    items: {
        id: string;
        price?: number;
        discount?: string;
        quantity: number;
        products: {
            id: string;
            name: string;
            [property: string]: any;
        }[];
        services: {
            id: string;
            name: string;
            [property: string]: any;
        }[];
        [property: string]: any;
    }[];
}

export const MembershipAndPackageGroupItems: React.FC<{
    onChange: (groupItems: GroupMember[]) => void,
    default?: IDefault,
    enableDiscountMode?: boolean,
    disableProducts?: boolean,
}> = (props) => {
    const { t } = useTranslation();
    const [groupItems, setGroupItems] = useState<GroupMember[]>([]);
    const [idHolder, setIdHolder] = useState<number>(1);
    const boxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!props.default) {
            return;
        }

        let newItem: GroupMember[] = [];
        for (const item of props.default.items) {
            newItem.push({
                id: item.id,
                services: item.services.map(s => ({
                    id: s.id as string,
                    name: s.name,
                    price: item.price,
                    currencyType: item.currencyType,
                })),
                products: item.products.map(p => ({
                    id: p.id as string,
                    name: p.name,
                    price: item.price,
                    currencyType: item.currencyType,
                })),
                addServiceActivated: false,
                addProductActivated: false,
                quantity: item.quantity,
                price: item?.price ?? 0,
                discount: item?.discount ?? '0',
            })
        }

        setGroupItems(newItem);
    }, [props.default]);

    const ShowServiceOption = (group: GroupMember) => {
        let items = [...group?.services, ...group?.products];
        if (items?.length >= 1) {
            return (
                <>
                    <Box sx={{ display: 'flex', flexDirection: 'row' }}>
                        <Box mb={2}>
                            {items[0]?.name}
                            <TrashSvg
                                style={{ width: 14, height: 14 }}
                                onClick={() => { deleteItemHandle(group.id, items[0].id) }}
                            />
                        </Box>
                    </Box>
                    {items?.slice(1)?.map((item: IService) => {
                        return (
                            <Box ml={2} sx={{ display: 'flex', flexDirection: 'row' }}>
                                <Body2 sx={{ color: '#808080' }} mr={1}>
                                    Or
                                </Body2>
                                <Box mb={2}>
                                    {item.name}
                                    <TrashSvg
                                        style={{ width: 14, height: 14 }}
                                        onClick={() => { deleteItemHandle(group.id, item.id) }}
                                    />
                                </Box>
                            </Box>
                        );
                    })}
                </>
            );
        }
    };

    const addGroupHandle = () => {
        setIdHolder(id => id + 1);
        setGroupItems([...groupItems, {
            id: String(idHolder),
            services: [],
            products: [],
            addServiceActivated: false,
            addProductActivated: false,
            quantity: 1,
            price: 10,
            discount: '10',
        }]);
    }

    const deleteItemHandle = (groupId: string, itemId: string) => {
        let newItems: GroupMember[] = groupItems.map(item => {
            if (item.id === groupId) {
                return {
                    ...item,
                    services: item.services.filter(s => s.id !== itemId),
                    products: item.products.filter(p => p.id !== itemId),
                };
            }
            return item;
        }).filter(item => [...item.products, ...item.services].length > 0)
            .map(item => ({
                ...item,
                quantity: Math.max([...item.products, ...item.services].length, 1),
                price: item.products[0]?.price || item.services[0]?.price || 0,
            }));

        setGroupItems(newItems);
    }

    useEffect(() => {
        props.onChange(groupItems);
    }, [groupItems]);

    const handleOnChange = (selected: any[], type: "service" | "product", groupId: string) => {
        setGroupItems(prevGroupItems => prevGroupItems.map(item => {
            if (item.id === groupId) {
                let updatedServices = item.services;
                let updatedProducts = item.products;

                if (type === 'service') {
                    // Merge selected services with existing ones, avoiding duplicates
                    const existingIds = new Set(item.services.map(s => s.id));
                    const newServices = selected.filter(s => !existingIds.has(s.id));
                    updatedServices = [...item.services, ...newServices];
                } else {
                    // Merge selected products with existing ones, avoiding duplicates
                    const existingIds = new Set(item.products.map(p => p.id));
                    const newProducts = selected.filter(p => !existingIds.has(p.id));
                    updatedProducts = [...item.products, ...newProducts];
                }

                return {
                    ...item,
                    services: updatedServices,
                    products: updatedProducts,
                    quantity: Math.max([...updatedServices, ...updatedProducts].length, 1),
                    price: selected[0]?.price || item.price,
                };
            }
            return item;
        }));
    }

    return (
        <TableContainer component={Paper}>
            <Table aria-label='simple table'>
                <TableHead
                    sx={{
                        '& th': {
                            fontSize: '14px',
                            fontWeight: 600,
                            color: (theme) => theme.palette.text.primary,
                        },
                        width: '100%',
                    }}
                >
                    <TableRow>
                        <TableCell>{t('Service Group')}</TableCell>
                        <TableCell>&nbsp;</TableCell>
                        {!props.enableDiscountMode && <TableCell>{t('Price')}</TableCell>}
                        <TableCell>{t('Visit')}</TableCell>
                        <TableCell>{props.enableDiscountMode ? t('Discount') : t('Group Price')}</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody
                    sx={{
                        backgroundColor: (theme) => theme.palette.grey[100],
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
                        '& tr:nth-of-type(odd)': {
                            backgroundColor: (theme) => theme.palette.common.white,
                        },
                    }}
                >
                    {groupItems?.map((group) => {
                        return (
                            <TableRow sx={{ cursor: 'pointer' }} key={group.id}>
                                <TableCell scope='row'>
                                    {ShowServiceOption(group)}

                                    <Box
                                        display='flex'
                                        sx={{ mt: 1, width: 'auto' }}
                                        flexDirection='column'
                                        ref={boxRef}
                                    >
                                        <Typography
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                            variant='body2'
                                        >
                                            {t('Add')}
                                            <Button
                                                sx={{ px: 0.5, m: 0 }}
                                                onClick={() => {
                                                    setGroupItems(groupItems.map(item => {
                                                        if (item.id === group.id) {
                                                            item.addProductActivated = false;
                                                            item.addServiceActivated = true;
                                                        }
                                                        return item;
                                                    }));
                                                }}
                                                color='primary'
                                            >
                                                {t('service')}
                                            </Button>
                                            {
                                                !props.disableProducts && (
                                                    <>
                                                        or
                                                        <Button
                                                            sx={{ px: 0.5, m: 0 }}
                                                            onClick={() => {
                                                                setGroupItems(groupItems.map(item => {
                                                                    if (item.id === group.id) {
                                                                        item.addProductActivated = true;
                                                                        item.addServiceActivated = false;
                                                                    }
                                                                    return item;
                                                                }));
                                                            }}
                                                            color='primary'
                                                        >
                                                            {t('product')}
                                                        </Button>
                                                    </>
                                                )
                                            }
                                            to group
                                        </Typography>
                                    </Box>

                                    {(group?.addProductActivated || group?.addServiceActivated) &&
                                        (
                                            <MembershipAndPackageItemPicker
                                                id={`menu-multiple-ungrouped-add-package-section-${group.id}`}
                                                selected={
                                                    (group?.addProductActivated ? group.products : group.services).map(item => item.id)
                                                }
                                                onClose={() => {
                                                    setGroupItems(groupItems.map(item => {
                                                        if (item.id === group.id) {
                                                            item.addProductActivated = false;
                                                            item.addServiceActivated = false;
                                                        }
                                                        return item;
                                                    }));
                                                }}
                                                onChange={(selected, type) => {
                                                    handleOnChange(selected, type, group.id);
                                                }}
                                                boxRef={boxRef}
                                                type={group?.addProductActivated ? "product" : "service"}
                                            />
                                        )}
                                </TableCell>
                                <TableCell></TableCell>
                                {
                                    !props.enableDiscountMode && (
                                        <TableCell>
                                            <Box display='flex' sx={{ mt: 1 }} flexDirection='column'>
                                                <Body2 fontSize={14} fontWeight={500}>
                                                    {t('AED')}
                                                    {(group?.quantity ?? 0) > 0 ? Number((group?.price ?? 0) / (group?.quantity ?? 0)).toFixed(2) : "0.00"}
                                                </Body2>
                                                <Body2 sx={{ color: '#808080' }}>{t('Per service')}</Body2>
                                            </Box>
                                        </TableCell>
                                    )
                                }

                                <TableCell>
                                    <InputText
                                        inputProps={{
                                            style: {
                                                padding: '.3rem',
                                                height: '30px',
                                            },
                                        }}
                                        type='number'
                                        onChange={(e) => {
                                            setGroupItems(groupItems.map(item => {
                                                if (item.id === group.id) {
                                                    item.quantity = Number(e.target.value);
                                                }
                                                return item;
                                            }));
                                        }}
                                        sx={{ width: '50px' }}
                                        value={group.quantity || undefined}
                                    />
                                </TableCell>
                                <TableCell>
                                    <InputText
                                        inputProps={{
                                            style: {
                                                padding: '.3rem',
                                                height: '30px',
                                            },
                                        }}
                                        sx={{ width: '100px' }}
                                        type={props.enableDiscountMode ? 'text' : 'number'}
                                        value={(props.enableDiscountMode ? group.discount : group.price) || undefined}
                                        onChange={(e) => {
                                            setGroupItems(groupItems.map(item => {
                                                if (item.id === group.id) {
                                                    item.price = Number(e.target.value);
                                                    item.discount = e.target.value;
                                                }
                                                return item;
                                            }));
                                        }}
                                    />
                                </TableCell>
                            </TableRow>
                        );
                    })}
                    <TableRow sx={{ cursor: 'pointer' }} key={'table-row-package-row'}>
                        <TableCell scope='row'>
                            <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
                                <AddSquare
                                    style={{ cursor: 'pointer' }}
                                    onClick={addGroupHandle}
                                />
                                <Body2
                                    alignItems='center'
                                    justifyContent='center'
                                    display='flex'
                                    sx={{
                                        ml: 1,
                                        color: (theme: any) => theme.palette.primary.main,
                                        cursor: 'pointer',
                                    }}
                                    onClick={addGroupHandle}
                                >
                                    {t('Add Group')}
                                </Body2>
                            </Box>
                        </TableCell>
                        <TableCell>&nbsp;</TableCell>
                        <TableCell>&nbsp;</TableCell>
                        <TableCell>&nbsp;</TableCell>
                        <TableCell>&nbsp;</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </TableContainer>
    );
};