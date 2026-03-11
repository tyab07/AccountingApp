import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000/api', // Connects to local Node.js backend
    headers: {
        'Content-Type': 'application/json'
    }
});

// Fetch all persons
export const getPersons = async () => {
    const response = await api.get('/persons');
    return response.data;
};

// Create a new person
export const createPerson = async (data) => {
    const response = await api.post('/persons', data);
    return response.data;
};

// Update existing person (set new amount or add amount)
export const updatePerson = async (id, data) => {
    const response = await api.put(`/persons/${id}`, data);
    return response.data;
};

// Delete a person
export const deletePerson = async (id) => {
    const response = await api.delete(`/persons/${id}`);
    return response.data;
};

export default api;
