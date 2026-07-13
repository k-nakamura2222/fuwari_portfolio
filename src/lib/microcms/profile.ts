import { API_ENDPOINT } from "@/constants/api";
import { Profile } from "@/types/profile";

import { getList } from "./request";

export const getProfile =
    () => getSingleton<Profile>(
        API_ENDPOINT.PROFILE
    );
