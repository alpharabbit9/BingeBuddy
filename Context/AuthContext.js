import { createContext, useContext, useEffect, useState } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { account } from "../lib/appWrite.config";

// ✅ FIX: Provide default value to prevent prototype error
const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [loading, setLoading] = useState(true);
    const [session, setSession] = useState(null); // ✅ Use null instead of false
    const [user, setUser] = useState(null); // ✅ Use null instead of false

    useEffect(() => {
        init();
    }, []);

    const init = async () => {
        await checkAuth();
    };

    const checkAuth = async () => {
        try {
            // ✅ FIX: Use getSession instead of getSessions
            const responseSession = await account.getSession("current");
            setSession(responseSession);

            const responseUser = await account.get();
            setUser(responseUser);
        } catch (error) {
            console.log("Error in checkAuth: ", error);
            // User is not authenticated, keep session/user as null
            setSession(null);
            setUser(null);
        }

        setLoading(false);
    };

    // Inside AuthProvider

    const signup = async ({ email, password, name }: { email: string; password: string; name?: string }) => {
        setLoading(true);
        try {
            // Create new user
            const newUser = await account.create(
                'unique()', // Appwrite will auto-generate a unique ID
                email,
                password,
                name // optional
            );

            // Create session immediately after signup
            await account.createEmailPasswordSession(email, password);

            // Get user info and session
            const responseUser = await account.get();
            const responseSession = await account.get();
            setUser(responseUser);
            setSession(responseSession);
        } catch (error) {
            console.log("Error in signUp:", error);
            setUser(null);
            setSession(null);
            throw error;
        } finally {
            setLoading(false);
        }
    };


    const signin = async ({ email, password }) => {
        setLoading(true);

        try {
            const responseSession = await account.createEmailPasswordSession(email, password);
            setSession(responseSession);

            const responseUser = await account.get();
            setUser(responseUser);
        } catch (error) {
            console.log("Error in signIn: ", error);
            setSession(null);
            setUser(null);
            throw error; // ✅ Re-throw so UI can handle the error
        }

        setLoading(false);
    };

    const signOut = async () => {
        setLoading(true);

        try {
            await account.deleteSession("current");
            setSession(null);
            setUser(null);
        } catch (error) {
            console.log("Error in signOut: ", error);
        }

        setLoading(false);
    };

    const contextData = {
        session,
        user,
        loading,
        signup,
        signin,
        signOut
    };

    return (
        <AuthContext.Provider value={contextData}>
            {loading ? (
                <SafeAreaView className="flex-1 justify-center items-center bg-black">
                    <Text className="text-white text-lg">Loading...</Text>
                </SafeAreaView>
            ) : children}
        </AuthContext.Provider>
    );
};

const useAuth = () => {
    const context = useContext(AuthContext);

    // ✅ FIX: Proper error handling
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
};

export { AuthContext, AuthProvider, useAuth };

