import { AxiosInstance } from 'axios';
import type { route as ziggyRoute } from 'ziggy-js';

declare global {
    interface Window {
        axios: AxiosInstance;
        appLocale: string;
    }

    var route: typeof ziggyRoute;
}
