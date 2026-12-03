import { useMutation } from "@tanstack/react-query";

import { signout } from "../api/authApi";
import { triggerLocalLogout } from "../../../lib/authEvents";

export const useSignout = () => {
	return useMutation({
		mutationFn: signout,

		onSettled: () => {
			triggerLocalLogout();
		},
	});
};
