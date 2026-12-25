export function mapSupabaseError(error: unknown): string {
  if (!error) return 'Ocurrió un error. Inténtalo de nuevo.';

  const err = error as Record<string, unknown>;

  if (err.message && typeof err.message === 'string') {
    const msg = err.message.toLowerCase();

    if (msg.includes('fetch') || msg.includes('network') || msg.includes('connection')) {
      return 'No se pudo conectar. Revisa tu internet.';
    }
    if (msg.includes('jwt') || msg.includes('token') || msg.includes('unauthorized') || (err.code === '401')) {
      return 'Tu sesión expiró. Vuelve a iniciar sesión.';
    }
    if (msg.includes('permission') || msg.includes('row-level') || msg.includes('rls') || (err.code === '403')) {
      return 'No tienes permiso para hacer esto.';
    }
    if (msg.includes('not found') || msg.includes('PGRST116') || (err.code === '404')) {
      return 'No se encontró el contenido.';
    }
    if (msg.includes('duplicate') || msg.includes('unique') || (err.code === '23505')) {
      return 'Ese elemento ya existe.';
    }
    if (msg.includes('too large') || msg.includes('payload') || (err.code === '413')) {
      return 'El archivo es demasiado grande.';
    }
    if (msg.includes('mime') || msg.includes('format') || msg.includes('unsupported') || (err.code === '415')) {
      return 'Formato de archivo no permitido.';
    }
  }

  if (err.code && typeof err.code === 'string') {
    switch (err.code) {
      case '401':
        return 'Tu sesión expiró. Vuelve a iniciar sesión.';
      case '403':
        return 'No tienes permiso para hacer esto.';
      case '404':
      case 'PGRST116':
        return 'No se encontró el contenido.';
      case '23505':
        return 'Ese elemento ya existe.';
      case '413':
        return 'El archivo es demasiado grande.';
      case '415':
        return 'Formato de archivo no permitido.';
    }
  }

  return 'Ocurrió un error. Inténtalo de nuevo.';
}