import axios, { AxiosError, AxiosResponse } from "axios";
import toast from "react-hot-toast";
import { getSession, removeSession } from "@/utils/methods";
import { BASE_URL } from "./constants";
import { removeItemLocalStorage } from "./localStorage";

const onRequest = async (config: any) => {
	const accessToken = await getSession("session-access");
	if (accessToken) {
		config.headers["Authorization"] = `Bearer ${accessToken}`;
	}
	return {
		baseURL: BASE_URL,
		"Content-Type": "application/json",
		accept: "application/json",
		...config,
	};
};

const onRequestError = (error: AxiosError) => {
	// console.error(`[request error] [${JSON.stringify(error)}]`)

	return Promise.reject(error);
};

const onResponse = (response: AxiosResponse) => {
	// console.info(`[response] [${JSON.stringify(response)}]`)
	// console.log('ccc', response)
	return response;
};

const onResponseError = async (error: any) => {
	if (error.status == 400) {
		for (let i in error.response.data) {
			toast.error(error.response.data[i][0]);
		}
	} else if (error.status == 401) {
		await removeSession("session-access");
		window.location.replace("/auth/signin");
	}

	return Promise.reject(error);
};
axios.interceptors.request.use(onRequest, onRequestError);
axios.interceptors.response.use(onResponse, onResponseError);

export const http = axios;
