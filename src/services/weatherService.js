import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHERSTACK_API_KEY;
const BASE_URL = import.meta.env.VITE_WEATHERSTACK_BASE_URL;

const apiClient = axios.create({
    baseURL: BASE_URL,
    params: {
        access_key: API_KEY,
    },
});

export const weatherService = {
    getCurrent: async (query) => {
        const response = await apiClient.get('/current', {
            params: { query },
        });
        return response.data;
    },

    getForecast: async (query, days = 7) => {
        const response = await apiClient.get('/forecast', {
            params: { query, forecast_days: days },
        });
        return response.data;
    },

    getHistorical: async (query, date) => {
        const response = await apiClient.get('/historical', {
            params: { query, historical_date: date },
        });
        return response.data;
    },

    getMarine: async (query) => {
        const response = await apiClient.get('/marine', {
            params: { query, marine: 1 },
        });
        return response.data;
    },

    autocomplete: async (query) => {
        // Note: Weatherstack documentation mentions location lookup, often via 'autocomplete' or similar behavior in query
        // For now, we'll use it as a general search if a specific endpoint isn't found
        const response = await apiClient.get('/autocomplete', {
            params: { query },
        });
        return response.data;
    }
};
