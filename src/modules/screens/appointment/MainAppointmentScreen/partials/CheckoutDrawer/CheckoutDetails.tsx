import { Box } from '@mui/material';
import { useGetInvoiceDetail } from 'apis/Invoice/invoiceApi';

import GiftCertificate from './GiftCertificate';
import MembershipCheckoutComponent from './MembershipCheckoutComponent';
import PackageCheckoutComponent from './PackageCheckoutComponent';
import ProductCheckoutComponent from './ProductCheckoutComponent';
import ServiceCheckoutComponent from './ServiceCheckoutComponent';

const CheckoutDetails = ({ invoiceId }) => {
  const { data: invoiceDetails } = useGetInvoiceDetail(invoiceId);

  return (
    <Box>
      {invoiceDetails?.services?.map((service, index) => {
        return (
          <ServiceCheckoutComponent
            key={index}
            service={service}
            invoiceId={invoiceId}
          />
        );
      })}
      {invoiceDetails?.products.map((product, index) => {
        return (
          <ProductCheckoutComponent
            key={index}
            product={product}
            invoiceId={invoiceId}
          />
        );
      })}
      {invoiceDetails?.memberships.map((membership, index) => {
        return (
          <MembershipCheckoutComponent
            key={index}
            membership={membership}
            invoiceId={invoiceId}
          />
        );
      })}
      {invoiceDetails?.packages.map((packageItem, index) => {
        return (
          <PackageCheckoutComponent
            key={index}
            packageItem={packageItem}
            invoiceId={invoiceId}
          />
        );
      })}
      {invoiceDetails?.giftCertificates?.map((giftCertificate) => (
        <GiftCertificate
          invoiceId={invoiceId}
          giftCertificate={giftCertificate}
        />
      ))}
    </Box>
  );
};

export default CheckoutDetails;
