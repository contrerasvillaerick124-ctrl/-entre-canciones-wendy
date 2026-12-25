import { useEffect, useState, useCallback, useRef } from 'react';
import {
  getCanciones,
  createCancion,
  updateCancion,
  deleteCancion,
} from '../lib/api';
import type { Cancion, CancionInsert, CancionUpdate, CancionConCarta } from '../types/database';

export interface UseCancionesReturn {
  data: CancionConCarta[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  create: (payload: CancionInsert) => Promise<{ data: Cancion | null; error: string | null }>;
  update: (id: string, payload: CancionUpdate) => Promise<{ data: Cancion | null; error: string | null }>;
  remove: (id: string) => Promise<{ error: string | null }>;
}

export function useCanciones(opts?: { incluirNoPublicados?: boolean }): UseCancionesReturn {
  const [data, setData] = useState<CancionConCarta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cancelledRef = useRef(false);

  const fetchData = useCallback(async () => {
    if (cancelledRef.current) return;
    setLoading(true);
    setError(null);
    const { data: result, error: err } = await getCanciones(opts?.incluirNoPublicados);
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

  const create = useCallback(async (payload: CancionInsert) => {
    const { data: newItem, error: err } = await createCancion(payload);
    if (!err && newItem) await fetchData();
    return { data: newItem, error: err };
  }, [fetchData]);

  const update = useCallback(async (id: string, payload: CancionUpdate) => {
    const { data: updated, error: err } = await updateCancion(id, payload);
    if (!err && updated) await fetchData();
    return { data: updated, error: err };
  }, [fetchData]);

  const remove = useCallback(async (id: string) => {
    const { error: err } = await deleteCancion(id);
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