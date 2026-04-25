interface AuthState {   
    isSignedin: boolean;
    userName: string | null;
    userId: string | null;
}

type AuthContext = {
    isSignedin: boolean;
    userName: string | null;
    userId: string | null;
    refresAuth : () => Promise<boolean>;
    signIn : () => Promise<boolean>;
    signOut : () => Promise<boolean>;
}