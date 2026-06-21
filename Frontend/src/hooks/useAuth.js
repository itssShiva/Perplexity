import { register, login, getMe } from '../Api/user.api';
import { useSelector, useDispatch } from 'react-redux';
import { setLoading, setUser, setError } from '../Slices/user.slice';

export const useAuth = () => {
    const dispatch = useDispatch();
    const { user, loading, error } = useSelector((state) => state.user);

    const handleRegister = async ({ username, email, password }) => {
        dispatch(setLoading(true))
        dispatch(setError(null))
        try {
            const data = await register({ username, email, password })
            dispatch(setUser(data.user))
            dispatch(setError(null))
            dispatch(setLoading(false))
            return data
        }
        catch (err) {
            dispatch(setError(err.response?.data?.message || err.message));
            dispatch(setLoading(false))
        }
    }

    const handleLogin = async ({ email, password }) => {
        dispatch(setLoading(true))
        dispatch(setError(null))
        try {
            const data = await login({ email, password })
            dispatch(setUser(data.user))
            dispatch(setError(null))
            dispatch(setLoading(false))
            return data
        }
        catch (err) {
            dispatch(setError(err.response?.data?.message || err.message));
            dispatch(setLoading(false))
        }
    }


    const handlegetMe = async () => {
        try {
            dispatch(setLoading(true))
            const data = await getMe()
            dispatch(setUser(data.user))
            dispatch(setLoading(false))

        } catch (error) {
            // 401 means user is simply not logged in — don't pollute the form error state
            if (error.response?.status !== 401) {
                dispatch(setError(error.response?.data?.message || error.message));
            }
            dispatch(setUser(null))
            dispatch(setLoading(false))
        }
    }


    return { handleLogin, handleRegister, handlegetMe, loading, error, user }
}

