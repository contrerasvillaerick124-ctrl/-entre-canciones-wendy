import { useEffect, useState, useCallback, useRef } from 'react';
import {
  getRecuerdos,
  createRecuerdo,
  updateRecuerdo,
  deleteRecuerdo,
} from '../lib/api';
import type { Recuerdo, RecuerdoInsert, RecuerdoUpdate } from '../types/database';

export interface UseRecuerdosReturn {
  data: Recuerdo[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  create: (payload: RecuerdoInsert) => Promise<{ data: Recuerdo | null; error: string | null }>;
  update: (id: string, payload: RecuerdoUpdate) => Promise<{ data: Recuerdo | null; error: string | null }>;
  remove: (id: string) => Promise<{ error: string | null }>;
}

export function useRecuerdos(opts?: { incluirNoPublicados?: boolean }): UseRecuerdosReturn {
  const [data, setData] = useState<Recuerdo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cancelledRef = useRef(false);

  const fetchData = useCallback(async () => {
    if (cancelledRef.current) return;
    setLoading(true);
    setError(null);
    const { data: result, error: err } = await getRecuerdos(opts?.incluirNoPublicados);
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

  const create = useCallback(async (payload: RecuerdoInsert) => {
    const { data: newItem, error: err } = await createRecuerdo(payload);
    if (!err && newItem) await fetchData();
    return { data: newItem, error: err };
  }, [fetchData]);

  const update = useCallback(async (id: string, payload: RecuerdoUpdate) => {
    const { data: updated, error: err } = await updateRecuerdo(id, payload);
    if (!err && updated) await fetchData();
    return { data: updated, error: err };
  }, [fetchData]);

  const remove = useCallback(async (id: string) => {
    const { error: err } = await deleteRecuerdo(id);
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