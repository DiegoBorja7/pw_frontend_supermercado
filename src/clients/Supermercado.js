import axios from 'axios';

const API_URL = '/api/v1/supermercado/'; // Asegúrate de que esta URL sea correcta según tu configuración de backend
const productos = "productos"

const URL_productos = `${API_URL}${productos}`;

const obtenerTodosLosProductos = async () => {
    try {
        const response = await axios.get(URL_productos);
        return response.data;
    } catch (error) {
        console.error('Error al obtener los productos:', error);
        throw error;
    }
};

export default { obtenerTodosLosProductos };