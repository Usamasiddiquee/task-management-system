import appConfig from "../config/appConfig";
import { STORAGE_KEYS } from "../config/constants";
import { getItem, removeItem } from "../utils/storage";

export async function apiRequest(
    endpoint,
    method = "GET",
    data = null,
    auth = true
) {
    const session = getItem(STORAGE_KEYS.SESSION);

    const headers = {
        "Content-Type": "application/json"
    };

    if (auth && session?.token) {
        headers["Authorization"] = `Bearer ${session.token}`;
    }

    const options = {
        method,
        headers
    };

    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(
        `${appConfig.apiUrl}${endpoint}`,
        options
    );

    const result = await response.json().catch(() => null);

    if (!response.ok || !result?.success) {

        if (
            response.status === 401 &&
            auth &&
            session?.token &&
            getItem(STORAGE_KEYS.SESSION)?.token === session.token
        ) {
            removeItem(STORAGE_KEYS.SESSION);

            window.dispatchEvent(
                new Event("session-expired")
            );
        }

        const error = new Error(
            result?.message || `API Error: ${response.status}`
        );

        error.status = response.status;

        throw error;
    }

    return result;
}