import { useState } from 'react';

import { Divider, InputText } from '@flyksoft/design/components';

import AddNewCustomer from './NewEntryWaitlist/AddNewCustomer';
import { RequestedTimes } from './NewEntryWaitlist/RequestedTimes';
import SearchandShowCustomer from './NewEntryWaitlist/SearchandShowCustomer';
import AddServiceMenu from './AddServiceMenu';

const NewEntryWaitlist = () => {
  const [note, setNote] = useState('');

  const [showAddCustomer, setShowAddCustomer] = useState(false);

  return (
    <>
      {showAddCustomer ? (
        <AddNewCustomer onClose={() => setShowAddCustomer(false)} />
      ) : (
        <SearchandShowCustomer setShowAddCustomer={setShowAddCustomer} />
      )}

      <Divider />
      <RequestedTimes />

      <Divider sx={{ pt: 3 }} />

      <AddServiceMenu />

      <Divider sx={{ pt: 3 }} />

      <InputText
        sx={{
          pt: 2,
          mt: 2,
          px: { lg: 3, xs: 4 },
        }}
        size='small'
        variant='outlined'
        value={note}
        placeholder='Add note'
        onChange={(e) => {
          setNote(e.target.value);
          setWaitlistFilter((prevFilter) => ({
            ...prevFilter,
            note: e.target.value,
          }));
        }}
      />
    </>
  );
};

export default NewEntryWaitlist;
