import {
  ApplicationEnvironment,
  PROD_APPLICATION_ENVIRONMENT,
} from 'sefa-ui-config';

export const environment: ApplicationEnvironment = {
  ...PROD_APPLICATION_ENVIRONMENT,
  serviceName: 'feature-flag-intranet-ui',
};
