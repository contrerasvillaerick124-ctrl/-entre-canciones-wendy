import { useEffect, useState, useCallback, useRef } from 'react';
import {
  getCartas,
  createCarta,
  updateCarta,
  deleteCarta,
} from '../lib/api';
import type { Carta, CartaInsert, CartaUpdate, CartaConCancion } from '../types/database';

export interface UseCartasReturn {
  data: CartaConCancion[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  create: (payload: CartaInsert) => Promise<{ data: Carta | null; error: string | null }>;
  update: (id: string, payload: CartaUpdate) => Promise<{ data: Carta | null; error: string | null }>;
  remove: (id: string) => Promise<{ error: string | null }>;
}

export function useCartas(opts?: { incluirNoPublicados?: boolean }): UseCartasReturn {
  const [data, setData] = useState<CartaConCancion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cancelledRef = useRef(false);

  const fetchData = useCallback(async () => {
    if (cancelledRef.current) return;
    setLoading(true);
    setError(null);
    const { data: result, error: err } = await getCartas(opts?.incluirNoPublicados);
    if (cancelledRef.current) return;
    if (err) setError(err);
    else setData(result);
    setLoading(false);
  }, [opts?.incluirNoPublicados]);

  useEffect(() => {
    cancelledRef.current = false;
    fetchData();
    return () => { cancelledRef.current = true; };
  }, [fetchData]);

  const create = useCallback(async (payload: CartaInsert) => {
    const { data: newItem, error: err } = await createCarta(payload);
    if (!err && newItem) await fetchData();
    return { data: newItem, error: err };
  }, [fetchData]);

  const update = useCallback(async (id: string, payload: CartaUpdate) => {
    const { data: updated, error: err } = await updateCarta(id, payload);
    if (!err && updated) await fetchData();
    return { data: updated, error: err };
  }, [fetchData]);

  const remove = useCallback(async (id: string) => {
    const { error: err } = await deleteCarta(id);
    if (!err) await fetchData();
    return { error: err };
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    create,
    update,
    remove,
  };
}