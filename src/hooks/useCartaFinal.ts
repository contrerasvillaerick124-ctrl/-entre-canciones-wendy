import { useEffect, useState, useCallback, useRef } from 'react';
import {
  getCartaFinal,
  upsertCartaFinal,
} from '../lib/api';
import type { CartaFinal, CartaFinalUpdate } from '../types/database';

export interface UseCartaFinalReturn {
  data: CartaFinal | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  update: (payload: CartaFinalUpdate) => Promise<{ data: CartaFinal | null; error: string | null }>;
}

export function useCartaFinal(): UseCartaFinalReturn {
  const [data, setData] = useState<CartaFinal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cancelledRef = useRef(false);

  const fetchData = useCallback(async () => {
    if (cancelledRef.current) return;
    setLoading(true);
    setError(null);
    const { data: result, error: err } = await getCartaFinal();
    if (cancelledRef.current) return;
    if (err) setError(err);
    else setData(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    cancelledRef.current = false;
    fetchData();
    return () => { cancelledRef.current = true; };
  }, [fetchData]);

  const update = useCallback(async (payload: CartaFinalUpdate) => {
    const { data: updated, error: err } = await upsertCartaFinal(payload);
    if (!err && updated) setData(updated);
    return { data: updated, error: err };
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    update,
  };
}