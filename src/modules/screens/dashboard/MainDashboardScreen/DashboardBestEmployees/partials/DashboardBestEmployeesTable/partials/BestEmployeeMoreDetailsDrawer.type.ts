export type BestEmployeeMoreDetailsDrawerProps = {
  open: boolean;
  onClose: () => void;
  data:
    | {
        id: string;
        name: string;
        image: string;
        createdAt: string;
        hoursOfWork: number;
        servicesDone: number;
        phone: { prefix: string; number: string };
        email: string;
      }
    | undefined;
};
