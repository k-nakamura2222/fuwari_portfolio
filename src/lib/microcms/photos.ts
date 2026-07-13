import { API_ENDPOINT } from "@/constants/api";
import { Photo } from "@/types/photo";

import { getList } from "./request";

export function getPhotos() {
  return getList<Photo>(API_ENDPOINT.PHOTOS);
}
