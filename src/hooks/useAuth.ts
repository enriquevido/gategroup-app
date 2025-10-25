import { useState } from 'react';

export function useAuth() {
  const [loading, setLoading] = useState(false);

  async function login(email: string, password: string) {
    setLoading(true);
    try {
      // TODO: pega a tu API; simulo un delay
      await new Promise(r => setTimeout(r, 800));
      // valida con backend y guarda token en secure storage
      return { ok: true as const };
    } finally {
      setLoading(false);
    }
  }

  return { login, loading };
}
