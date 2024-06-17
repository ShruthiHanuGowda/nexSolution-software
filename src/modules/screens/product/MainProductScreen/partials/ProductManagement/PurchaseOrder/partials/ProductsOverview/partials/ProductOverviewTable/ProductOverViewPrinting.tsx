import { Box } from '@mui/system'
import { Ref, forwardRef } from 'react'
import { ProductPurchaseCheckoutPrint } from './printDocument'

const ProductOverViewPrinting = forwardRef((props: any, ref: Ref<HTMLDivElement>) => {

    return (
        <div ref={ref}>
            <Box >
                <ProductPurchaseCheckoutPrint id={props.id} purchaseOrdersDetails={props.data} />

            </Box>
        </div>
    )
})
export default ProductOverViewPrinting