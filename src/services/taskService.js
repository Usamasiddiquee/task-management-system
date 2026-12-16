import { apiRequest } from "./api";

const taskService = {

    // View Tasks
    async getTasks(filters = {}) {

        const params = new URLSearchParams(filters);

        const result = await apiRequest(
            `/tasks?${params.toString()}`
        );

        return result.data;
    },

    // View Single Task
    async getTaskById(id) {

        const result = await apiRequest(`/tasks/${id}`);

        return result.data;
    },

    // Add Task
    async createTask(data) {

        const result = await apiRequest(
            "/tasks", "POST", data
        );

        return result.data;
    },

    // Update Task
    async updateTask(id, data) {

        const result = await apiRequest(
            `/tasks/${id}`, "PUT", data
        );

        return result.data;
    },

    // Delete Task
    async deleteTask(id) {

        const result = await apiRequest(
            `/tasks/${id}`, "DELETE"
        );

        return result;
    }
};

export default taskService;