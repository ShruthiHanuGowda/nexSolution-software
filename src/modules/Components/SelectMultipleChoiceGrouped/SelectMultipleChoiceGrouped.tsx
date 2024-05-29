import React from 'react';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';

import { Body2 } from '@flyksoft/design';
import { ArrowRight } from '@flyksoft/icons/svg';
interface IService {
  name: string;
  id: string;
}
interface IOption {
  name: string;
  id: string;
  services: IService[];
}

interface SelectMultipleChoiceProps {
  onChange: (id) => void;
  options: IOption[];
  selected: IOption[];
  title: string;
  selectAll: () => void;
  deSelectAll: () => void;
  showGroupHandler: (id: string) => void;
  type: string;
}

export const SelectMultipleChoiceGrouped: React.FC<
  SelectMultipleChoiceProps
> = (props) => {
  console.log('props.options: ', props.options);
  return (
    <div style={{ maxHeight: '400px', overflowY: 'scroll' }}>
      {props.options.map((option) => {
        return (
          <div
            onClick={() => {
              console.log('biology');
              props.showGroupHandler(option.id);
            }}
            style={{ color: 'black !important', cursor: 'pointer' }}
          >
            <MenuItem
              disabled={true}
              key={option.id}
              sx={{ py: 0, color: 'black !important' }}
            >
              <ListItemText sx={{ color: 'black' }} primary={option.name} />
              <ArrowRight />
            </MenuItem>
            {option.show &&
              option.services.map((service) => {
                return (
                  <MenuItem
                    disabled={false}
                    onClick={(e) => {
                      e.stopPropagation();
                      props.onChange(service);
                    }}
                    key={service.id}
                    value={service.id}
                    sx={{ py: 0 }}
                  >
                    <Checkbox
                      checked={props.selected.some(
                        (sel) => sel.id === service.id
                      )}
                    />
                    <ListItemText primary={service.name} />
                  </MenuItem>
                );
              })}
          </div>
        );
      })}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          margin: '1rem',
        }}
      >
        <Body2
          onClick={() => props.deSelectAll()}
          fontWeight={500}
          fontSize={12}
          sx={{
            borderBottom: '1px solid black',
            width: 'fit-content',
            cursor: 'pointer',
          }}
        >
          Deselect all
        </Body2>
        <Body2
          onClick={() => props.selectAll()}
          fontWeight={500}
          fontSize={12}
          sx={{
            borderBottom: '1px solid black',
            width: 'fit-content',
            cursor: 'pointer',
          }}
        >
          Select all
        </Body2>
      </div>
    </div>
  );
};
