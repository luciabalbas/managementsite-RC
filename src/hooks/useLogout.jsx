import { useAuthContext } from "./useAuthContext";
import { projectAuth, projectFirestore } from "../firebase/config";
import { useEffect, useState } from "react";

export const useLogout = () => {
    const [isCancelled, setIsCancelled] = useState(false)
    const [error, setError] = useState(null)
    const [isPending, setIsPending] = useState(false)
    const { dispatch, user } = useAuthContext()

    const logout = async () => {
        setError(null)
        setIsPending(true)

        try {
            const { uid } = user
            await projectFirestore.collection('users').doc(uid).update({ online: false })

            await projectAuth.signOut()

            // dispatch logout action
            dispatch({ type: 'LOGOUT' })

            // update states
            if (!isCancelled) {
                setIsPending(false)
                setError(null)
            }
        } catch (error) {
            if (!isCancelled) {
                setError(error.message)
                setIsPending(false)
                console.log(error.message)
            }
        }
    }

    useEffect(() => {
        return () => setIsCancelled(true)
    }, [])

    return { logout, isPending, error }
}