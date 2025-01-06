import { ThemeProvider } from '@flyksoft/design/theme';
import AutoPrint from '@flyksoft/modules/Components/AutoPrint';
import ErrorSnakeBars from '@flyksoft/modules/Components/ErrorAndSuccessMessages/ErrorSnakeBars';
import SuccessSnakeBars from '@flyksoft/modules/Components/ErrorAndSuccessMessages/SuccessSnakeBars';
import Loading from '@flyksoft/modules/Components/Loading';
import { router } from '@flyksoft/routes';
import '@flyksoft/static/index.css';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ClickToComponent } from 'click-to-react-component';
import { Provider as JotaiProvider } from 'jotai';
import React, { createContext, Suspense, useState } from "react";
import { QueryClient, QueryClientProvider } from 'react-query';
import { RouterProvider } from 'react-router-dom';
import Authentication from './Authentication';

import './index.css';
// Define the shape of the context
interface AppContextType {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  resultFormData: string;
  setResultFormData: React.Dispatch<React.SetStateAction<string>>;
  displayFormList: any
  setDisplayFormList: any
  displayformDetails: any
  setDisplayformDetails: any
  formListId: any
  setFormListId: any
  isEditing: any
  setIsEditing: any
  isFormVisible: any
  setFormVisible: any
  formDetails: any,
  setFormDetails: any,
  detail: any,
  setDetail: any,
  createdVal: any,
  setCreatedVal: any,
  addEmployeeList: any,
  setAddEmployeeList: any,
  extractFileName: any,
  setExtractFileName: any,
  originalSubtotal: any,
  setOriginalSubtotal: any,
  calculatedSubtotal: any,
  setCalculatedSubtotal: any,
  extractFileURL: any,
  setExtractFileURL: any,
  printUpdatedData: any,
  setPrintUpdatedData: any,
  showAddCustomer: any,
  setShowAddCustomer: any,
  query: any,
  setQuery: any,
  showDashboardSale: any,
  setshowDashboardSale: any
}

// Create the context
export const AppContext = createContext<AppContextType | undefined>(undefined);

interface FormData {
  name: string;
  description: string;
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      cacheTime: 60 * 60 * 1000,
      retry: 1,
    },
    mutations: {
      retry: 1,
    },
  },
});

export const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({ name: '', description: '' });
  const [resultFormData, setResultFormData] = useState<string>("");
  const [displayFormList, setDisplayFormList] = useState([])
  const [displayformDetails, setDisplayformDetails] = useState([])
  const [formListId, setFormListId] = useState([])
  const [isEditing, setIsEditing] = useState(false);
  const [isFormVisible, setFormVisible] = useState(false);
  const [formDetails, setFormDetails] = useState({
    name: '',
    description: '',
  });
  const [detail, setDetail] = useState("");
  const [createdVal, setCreatedVal] = useState("");
  const [addEmployeeList, setAddEmployeeList] = useState("");
  const [extractFileName, setExtractFileName] = useState<string[]>([]);
  const [originalSubtotal, setOriginalSubtotal] = useState<number>();
  const [calculatedSubtotal, setCalculatedSubtotal] = useState<number>();
  const [extractFileURL, setExtractFileURL] = useState<string[]>([]);
  const [printUpdatedData, setPrintUpdatedData] = useState<any>();
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showDashboardSale, setshowDashboardSale] = useState({ currencyType: "", salesAmount: "" });
  const [query, setQuery] = useState('');

  return (
    <AppContext.Provider value={{ showDashboardSale, setshowDashboardSale, query, setQuery, showAddCustomer, setShowAddCustomer, printUpdatedData, setPrintUpdatedData, extractFileURL, setExtractFileURL, originalSubtotal, setOriginalSubtotal, calculatedSubtotal, setCalculatedSubtotal, extractFileName, setExtractFileName, addEmployeeList, setAddEmployeeList, createdVal, setCreatedVal, detail, setDetail, formDetails, setFormDetails, formData, setFormData, resultFormData, setResultFormData, displayFormList, setDisplayFormList, displayformDetails, setDisplayformDetails, formListId, setFormListId, isEditing, setIsEditing, isFormVisible, setFormVisible }}>
      <QueryClientProvider client={queryClient}>
        <JotaiProvider>
          <Authentication>
            <ThemeProvider>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <ClickToComponent />
                <ErrorSnakeBars />
                <AutoPrint />
                <SuccessSnakeBars />
                <Suspense fallback={<Loading />}>
                  <RouterProvider router={router} />
                </Suspense>
              </LocalizationProvider>
            </ThemeProvider>
          </Authentication>
        </JotaiProvider>
      </QueryClientProvider>
    </AppContext.Provider >
  );
};

