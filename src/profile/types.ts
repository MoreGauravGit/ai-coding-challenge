export type ProfileFormValues = {
  displayName: string;
  phone: string;
  website: string;
  bio: string;
};

export type ProfileField = keyof ProfileFormValues;

export type ProfileFieldErrors = Partial<Record<ProfileField, string>>;
