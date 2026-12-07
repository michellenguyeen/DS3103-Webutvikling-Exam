import { type IFinance } from "./IFinance";
import type { IDefaultResponse } from "./ResponseInterfaces";

export interface IFinanceContext {
  finance: IFinance | null;
  updateFinance: (updatedFinance: IFinance) => Promise<IDefaultResponse>;
}
