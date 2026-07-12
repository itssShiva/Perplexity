import { register, login, getMe, logout } from '../Api/user.api';
import { useSelector, useDispatch } from 'react-redux';
import { setLoading, setUser, setError } from '../Slices/user.slice';
import { resetChat } from '../Slices/chat.slice';
import { toast } from 'react-toastify';

export const useAuth = () => {
    const dispatch = useDispatch();
    const { user, loading, error } = useSelector((state) => state.user);

    const handleRegister = async ({ username, email, password }) => {
        dispatch(setLoading(true))
        dispatch(setError(null))
        try {
            const data = await register({ username, email, password })
            dispatch(setLoading(false))
            return data
        }
        catch (err) {
            const message = err.response?.data?.message || err.message;
            dispatch(setError(message));
            dispatch(setLoading(false));
            toast.error(message);
            throw err;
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
            const message = err.response?.data?.message || err.message;
            dispatch(setError(message));
            dispatch(setLoading(false));
            toast.error(message);
            throw err;
        }
    }

    const handleLogout = async () => {
        try {
            await logout();
            dispatch(setUser(null));
            dispatch(resetChat());
            toast.success("Logged out successfully!");
        } catch (err) {
            const message = err.response?.data?.message || err.message;
            toast.error(message);
        }
    }

    const handlegetMe = async () => {
        try {
            dispatch(setLoading(true))
            const data = await getMe()
            dispatch(setUser(data.user))
            dispatch(setLoading(false))
        } catch (error) {
            if (error.response?.status !== 401) {
                dispatch(setError(error.response?.data?.message || error.message));
            }
            dispatch(setUser(null))
            dispatch(setLoading(false))
        }
    }

    return { handleLogin, handleRegister, handleLogout, handlegetMe, loading, error, user }
}

