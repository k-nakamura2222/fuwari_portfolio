import {
  MicroCMSQueries,
  MicroCMSListResponse,
} from "microcms-js-sdk";

import { microcmsClient } from "./client";

import { REVALIDATE_SECONDS } from "./config";

/**
 * 一覧取得
 */
export async function getList<T>(
  endpoint: string,
  queries?: MicroCMSQueries,
) {
  return microcmsClient.getList<T>({
    endpoint,
    queries,
    customRequestInit: {
      next: {
        revalidate: CACHE.REVALIDATE_SECONDS,
      },
    },
  });
}

/**
 * 詳細取得
 */
export async function getDetail<T>(
  endpoint: string,
  contentId: string,
  queries?: MicroCMSQueries,
) {
  return microcmsClient.getListDetail<T>({
    endpoint,
    contentId,
    queries,
    customRequestInit: {
      next: {
        revalidate: REVALIDATE_SECONDS,
      },
    },
  });
}

export async function getSingleton<T>(endpoint: string) {
  const response = await getList<T>(endpoint, { limit: 1 });

  if (response.contents.length === 0) {
    throw new Error(`${endpoint} has no published content.`);
  }

  return response.contents[0];
}
