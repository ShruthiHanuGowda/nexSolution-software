import { useRef, useState } from 'react';
import { MenuItem } from '@flyksoft/design/components';
import { FormControl } from '@flyksoft/design/components';
import { InputLabel } from '@flyksoft/design/components';
import { Select } from '@flyksoft/design/components';
import { ListSubheader } from '@mui/material';
import Menu from '@mui/material/Menu';

const ITEM_HEIGHT = 48;

export const SelectFilterCampaign = (props: { value: string, handleClick: (value: string) => void, boxRef: any, handleClose: () => void }) => {
  const [filterCampaignItems, setFilterCampaignItems] = useState([
    { value: 'Has or had appointment', disabled: true },
    { value: 'With service provider', disabled: false },
    { value: 'With service', disabled: false },
    { value: 'With service in category', disabled: false },
    { value: 'At location', disabled: false },
    { value: 'On date', disabled: false },
    { value: 'More than(x) days ago', disabled: false },
    { value: 'Customer', disabled: true },
    { value: 'Has future appointment', disabled: false },
    { value: 'Has no future appointment', disabled: false },
    { value: 'Profile created on', disabled: false },
    { value: 'Had first appointment on', disabled: false },
    { value: 'Spent more than', disabled: false },
    { value: 'Has membership', disabled: false },
  ])
  return (
    <FormControl sx={{ m: 1, width: '100%' }}>
      <Menu
        id="long-menu2"
        MenuListProps={{
          'aria-labelledby': 'long-button2',
        }}
        anchorEl={props.boxRef.current}
        open={true}
        onClose={() => console.log('kkkl')}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
            width: 'auto',
          },
        }}
        onChange={(value) => console.log('value: ', value)}
      >
        {filterCampaignItems.map((item) => <MenuItem onClick={() => { props.handleClick(item.value); props.handleClose() }} disabled={item.disabled}>{item.value}</MenuItem>)}
      </Menu>
    </FormControl>
  )
}