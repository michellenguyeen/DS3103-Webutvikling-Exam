import axios from "axios";
import type { IFinance } from "../interfaces/IFinance";
import type {
  IDefaultResponse,
  IFinanceResponse,
} from "../interfaces/ResponseInterfaces";

const endpoint = "http://localhost:5031/api/finance";

const getFinanceById = async (id: number): Promise<IFinanceResponse> => {
  try {
    const response = await axios.get(`${endpoint}/${id}`);
    return {
      success: true,
      data: response.data,
    };
  } catch {
    return {
      success: false,
      data: null,
    };
  }
};

const putFinance = async (
  editedFinance: IFinance
): Promise<IDefaultResponse> => {
  try {
    const response = await axios.put(endpoint, editedFinance);
    return {
      success: true,
    };
  } catch {
    return {
      success: false,
    };
  }
};

export default { putFinance, getFinanceById };
