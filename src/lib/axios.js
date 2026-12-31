import axios from "axios";

import {
	getAccessToken,
	clearAccessToken,
	setAccessToken,
} from "./tokenManager";

import { triggerLocalLogout } from "./authEvents";

import { refresh } from "../features/auth/api/refreshApi";

const apiClient = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL,
	withCredentials: true,
	headers: {
		"Content-Type": "application/json",
	},
});

let refreshPromise = null;

const handleRefresh = () => {
	if (!refreshPromise) {
		refreshPromise = refresh()
			.then((result) => {
				const newAccessToken = result.data.accessToken;

				if (!newAccessToken) {
					throw new Error("Refresh response did not contain an access token");
				}

				setAccessToken(newAccessToken);

				return newAccessToken;
			})
			.finally(() => {
				refreshPromise = null;
			});
	}

	return refreshPromise;
};

apiClient.interceptors.request.use(
	(config) => {
		const accessToken = getAccessToken();

		if (accessToken && !config.url?.includes("/auth/")) {
			config.headers.Authorization = `Bearer ${accessToken}`;
		}

		// Allow Axios/browser to generate the multipart boundary for FormData uploads
		// instead of inheriting the default application/json Content-Type.
		if (config.data instanceof FormData) {
			if (typeof config.headers?.setContentType === "function") {
				config.headers.setContentType(null);
			} else if (config.headers) {
				delete config.headers["Content-Type"];
				delete config.headers["content-type"];
			}
		}

		return config;
	},
	(error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
	(response) => response,

	async (error) => {
		const originalRequest = error.config;

		if (error.response?.status === 401 && originalRequest?.skipRefresh) {
			const handled = triggerLocalLogout();

			if (!handled) {
				clearAccessToken();
				window.location.replace("/login");
			}

			return Promise.reject(error);
		}

		if (
			error.response?.status === 401 &&
			originalRequest &&
			!originalRequest._retry &&
			!originalRequest.skipRefresh &&
			!originalRequest.url?.includes("/auth/")
		) {
			originalRequest._retry = true;

			try {
				const newAccessToken = await handleRefresh();

				originalRequest.headers = originalRequest.headers || {};

				originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

				return apiClient(originalRequest);
			} catch (refreshError) {
				const handled = triggerLocalLogout();

				if (!handled) {
					clearAccessToken();
					window.location.replace("/login");
				}

				return Promise.reject(refreshError);
			}
		}

		return Promise.reject(error);
	},
);

export default apiClient;
