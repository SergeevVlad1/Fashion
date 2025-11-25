import axios, { type AxiosRequestConfig } from "axios";

export enum EMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
}

interface IResponseOptions<Data = unknown> {
  url: string;
  method: EMethod;
  data?: Data;
  headers?: Record<string, string>;
}

export const ResponseHandler = async (options: IResponseOptions) => {
  const { method, url, data, headers } = options;

  const config: AxiosRequestConfig = {
    headers,
    url,
    method,
    data,
  };
  const response = await axios(config);
  return response.data;
};
