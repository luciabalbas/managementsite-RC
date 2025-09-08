import { useEffect, useState } from "react";
import { projectAuth } from "../firebase/config";
import { useAuthContext } from "./useAuthContext";

export const useSignup = () => {
    const [isCancelled, setIsCancelled] = useState(false)
    const [error, setError] = useState(null)
    const [isPending, setIsPending] = useState(false)
    const { dispatch } = useAuthContext()

    const signup = async (email, password, displayName) => {
        setIsPending(true)
        setError(null)

        try {
            const res = await projectAuth.createUserWithEmailAndPassword(email, password)
            console.log(res.user)
            if (!res.user) {
                throw new Error('Could not complete the signup')
            }

            await res.user.updateProfile({ displayName })

            dispatch({ type: 'LOGIN', payload: res.user })

            if(!isCancelled) {
                setIsPending(false)
                setError(null)
            }
        } catch (error) {
            if(!isCancelled) {
                setIsPending(false)
                setError(error.message)
                console.log(error.message)
            } 
        }
    } 

    useEffect(() => {
        return () => setIsCancelled(true)   
    })

    return { signup, isPending, error }
}