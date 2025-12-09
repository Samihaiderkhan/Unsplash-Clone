import axios from "axios";
import { useEffect, useState } from "react";
 const useAxios = (parm) => {
    const [response, setResponse] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    axios.defaults.baseURL = 'https://api.unsplash.com'

    const fetchdata = async (url) => {
        setLoading(true);
        try {
            const res = await axios(
                url
            );
            setResponse(res.data.results);
            setLoading(false);
        } catch (err) {
            setError(err);
            setLoading(false);
        }
    };
    useEffect(()=> {
        fetchdata(parm);
    },[parm])


    return { response, loading, error , fetchdata:url => fetchdata(url)}
}

export default useAxios;