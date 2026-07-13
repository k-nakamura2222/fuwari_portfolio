/**
 * microCMS API 共通フィールド
 */
export interface MicroCMSContent {

  id: string;

  createdAt: string;

  updatedAt: string;

  publishedAt: string;

  revisedAt: string;

}

/**
 * microCMS画像
 */
export interface MicroCMSImage {

  url: string;

  width: number;

  height: number;

}

/**
 * microCMS 一覧取得
 */
export interface MicroCMSQueries {
  limit?: number;

  offset?: number;

  filters?: string;

  orders?: string;

  fields?: string;

  depth?: number;
};
