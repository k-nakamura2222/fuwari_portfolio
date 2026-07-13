import { API_ENDPOINT } from "@/constants/api";
import { Home } from "@/types/home";

import { getList } from "./request";


export const getHome =
    () => getSingleton<Home>(
        API_ENDPOINT.HOME
    );
