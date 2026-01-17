import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import { sendWelcomeSMS } from '../services/smsService'

const AuthContext = createContext({})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Check active sessions and sets the user
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null)
            setLoading(false)
        })

        // Listen for changes on auth state (sign in, sign out, etc.)
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null)
            setLoading(false)
        })

        return () => subscription.unsubscribe()
    }, [])

    // Sign up function
    const signUp = async (email, password, name, phoneNumber) => {
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
            })

            if (error) throw error

            // Create profile entry
            if (data.user) {
                const { error: profileError } = await supabase
                    .from('profiles')
                    .insert([
                        {
                            id: data.user.id,
                            name: name,
                            email: email,
                            phone_number: phoneNumber
                        },
                    ])

                if (profileError) throw profileError

                // Send Welcome SMS
                await sendWelcomeSMS(phoneNumber, name)
            }

            return { data, error: null }
        } catch (error) {
            return { data: null, error }
        }
    }

    // Sign in function
    const signIn = async (identifier, password) => {
        try {
            let email = identifier;

            // Simple check if identifier is a phone number (digits only, length check)
            // You might want a improved validation regex
            const isPhoneNumber = /^\d{10}$/.test(identifier);

            if (isPhoneNumber) {
                console.log('Attempting login with phone number:', identifier);
                const { data: profiles, error: profileError } = await supabase
                    .from('profiles')
                    .select('email, phone_number') // Select phone_number explicitly to verify match
                    .eq('phone_number', identifier)
                    .single();

                console.log('Profile lookup result:', { profiles, profileError });

                if (profileError || !profiles) {
                    console.error("Error looking up phone:", profileError);
                    throw new Error("Phone number not found. Please check the number or sign up.");
                }
                email = profiles.email;
                console.log('Found email associated with phone:', email);
            }

            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) throw error

            return { data, error: null }
        } catch (error) {
            return { data: null, error }
        }
    }

    // Sign out function
    const signOut = async () => {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
        } catch (error) {
            console.error('Error signing out:', error);
        } finally {
            // Always clear local state on logout attempt
            setUser(null);
        }
    }

    const value = {
        user,
        loading,
        signUp,
        signIn,
        signOut,
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
