import { useState, createContext, type ReactNode, useEffect } from "react";
import { type IAthlete } from "../interfaces/IAthlete";
import { type IAthleteContext } from "../interfaces/IAthleteContext";
import AthleteService from "../services/AthleteService";
import { type IDefaultResponse } from "../interfaces/ResponseInterfaces";

export const AthleteContext = createContext<IAthleteContext | null>(null);

interface Props {
  children: ReactNode;
}

export const AthleteProvider = ({ children }: Props) => {
  const [athletes, setAthletes] = useState<IAthlete[]>([]);

  useEffect(() => {
    setAthletesFromService();
  }, []);

  const setAthletesFromService = async () => {
    const response = await AthleteService.getAllAthletes();
    if (response.success && response.data != null) {
      setAthletes(response.data);
    }
  };

  const getAthleteById = async (id: number): Promise<IAthlete | null> => {
    const response = await AthleteService.getAthleteById(id);
    return response.data;
  };

  const getAthletesForPurchase = () => {
    return athletes.filter(a => a.purchaseStatus == false);
  };

  const saveAthlete = async (
    newAthlete: IAthlete,
    image: File
  ): Promise<IDefaultResponse> => {
    const response = await AthleteService.postAthlete(newAthlete, image);
    if (response.success && response.data != null) {
      await setAthletesFromService();
    }
    return response;
  };

  const editAthlete = async (
    editedAthlete: IAthlete
  ): Promise<IDefaultResponse> => {
    const response = await AthleteService.putAthlete(editedAthlete);
    if (response.success) {
      setAthletes(prev =>
        prev.map(a => (a.id === editedAthlete.id ? editedAthlete : a))
      );
    }
    return response;
  };

  const deleteAthlete = async (id: number): Promise<IDefaultResponse> => {
    const response = await AthleteService.deleteAthlete(id);
    if (response.success) {
      setAthletes(prev => prev.filter(a => a.id !== id));
    }
    return response;
  };

  const getAthleteQuantity = (): number => {
    return athletes.filter(a => a.purchaseStatus == true).length;
  };

  const getAthletesByName = async (name: string): Promise<IAthlete[]> => {
    const response = await AthleteService.getAthletesByName(name);
    if (response.success && response.data != null) {
      return response.data;
    } else {
      return [];
    }
  };

  return (
    <AthleteContext.Provider
      value={{
        athletes,
        getAthleteById,
        saveAthlete,
        editAthlete,
        getAthleteQuantity,
        getAthletesForPurchase,
        deleteAthlete,
        getAthletesByName,
      }}
    >
      {children}
    </AthleteContext.Provider>
  );
};
