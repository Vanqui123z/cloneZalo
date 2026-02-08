import axiosClient from "../utils/axiosClient";

export const userService = {
    getAllUser(){
        return axiosClient.get("/users/all");
    }

}