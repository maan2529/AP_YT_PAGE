import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'https://acharyaprashant.org/api/v2',
    headers: {
        'Content-Type': 'application/json'
    }
});


export default axiosInstance;
