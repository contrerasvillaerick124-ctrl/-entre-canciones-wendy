import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { mapSupabaseError } from '../lib/errors';
import type { Session, User } from '@supabase/supabase-js';

export interface UseAuthReturn {
  session: Session | null;
  user: User | null;
  esAdmin: boolean;
  loading: boolean;
  verificacionFallida: boolean;
  signInWithMagicLink: (email: string) => Promise<{ error: string | null }>;
  signInWithPassword: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

export function useAuth(): UseAuthReturn {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelado = false;

    const cargarSesion = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (cancelado) return;
        setSession(session);
        setUser(session?.user ?? null);
      } catch {
        if (!cancelado) {
          setSession(null);
          setUser(null);
        }
      } finally {
        if (!cancelado) setLoading(false);
      }
    };

    void cargarSesion();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_evento, nuevaSesion) => {
      setSession(nuevaSesion);
      setUser(nuevaSesion?.user ?? null);
    });

    return () => {
      cancelado = true;
      subscription.unsubscribe();
    };
  }, []);

  const signInWithMagicLink = async (email: string): Promise<{ error: string | null }> => {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/admin` },
    });
    if (error) return { error: mapSupabaseError(error) };
    return { error: null };
  };

  const signInWithPassword = async (
    email: string,
    password: string
  ): Promise<{ error: string | null }> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message ?? 'Ocurrió un error al iniciar sesión.' };
    return { error: null };
  };

  const signOut = async (): Promise<void> => {
    try {
      await supabase.auth.signOut();
    } catch {
      setSession(null);
      setUser(null);
    } finally {
      setSession(null);
      setUser(null);
      setLoading(false);
    }
  };

  return {
    session,
    user,
    esAdmin: Boolean(session),
    loading,
    verificacionFallida: false,
    signInWithMagicLink,
    signInWithPassword,
    signOut,
  };
}