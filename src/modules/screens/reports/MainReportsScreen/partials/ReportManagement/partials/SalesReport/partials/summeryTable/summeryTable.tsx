import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { OutlineWarningSvg } from '@flyksoft/icons/svg';
import {
  salesReportApiRequest,
  salesReportApiResponse,
} from 'apis/Report/ReportApi';
import { FC, useState } from 'react';
import { useTranslation } from 'react-i18next';

import SummeryModalGiftcertificate from './summeryModal/SummeryModalGiftcertificate';
import SummeryModalMembership from './summeryModal/SummeryModalMembership';
import SummeryModalPackage from './summeryModal/SummeryModalPackage';
import SummeryModalProduct from './summeryModal/SummeryModalProduct';
import SummeryModalService from './summeryModal/SummeryModalService';

interface SummeryTableReportsProps {
  data: salesReportApiResponse;
  filterValue: salesReportApiRequest;
}
export const SummeryTableReports: FC<SummeryTableReportsProps> = ({
  data,
  filterValue,
}) => {
  const [modal, setModal] = useState<
    {
      type: string;
      configModal: {
        showModal: boolean;
        modalTitle: string;
      };
    }[]
  >([]);
  const { t } = useTranslation();

  const updateOrAddModal = (
    type: string,
    newConfig: {
      showModal: boolean;
      modalTitle: string;
    }
  ) => {
    setModal((prevModals: any) => {
      const modalIndex = prevModals.findIndex(
        (modalItem: { type: string }) => modalItem.type === type
      );
      if (modalIndex !== -1) {
        console.log("here")
        // If the modal exists, update it
        return prevModals.map((modalItem: any, index: any) =>
          index === modalIndex
            ? { ...modalItem, configModal: newConfig }
            : modalItem
        );
      } else {
        // If the modal does not exist, add a new one
        console.log("too")
        return [
          ...prevModals,
          {
            type,
            configModal: newConfig,
          },
        ];
      }
    });
  };

  console.log("modal", modal)

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{
          // padding: '2%',
          // maxHeight: '250px',
          mt: 7,
          overflow: 'auto',
          mb: '16px',
          bgcolor: 'transparent',
          border: '1px solid',
          borderColor: (theme) => theme.palette.grey['300'],
        }}
      >
        <Table
          aria-label='simple table'
          sx={{
            textAlign: 'center',
            position: 'relative',
            borderCollapse: 'separated',
            width: '100%',
          }}
        >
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
                boxShadow: ' 0px 5px 13px -3px rgba(0,0,0,0.75)',
              },
            }}
          >
            <TableRow>
              <TableCell>{t('Summery')}</TableCell>
              <TableCell>{t('Net')}</TableCell>
              <TableCell></TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={'Services'}>
              <TableCell scope='row'>{t('Services')}</TableCell>
              <TableCell scope='row'>
                {/* {data.serviceSales} */}
                {(Math.floor((Number(data.serviceSales)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell
                onClick={() =>
                  updateOrAddModal('Services', {
                    modalTitle: 'Services',
                    showModal: true,
                  })
                }
              >
                <OutlineWarningSvg />
              </TableCell>
            </TableRow>
            <TableRow sx={{ cursor: 'pointer' }} key={'Products'}>
              <TableCell scope='row'>{t('Products')}</TableCell>
              <TableCell scope='row'>
                {/* {data.productSales} */}
                {(Math.floor((Number(data.productSales)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell
                onClick={() =>
                  updateOrAddModal('Products', {
                    modalTitle: 'Products',
                    showModal: true,
                  })
                }
              >
                <OutlineWarningSvg />
              </TableCell>
            </TableRow>
            <TableRow sx={{ cursor: 'pointer' }} key={'Gift Card Sales'}>
              <TableCell scope='row'>{t('Gift Card Sales')}</TableCell>
              <TableCell scope='row'>
                {/* {data.giftCardSales} */}
                {(Math.floor((Number(data.giftCardSales)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell
                onClick={() =>
                  updateOrAddModal('Gift Card Sales', {
                    modalTitle: 'Gift Card Sales',
                    showModal: true,
                  })
                }
              >
                <OutlineWarningSvg />
              </TableCell>
            </TableRow>
            <TableRow sx={{ cursor: 'pointer' }} key={'Membership Sales'}>
              <TableCell scope='row'>{t('Membership Sales')}</TableCell>
              <TableCell scope='row'>
                {/* {data.membershipSales} */}
                {(Math.floor((Number(data.membershipSales)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell
                onClick={() =>
                  updateOrAddModal('Membership Sales', {
                    modalTitle: 'Membership Sales',
                    showModal: true,
                  })
                }
              >
                <OutlineWarningSvg />
              </TableCell>
            </TableRow>
            <TableRow sx={{ cursor: 'pointer' }} key={'Packages Sales'}>
              <TableCell scope='row'>{t('Packages Sales')}</TableCell>
              <TableCell scope='row'>
                {/* {data.packageSales} */}
                {(Math.floor((Number(data.packageSales)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell
                onClick={() =>
                  updateOrAddModal('Packages Sales', {
                    modalTitle: 'Packages Sales',
                    showModal: true,
                  })
                }
              >
                <OutlineWarningSvg />
              </TableCell>
            </TableRow>
            <TableRow sx={{ cursor: 'pointer' }} key={'Membership Discounts'}>
              <TableCell scope='row'>{t('Membership Discounts')}</TableCell>
              <TableCell scope='row'>
                {/* {data.membershipDiscount} */}
                {(Math.floor((Number(data.membershipDiscount)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell></TableCell>
            </TableRow>
            <TableRow sx={{ cursor: 'pointer' }} key={'Package Discounts'}>
              <TableCell scope='row'>{t('Package Discounts')}</TableCell>
              <TableCell scope='row'>
                {/* {data.packageDiscount} */}
                {(Math.floor((Number(data.packageDiscount)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell></TableCell>
            </TableRow>
            <TableRow sx={{ cursor: 'pointer' }} key={'Gift Card Redemption'}>
              <TableCell scope='row'>{t('Gift Card Redemption')}</TableCell>
              <TableCell scope='row'>
                {/* {data.giftRedemption} */}
                {(Math.floor((Number(data.packageDiscount)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell></TableCell>
            </TableRow>
            <TableRow sx={{ cursor: 'pointer' }} key={'Discount'}>
              <TableCell scope='row'>{t('Discount')}</TableCell>
              <TableCell scope='row'>
                {/* {data.totalDiscount} */}
                {(Math.floor((Number(data.totalDiscount)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell></TableCell>
            </TableRow>
            <TableRow sx={{ cursor: 'pointer' }} key={'Daily Deal Discount'}>
              <TableCell scope='row'>{t('Daily Deal Discount')}</TableCell>
              <TableCell scope='row'>
                {/* {data.dailydealDiscount} */}
                {(Math.floor((Number(data.dailydealDiscount)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell></TableCell>
            </TableRow>
            <TableRow sx={{ cursor: 'pointer' }} key={'Points Discount'}>
              <TableCell scope='row'>{t('Points Discount')}</TableCell>
              <TableCell scope='row'>
                {/* {data.pointsDiscount} */}
                {(Math.floor((Number(data.pointsDiscount)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell></TableCell>
            </TableRow>

            <TableRow sx={{ cursor: 'pointer' }} key={'Sub Total'}>
              <TableCell
                scope='row'
                // colSpan={3}
                sx={{ fontSize: '16px', fontWeight: 'bold' }}
              >
                {' '}
                {/* {t('Sub Total')} : {data.currencyType} {data.subTotal}{' '} */}
                {t('Sub Total')} : {data.currencyType} {(Math.floor((Number(data.subTotal)) * 100) / 100).toFixed(2)}{' '}
              </TableCell>
              <TableCell></TableCell>
              {/* </TableRow>

            <TableRow sx={{ cursor: 'pointer' }} key={'Vat Total'}> */}
              <TableCell
                scope='row'
                // colSpan={3}
                sx={{ fontSize: '16px', fontWeight: 'bold' }}
              >
                {' '}
                {/* {t('Vat Total')} : {data.currencyType} {data.vatTotal}{' '} */}
                {t('Vat Total')} : {data.currencyType} {(Math.floor((Number(data.vatTotal)) * 100) / 100).toFixed(2)}{' '}
              </TableCell>
            </TableRow>

            <TableRow sx={{ cursor: 'pointer' }} key={'Total Tips'}>
              <TableCell
                scope='row'
                // colSpan={3}
                sx={{ fontSize: '16px', fontWeight: 'bold' }}
              >
                {' '}
                {/* {t('Total Tips')} : {data.currencyType} {data.tipTotal} */}
                {t('Total Tips')} : {data.currencyType} {(Math.floor((Number(data.tipTotal)) * 100) / 100).toFixed(2)}
              </TableCell>
              <TableCell></TableCell>
              {/* </TableRow>

            <TableRow sx={{ cursor: 'pointer' }} key={'Grand Total '}> */}
              <TableCell
                scope='row'
                // colSpan={3}
                sx={{ fontSize: '16px', fontWeight: 'bold' }}
              >
                {' '}
                {/* {t('Grand Total')} : {data.currencyType} {data.grandTotal} */}
                {t('Grand Total')} : {data.currencyType} {(Math.floor((Number(data.grandTotal)) * 100) / 100).toFixed(2)}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <TableContainer
        component={Paper}
        sx={{
          // padding: '2%',
          mt: 7,
          maxHeight: 'auto',
          overflow: 'auto',
          mb: '16px',
          bgcolor: 'transparent',
          border: '1px solid',
          borderColor: (theme) => theme.palette.grey['300'],
        }}
      >
        <Table
          aria-label='simple table'
          sx={{
            textAlign: 'center',
            position: 'relative',
            borderCollapse: 'separated',
            width: '100%',
          }}
        >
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
                boxShadow: ' 0px 5px 13px -3px rgba(0,0,0,0.75)',
              },
            }}
          >
            <TableRow>
              <TableCell>{t('Type Of Payment')}</TableCell>
              <TableCell>{t('Total')}</TableCell>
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
            {data?.paymentMethods?.map((item) => (
              <TableRow sx={{ cursor: 'pointer' }} key={item.method}>
                <TableCell
                  scope='row'
                  sx={{ fontSize: '16px', fontWeight: 'bold' }}
                >
                  {item.method}
                </TableCell>
                <TableCell
                  scope='row'
                  sx={{ fontSize: '16px', fontWeight: 'bold' }}
                >
                  {/* {item.amount} */}
                  {(Math.floor((Number(item.amount)) * 100) / 100).toFixed(2)}
                </TableCell>
              </TableRow>
            ))}

            {/* <TableRow sx={{ cursor: 'pointer' }} key={"Cash"}>
              <TableCell scope='row' sx={{ fontSize: "16px", fontWeight: "bold" }}>{"Cash"}</TableCell>
              <TableCell scope='row' sx={{ fontSize: "16px", fontWeight: "bold" }}>{data.cash}</TableCell>

            </TableRow>

            <TableRow sx={{ cursor: 'pointer' }} key={"Credit Card"}>
              <TableCell scope='row' sx={{ fontSize: "16px", fontWeight: "bold" }}>{"Credit Card"}</TableCell>
              <TableCell scope='row' sx={{ fontSize: "16px", fontWeight: "bold" }}>{data.creditCard}</TableCell>

            </TableRow> */}
          </TableBody>
        </Table>
      </TableContainer>

      {modal.length > 0 &&
        modal.map((item) => {
          if (item.type === 'Services') {
            return (
              <SummeryModalService
                open={item.configModal.showModal}
                onClose={() =>
                  updateOrAddModal('Services', {
                    modalTitle: 'Services',
                    showModal: false,
                  })
                }
                filterValue={filterValue}
              ></SummeryModalService>
            );
          } else if (item.type === 'Products') {
            return (
              <SummeryModalProduct
                open={item.configModal.showModal}
                onClose={() =>
                  updateOrAddModal('Products', {
                    modalTitle: 'Products',
                    showModal: false,
                  })
                }
                filterValue={filterValue}
              ></SummeryModalProduct>
            );
          } else if (item.type === 'Packages Sales') {
            return (
              <SummeryModalPackage
                open={item.configModal.showModal}
                onClose={() =>
                  updateOrAddModal('Packages Sales', {
                    modalTitle: 'Packages Sales',
                    showModal: false,
                  })
                }
                filterValue={filterValue}
              ></SummeryModalPackage>
            );
          } else if (item.type === 'Membership Sales') {
            return (
              <SummeryModalMembership
                open={item.configModal.showModal}
                onClose={() =>
                  updateOrAddModal('Membership Sales', {
                    modalTitle: 'Membership Sales',
                    showModal: false,
                  })
                }
                filterValue={filterValue}
              ></SummeryModalMembership>
            );
          } else if (item.type === 'Gift Card Sales') {
            return (
              <SummeryModalGiftcertificate
                open={item.configModal.showModal}
                onClose={() =>
                  updateOrAddModal('Gift Card Sales', {
                    modalTitle: 'Gift Card Sales',
                    showModal: false,
                  })
                }
                filterValue={filterValue}
              ></SummeryModalGiftcertificate>
            );
          }
        })}
    </>
  );
};
