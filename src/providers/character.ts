import axios from "axios";

const api = axios.create({
    baseURL: '/api',
});

const getCharacters = async (page: number = 1) => {
    try {
        const response = await api.get(`/character/?page=${page}`);
        console.log("Fetched characters:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching characters:", error);
        throw error;
    }
}

export { getCharacters };