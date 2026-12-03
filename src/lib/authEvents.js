let logoutHandler = null;

export const registerLogoutHandler = (handler) => {
	logoutHandler = handler;

	return () => {
		if (logoutHandler === handler) {
			logoutHandler = null;
		}
	};
};

export const triggerLocalLogout = () => {
	if (logoutHandler) {
		logoutHandler();
		return true;
	}

	return false;
};
