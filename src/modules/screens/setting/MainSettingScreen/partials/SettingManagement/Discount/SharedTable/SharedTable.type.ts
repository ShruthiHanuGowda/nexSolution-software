import { ReactNode } from "react";

export interface IDropMenueItem {
  lable: string;
  icon: ReactNode;
  onClick: () => void;
}

export interface ITableHeader {
  Date: string;
  Name: string;
  CreatedBy: string;
  DateRange: string;
  Status: string;
  Revenue: string;
}

export interface ITableOverviewProps {
  rows: ITableHeader[];
  DropMenueItems: IDropMenueItem[];
}