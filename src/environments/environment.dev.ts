import {
  ApplicationEnvironment,
  DEV_APPLICATION_ENVIRONMENT,
} from 'sefa-ui-config';

export const environment: ApplicationEnvironment = {
  ...DEV_APPLICATION_ENVIRONMENT,
  serviceName: 'feature-flag-intranet-ui',
};
