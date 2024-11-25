export type CustomerOverviewAccordionProps = {
  title?: string;
  accordionSummary: string;
  email: string;
  phoneNumber: string;
  membership?: string;
  id?: string;
  setSelectDeleteCustomer?: ({ id, name }: { id: string, name: string }) => void;
};
