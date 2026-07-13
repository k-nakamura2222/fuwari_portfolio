import { API_ENDPOINT } from "@/constants/api";
import { Work } from "@/types/work";

import {
  getDetail,
  getList,
} from "./request";

export function getWorks() {
  return getList<Work>(API_ENDPOINT.WORKS);
}

export function getWork(id: string) {
  return getDetail<Work>(
    API_ENDPOINT.WORKS,
    id,
  );
}
