export interface AppSettings {

  sidenavOpened: boolean;
  sidenavCollapsed: boolean;

}

export const defaults: AppSettings = {
  sidenavOpened: false,
  sidenavCollapsed: false,
};

export const environment = {
  apiUrl: 'http://localhost:8081'
};
