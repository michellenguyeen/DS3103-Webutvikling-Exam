import { useState, createContext, type ReactNode, useEffect } from "react";
import { type IFinance } from "../interfaces/IFinance";
import { type IFinanceContext } from "../interfaces/IFinanceContext";
import FinanceService from "../services/FinanceService";
import { type IDefaultResponse } from "../interfaces/ResponseInterfaces";

export const FinanceContext = createContext<IFinanceContext | null>(null);

interface Props {
  children: ReactNode;
}

export const FinanceProvider = ({ children }: Props) => {
  const [finance, setFinance] = useState<IFinance | null>(null);

  useEffect(() => {
    const setFinanceFromService = async () => {
      const response = await FinanceService.getFinanceById(1);
      if (response.success === true && response.data != null) {
        setFinance(response.data);
      }
    };
    setFinanceFromService();
  }, []);

  const updateFinance = async (
    updatedFinance: IFinance
  ): Promise<IDefaultResponse> => {
    const response = await FinanceService.putFinance(updatedFinance);

    if (response.success) {
      setFinance(updatedFinance);
    }
    return response;
  };

  return (
    <FinanceContext.Provider value={{ finance, updateFinance }}>
      {children}
    </FinanceContext.Provider>
  );
};
