export type UserRole = 'admin' | 'employee' | 'parent';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
}

// Mock users for different roles
const MOCK_USERS: Record<string, User> = {
    'admin@pause-calin.fr': { id: '1', name: 'Administrateur', email: 'admin@pause-calin.fr', role: 'admin' },
    'nurse@pause-calin.fr': { id: '2', name: 'Sophie (Infirmière)', email: 'nurse@pause-calin.fr', role: 'employee' },
    'parent@pause-calin.fr': { id: '3', name: 'M. et Mme Dupont', email: 'parent@pause-calin.fr', role: 'parent' },
};

export async function login(email: string, password: string): Promise<User | null> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (password === 'password') { // Super secure password!
        return MOCK_USERS[email] || null;
    }
    return null;
}
