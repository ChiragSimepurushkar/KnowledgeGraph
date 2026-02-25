import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const postData = async (url, data) => {
    try {
        const response = await axios.post(BASE_URL + url, data, {
            withCredentials: true,
            headers: { 'Content-Type': 'application/json' }
        });
        return response.data;
    } catch (error) {
        return error.response?.data || { error: true, message: error.message };
    }
};

export const fetchDataFromApi = async (url) => {
    try {
        const response = await axios.get(BASE_URL + url, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        return error.response?.data || { error: true, message: error.message };
    }
};

export const putData = async (url, data) => {
    try {
        const response = await axios.put(BASE_URL + url, data, {
            withCredentials: true,
            headers: { 'Content-Type': 'application/json' }
        });
        return response.data;
    } catch (error) {
        return error.response?.data || { error: true, message: error.message };
    }
};
