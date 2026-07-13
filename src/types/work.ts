export interface Work extends MicroCMSContent {

    title: string;

    description: string;

    thumbnail: MicroCMSImage;

    photos: Photo[];

    category?: string;

    order?: number;

}
