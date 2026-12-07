import { type IAthlete } from "./IAthlete";
import type { IDefaultResponse } from "./ResponseInterfaces";

export interface IAthleteContext {
  athletes: IAthlete[];
  getAthleteById: (id: number) => Promise<IAthlete | null>;
  saveAthlete: (newAthlete: IAthlete, image: File) => Promise<IDefaultResponse>;
  editAthlete: (editedAthlete: IAthlete) => Promise<IDefaultResponse>;
  getAthleteQuantity: () => number;
  getAthletesForPurchase: () => IAthlete[];
  deleteAthlete: (id: number) => Promise<IDefaultResponse>;
  getAthletesByName: (name: string) => Promise<IAthlete[]>;
}
