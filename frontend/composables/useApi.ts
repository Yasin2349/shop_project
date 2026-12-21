export function useApi() {
  const config = useRuntimeConfig();

  async function request<T = any>(path: string, options: any = {}): Promise<T> {
    const token = import.meta.client ? localStorage.getItem("token") : null;
    const headers: Record<string, string> = { ...(options.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;

    try {
      return await $fetch<T>(path, {
        baseURL: config.public.apiBase,
        ...options,
        headers,
      });
    } catch (err: any) {
      const message = err?.data?.error || err?.message || "خطا در ارتباط با سرور";
      throw new Error(message);
    }
  }

  return {
    get: <T = any>(path: string, params?: any) => request<T>(path, { method: "GET", params }),
    post: <T = any>(path: string, body?: any) => request<T>(path, { method: "POST", body }),
    put: <T = any>(path: string, body?: any) => request<T>(path, { method: "PUT", body }),
    del: <T = any>(path: string) => request<T>(path, { method: "DELETE" }),
  };
}
