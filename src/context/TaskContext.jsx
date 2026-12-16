import { createContext } from "react";
import taskService from "../services/taskService";

export const TaskContext = createContext(null);

export function TaskProvider({ children }) {

    const addTask = async (data) => {

        return await taskService.createTask(data);
    };

    const editTask = async (id, data) => {

        return await taskService.updateTask(id, data);
    };

    const removeTask = async (id) => {

        return await taskService.deleteTask(id);
    };

    const changeStatus = async (id, status) => {

        return await editTask(id, { status });
    };

    const value = {
        addTask,
        editTask,
        removeTask,
        changeStatus
    };

    return (
        <TaskContext.Provider value={value}>
            {children}
        </TaskContext.Provider>
    );
}