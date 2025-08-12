import {
  ApplicationEnvironment,
  LOCAL_APPLICATION_ENVIRONMENT,
} from 'sefa-ui-config';

export const environment: ApplicationEnvironment = {
  ...LOCAL_APPLICATION_ENVIRONMENT,
  serviceName: 'feature-flag-intranet-ui',
};
