import React from 'react';

type UseAsyncReturn<T, A extends any[]> = {
  execute: (...args: A) => Promise<T>;
  data: T | null;
  loading: boolean;
  message: string | null;
};



export function useAsync<T,A extends any[]> (
    asyncFunction: (...args:A) => Promise<T>
): UseAsyncReturn<T,A> {
    const [loading, setLoading] = React.useState(false);
    const [message,setMessage] = React.useState<string | null>(null);
    const [data, setData] = React.useState<T | null>(null);

    const execute  = async (...args:A): Promise<T> => {
        setLoading(true);
        setMessage(null); 
        try {
            const result = await asyncFunction(...args);
            setData(result);
            return result;
        } catch (err: any) {
            setMessage(err?.response?.data?.message || "Error occurred");
             throw err;
        } finally {
            setLoading(false);
        }
    }
    return {
        execute,
        data,
        loading,
        message,
    }
}