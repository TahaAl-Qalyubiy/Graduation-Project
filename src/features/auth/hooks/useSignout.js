import { useMutation } from "@tanstack/react-query";

import { signout } from "../api/authApi";
import { triggerLocalLogout } from "../../../lib/authEvents";
import { clearAccessToken } from "../../../lib/tokenManager";

let signoutPromise = null;

const performSignout = () => {
	if (!signoutPromise) {
		signoutPromise = signout().finally(() => {
			signoutPromise = null;
		});
	}

	return signoutPromise;
};

export const useSignout = () => {
	return useMutation({
		mutationFn: performSignout,

		onSettled: () => {
			const handled = triggerLocalLogout();

			if (!handled) {
				clearAccessToken();
				window.location.replace("/login");
			}
		},
	});
};
