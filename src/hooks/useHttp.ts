/* eslint-disable react-hooks/exhaustive-deps */
import { BASE_URL } from '@flyksoft/helpers/constants';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';
import { useCallback, useEffect, useState } from "react";
import { selectedBranchIdAtom } from 'store/jotai/branch';

interface RequestConfig {
	url: string;
	method?: "GET" | "POST" | "PATCH" | "DELETE";
	body?: any;
	upload?: boolean;
}

const useHttp = () => {
	const loginResponse = useAtomValue(loginResponseAtom);
	const branchId = useAtomValue(selectedBranchIdAtom);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<any>(null);
	const [abortController, setAbortController] =
		useState<AbortController | null>(null);

	useEffect(() => {
		return () => {
			if (abortController) {
				abortController.abort();
			}
		};
	}, [abortController]);

	const sendRequest = useCallback(
		async (
			{ url, method, body, upload = false }: RequestConfig,
			onSuccess: (res: any) => void
		) => {
			setLoading(true);
			setError(null);
			const abort = new AbortController();
			setAbortController(abort);

			if (!loginResponse?.accessToken) {
				throw new Error(`User not find!`);
			}

			let headers: Record<string, string> = {
				branchId: branchId!,
				token: loginResponse?.accessToken
			};
			if (!upload) headers["Content-Type"] = "application/json";

			try {
				const controller = new AbortController();
				abort.signal.addEventListener("abort", () => {
					controller.abort();
				});

				const response = await fetch(BASE_URL + url, {
					method: method || "GEt",
					headers: headers,
					body: body ? (upload ? body : JSON.stringify(body)) : undefined,
					signal: controller.signal,
				});

				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}

				const data = await response.json();
				onSuccess(data);
			} catch (err: any) {
				setError(err);
			} finally {
				setLoading(false);
			}
		},
		[]
	);
	return { sendRequest, error, loading };
};
export default useHttp;
