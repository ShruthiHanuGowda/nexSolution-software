import React, { useState } from 'react';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import { ArrowDown } from '@flyksoft/icons/svg';
import { ArrowUp } from '@flyksoft/icons/svg';
import { Body2 } from '@flyksoft/design';

interface IOptions {
  id: number;
  value: string;
  checked: boolean;
}

interface SelectMultipleChoiceProps {
  onChange: (id) => void;
  options: IOptions[];
  title: string;
  selectAll: () => void;
  deSelectAll: () => void;
}

export const SelectMultipleChoice: React.FC<SelectMultipleChoiceProps> = (props) => {
  const [showFirstGroup, setShowFirstGroup] = useState(false)
  return (
    <div>
      <div
        onClick={() => setShowFirstGroup(!showFirstGroup)} style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
        <Body2>
          {props.title}
        </Body2>
        {showFirstGroup ? <ArrowDown /> : <ArrowUp />}
      </div>

      <div style={{ display: showFirstGroup ? 'block' : 'none' }}>
        {props.options.map((i) => (
          <div
            onClick={() => props.onChange(i.id)}
            style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', cursor: 'pointer' }}
          >
            <Checkbox checked={i.checked} />
            <ListItemText primary={i.value} />
          </div>
        ))}
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
          <Body2 onClick={() => props.deSelectAll()} fontWeight={500} fontSize={12} sx={{ borderBottom: '1px solid black', width: 'fit-content', cursor: 'pointer' }}>
            Deselect all
          </Body2>
          <Body2 onClick={() => props.selectAll()} fontWeight={500} fontSize={12} sx={{ borderBottom: '1px solid black', width: 'fit-content', cursor: 'pointer' }} >
            Select all
          </Body2>
        </div>
      </div>
    </div>
  )
}