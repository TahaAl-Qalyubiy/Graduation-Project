export const getApiErrorMessage = (error) => {
	// Error returned by backend
	const data = error?.response?.data;

	if (typeof data?.message === "string" && data.message.trim()) {
		return data.message;
	}

	if (typeof data?.error === "string" && data.error.trim()) {
		return data.error;
	}

	if (Array.isArray(data?.errors) && data.errors.length > 0) {
		const firstError = data.errors[0];
		if (typeof firstError === "string" && firstError.trim()) {
			return firstError;
		}
		if (typeof firstError?.message === "string" && firstError.message.trim()) {
			return firstError.message;
		}
		if (typeof firstError?.msg === "string" && firstError.msg.trim()) {
			return firstError.msg;
		}
	}

	if (error?.response) {
		return `Request failed with status ${error.response.status}.`;
	}

	// Request sent but no response received
	if (error?.request) {
		return "Unable to connect to the server. Please try again.";
	}

	// Unexpected error
	return "Something went wrong. Please try again.";
};
