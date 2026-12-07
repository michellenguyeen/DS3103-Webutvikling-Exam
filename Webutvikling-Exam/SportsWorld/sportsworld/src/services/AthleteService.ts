import axios from "axios";
import type { IAthlete } from "../interfaces/IAthlete";
import type {
  IDefaultResponse,
  IAthleteListResponse,
  IAthleteItemResponse,
} from "../interfaces/ResponseInterfaces";

const endpoint = "http://localhost:5031/api/athlete";
const endpointImageUpload = "http://localhost:5031/api/imageupload";

const getAllAthletes = async (): Promise<IAthleteListResponse> => {
  try {
    const response = await axios.get(endpoint);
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

const getAthleteById = async (id: number): Promise<IAthleteItemResponse> => {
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

const getAthletesByName = async (
  name: string
): Promise<IAthleteListResponse> => {
  try {
    const response = await axios.get(`${endpoint}/GetByName/${name}`);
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

const postAthlete = async (
  newAthlete: IAthlete,
  image: File
): Promise<IAthleteItemResponse> => {
  try {
    const response = await axios.post(endpoint, newAthlete);

    const formData = new FormData();
    formData.append("file", image);

    const response2 = await axios({
      url: endpointImageUpload,
      method: "POST",
      data: formData,
      headers: { "Content-Type": "multipart/form-data" },
    });

    formData.delete("file");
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

const putAthlete = async (
  editedAthlete: IAthlete
): Promise<IDefaultResponse> => {
  try {
    const response = await axios.put(endpoint, editedAthlete);
    return {
      success: true,
    };
  } catch {
    return {
      success: false,
    };
  }
};

const deleteAthlete = async (id: number) => {
  try {
    const response = await axios.delete(`${endpoint}/${id}`);
    return {
      success: true,
    };
  } catch {
    return {
      success: false,
    };
  }
};

export default {
  getAllAthletes,
  getAthleteById,
  postAthlete,
  putAthlete,
  deleteAthlete,
  getAthletesByName,
};
