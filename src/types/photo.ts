export interface Photo extends MicroCMSContent {

    image: MicroCMSImage;

    title?: string;

    description?: string;

    featured: boolean;

    displayOrder?: number;

    tags?: string[];

}
