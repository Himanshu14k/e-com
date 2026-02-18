import networkUtils from '../helper/networkUtils';
import { setLoaderOff, setLoaderOn } from '../helper/commonFunction';

export const managerApiCall = async (
    initialCall,
    payload,
    onSuccess = () => { },
    OnFail,
) => {
    const isConnected = await networkUtils();
    if (isConnected) {
        try {
            setLoaderOn();

            const response = await initialCall(payload);
            console.log('API Response:', response);

            if (
                response?.data?.status === 1 ||
                response?.isSuccess ||
                response?.data?.status ||
                response?.data?.success ||
                (response?.data && !response?.error) // Fallback for APIs that just return data
            ) {
                onSuccess(response.data);
            } else if (response?.error) {
                console.error('API Error:', response.error);
                if (OnFail) {
                    OnFail(response);
                } else {
                    const errorMessage =
                        response?.error?.data?.message ||
                        'Something went wrong';
                    throw new Error(errorMessage);
                }
            } else {
                if (OnFail) {
                    OnFail(response);
                } else {
                    throw new Error('Unexpected response format');
                }
            }
        } catch (err) {
            if (OnFail) {
                OnFail(err);
            } else {
                throw err;
            }
        } finally {
            setLoaderOff();
        }
    } else {
        throw new Error('Please check your internet connection.');
    }
};
