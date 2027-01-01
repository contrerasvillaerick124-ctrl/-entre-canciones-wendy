import { useEffect, useState, useCallback, useRef } from 'react';
import {
  getAlbumes,
  createAlbum,
  updateAlbum,
  deleteAlbum,
} from '../lib/api';
import type { Album, AlbumInsert, AlbumUpdate } from '../types/database';

export interface UseAlbumesReturn {
  data: Album[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  create: (payload: AlbumInsert) => Promise<{ data: Album | null; error: string | null }>;
  update: (id: string, payload: AlbumUpdate) => Promise<{ data: Album | null; error: string | null }>;
  remove: (id: string) => Promise<{ error: string | null }>;
}

export function useAlbumes(opts?: { incluirNoPublicados?: boolean }): UseAlbumesReturn {
  const [data, setData] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cancelledRef = useRef(false);

  const fetchData = useCallback(async () => {
    if (cancelledRef.current) return;
    setLoading(true);
    setError(null);
    const { data: result, error: err } = await getAlbumes(opts?.incluirNoPublicados);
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

  const create = useCallback(async (payload: AlbumInsert) => {
    const { data: newItem, error: err } = await createAlbum(payload);
    if (!err && newItem) await fetchData();
    return { data: newItem, error: err };
  }, [fetchData]);

  const update = useCallback(async (id: string, payload: AlbumUpdate) => {
    const { data: updated, error: err } = await updateAlbum(id, payload);
    if (!err && updated) await fetchData();
    return { data: updated, error: err };
  }, [fetchData]);

  const remove = useCallback(async (id: string) => {
    const { error: err } = await deleteAlbum(id);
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
