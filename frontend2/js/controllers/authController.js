import { login as loginRequest, setUser } from '../models/userModel.js?v=20260428';

export async function login(username, password) {
    if (!username || !password) {
        throw new Error('Champs vides');
    }

    const response = await loginRequest({
        username,
        password,
    });

    if (!response.status) {
        throw new Error(response.data?.message || 'Identifiants incorrects');
    }

    const user = response.data?.user || {};
    setUser({
        ...user,
        displayName:
            [user.firstName, user.lastName].filter(Boolean).join(' ').trim() ||
            user.username ||
            username,
    });

    return true;
}
