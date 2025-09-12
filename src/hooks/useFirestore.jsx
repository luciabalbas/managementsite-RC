import { useEffect, useReducer, useState } from "react";
import { projectFirestore, timestamp } from "../firebase/config";

const initialState = {
    document: null,
    isPending: false,
    success: false,
    error: null
}

const firestoreReducer = (state, action) => {
    switch (action.type) {
        case 'IS_PENDING':
            return {
                document: null,
                isPending: true,
                success: false,
                error: null
            }
        case 'ERROR':
            return {
                document: null,
                isPending: false,
                success: false,
                error: action.payload
            }
        case 'ADDED_DOCUMENT':
            return {
                document: action.payload,
                isPending: false,
                success: true,
                error: null
            }
        case 'DELETED_DOCUEMENT':
            return {
                document: null,
                isPending: false,
                success: true,
                error: null
            }
        case 'UPDATED_DOCUMENT':
            return {
                document: action.payload,
                isPending: false,
                success: true,
                error: null
            }
        default:
            return state
    }
}

export const useFirestore = (collection) => {
    const [response, dispatch] = useReducer(firestoreReducer, initialState)
    const [isCancelled, setIsCancelled] = useState(false)

    // collection ref
    const ref = projectFirestore.collection(collection)

    // dispatch if not cancelled
    const dispatchIfNotCancelled = (action) => {
        if (!isCancelled) {
            dispatch(action)
        }
    }
    
    // add a document
    const addDocument = async (doc) => {
        dispatch({ type: 'IS_PENDING' })
        try {
            const createdAt = timestamp.fromDate(new Date())
            const addedDocument = await ref.add({ ...doc, createdAt })
            dispatchIfNotCancelled({ type: 'ADDED_DOCUMENT', payload: addedDocument })
        } catch (error) {
            dispatchIfNotCancelled({ type: 'ERROR', payload: error.message })
        }
    }

    // delete a document
    const deleteDocument = async (id) => {
        dispatch({ type: 'IS_PENDING' })
        try {
            const deleteDocument = await ref.doc(id).delete()
            dispatchIfNotCancelled({ type: 'DELETED_DOCUMENT', payload: deleteDocument })
        } catch (error) {
            dispatchIfNotCancelled({ type: 'ERROR', payload: 'Could not delete' })
        }
    }

    // update a document
    const updateDocument = async (id, updates) => {
        dispatch({ type: 'IS_PENDING' })
        try {
            const updateDocument = await ref.doc(id).update(updates)
            dispatchIfNotCancelled({ type: 'UPDATED_DOCUMENT', payload: updateDocument })
            return updateDocument
        } catch (error) {
            dispatchIfNotCancelled({ type: 'ERROR', payload: error.message })
        }
    }

    useEffect(() => {
        return () => setIsCancelled(true)
    }, [])

    return { addDocument, deleteDocument, updateDocument, response }
}