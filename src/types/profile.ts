export interface Career {
  year: string;

  text: string;
};


export interface SocialLink {
  name: string;

  url: string;
};


export interface Profile extends MicroCMSContent {
  profileImage: MicroCMSImage;

  name: string;

  nameEn?: string;

  catchCopy?: string;

  biography: string;

  career: Career[];

  genres?: string[];

  service?: string;

  location?: string;

  socialLinks?: SocialLink[];

  contactURL?: string;
}
