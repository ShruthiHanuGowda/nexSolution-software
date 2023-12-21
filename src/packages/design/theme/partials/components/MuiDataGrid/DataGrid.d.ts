import { ReactNode } from 'react';
import {
  DataGridPropsWithoutDefaultValue,
  GridBaseColDef,
} from '@mui/x-data-grid/internals';

export declare module '@mui/x-data-grid' {
  export interface GridColDef extends GridBaseColDef {
    componentType?: 'SIMPLE' | 'LINK' | 'TAG' | 'PRICE' | 'DATE' | 'ACTIONS';
    id: string | number;
    visibility?: boolean;
  }
  export interface DataGridProps extends DataGridPropsWithoutDefaultValue {
    componentType?: string;
    grouped?: boolean;
    hideToolbar?: boolean;
    hideTable?: boolean;
    toolbarWidget?: ReactNode;
    checkboxSelection: boolean;
    columns: readonly GridColDef[];
  }
}
