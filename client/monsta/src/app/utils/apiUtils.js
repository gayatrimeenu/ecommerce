import axios from 'axios';

const apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;

// Home Product API with feature functionality
export const getHomeProducts = async (productType = 1) => {
    try {
        const response = await axios.get(`${apiBaseUrl}home/home-product?type=${productType}`);
        return {
            success: true,
            data: response.data.data || [],
            staticPath: response.data.staticPath || '',
            message: 'Products fetched successfully'
        };
    } catch (error) {
        console.error('Error fetching home products:', error);
        return {
            success: false,
            data: [],
            staticPath: '',
            message: error.response?.data?.message || 'Failed to fetch products'
        };
    }
};

// Get slider data
export const getSliderData = async () => {
    try {
        const response = await axios.get(`${apiBaseUrl}home/slider`);
        return {
            success: true,
            data: response.data.data || [],
            staticPath: response.data.staticPath || '',
            message: 'Slider data fetched successfully'
        };
    } catch (error) {
        console.error('Error fetching slider data:', error);
        return {
            success: false,
            data: [],
            staticPath: '',
            message: error.response?.data?.message || 'Failed to fetch slider data'
        };
    }
};

// Get category data
export const getCategoryData = async () => {
    try {
        const response = await axios.get(`${apiBaseUrl}home/category`);
        return {
            success: true,
            data: response.data.data || [],
            staticPath: response.data.staticPath || '',
            message: 'Category data fetched successfully'
        };
    } catch (error) {
        console.error('Error fetching category data:', error);
        return {
            success: false,
            data: [],
            staticPath: '',
            message: error.response?.data?.message || 'Failed to fetch category data'
        };
    }
}; 