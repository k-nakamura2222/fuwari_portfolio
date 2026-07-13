export type Activity = {
  title: string;

  description: string;

  image?: MicroCMSImage;

  link?: string;
};


export interface Home extends MicroCMSContent {

  heroImage: MicroCMSImage;

  heroTitle: string;

  heroDescription?: string;


  featuredWorks: Work[];

  featuredPhotos: Photo[];


  activities: Activity[];


  contactText?: string;

  contactURL?: string;
};
