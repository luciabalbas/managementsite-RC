import { useEffect, useState } from "react";
import { projectAuth, projectFirestore } from "../firebase/config";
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
            if (!res.user) {
                throw new Error('Could not complete the signup')
            }

            await res.user.updateProfile({ displayName })
            
            await projectFirestore.collection('users').doc(res.user.uid).set({
                online: true,
                displayName,
            })
            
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