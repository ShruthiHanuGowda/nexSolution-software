import { useEffect } from 'react';
import { useRecoilState } from 'recoil';

import { Box } from '@flyksoft/design';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import { AddCustomerFormBox } from './partials';

const AddCustomerScreen = () => {
  const [, setHeaderTitle] = useRecoilState(headerTitleAtom);
  useEffect(() => {
    setHeaderTitle({
      title: 'Customer',
      subTitle: 'add customer',
      describe: '',
    });
  }, []);
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
    >
      <AddCustomerFormBox />
    </Box>
  );
};

export default AddCustomerScreen;
