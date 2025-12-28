export enum LoadingDataFor {
  PHONE,
  GOOGLE,
}

export type LoadingData = {
  isLoading: boolean;
  dataFor: LoadingDataFor;
};
