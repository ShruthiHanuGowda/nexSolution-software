import React from 'react';
import { SearchSvg } from '@flyksoft/icons/svg/common/SearchSvg';
import styles from './ACF.module.css';

const options = [
  {
    category: 'Nails',
    subcategories: ['Manicure', 'Pedicure'],
  },
  {
    category: 'Skin Care',
    subcategories: ['Facial Treatment', 'Acne Treatment'],
  },
  {
    category: 'Hair Treatment',
    subcategories: ['Haircut', 'Coloring', 'Styling'],
  },
];

export const AutoCompleteFlyksoft = () => {
  return (
    <div className={styles.container}>
      <div className={styles.searchPart}>
        <SearchSvg />
        <input value='' onChange={() => console.log('searching')} />
      </div>
      <div className={styles.info}>
        {options.map((option) => {
          return (
            <div>
              <div>{option.category}</div>
              {option.subcategories.map((subs) => (
                <div>{subs}</div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};
