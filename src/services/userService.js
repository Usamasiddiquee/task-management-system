import { apiRequest } from "./api";

export const getRoleInfo = (role) => {

    const roles = {
        admin: {
            description: "Can manage all tasks and view all users."
        },
        user: {
            description: "Can manage only their own tasks."
        }
    };

    return roles[role] || null;
};

const userService = {

    // View Users
    async getUsers() {

        const result = await apiRequest("/users");

        return result.data;
    },

    // Update Profile
    async updateUser(id, data) {

        const result = await apiRequest(
            `/users/${id}`, "PUT", data
        );

        return result.data;
    }
};

export default userService;