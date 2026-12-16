import { apiRequest } from "./api";

const dashboardService = {

    async getStats() {

        const result = await apiRequest("/dashboard/stats");

        return result.data;
    }
};

export default dashboardService;