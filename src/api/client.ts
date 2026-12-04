/**
 * 🔌 مفتاح التحويل بين الداتا الوهمية والـ API الحقيقي.
 *
 * USE_MOCK = true  → الداتا بتيجي من فولدر src/data (مع تأخير بسيط كأنه سيرفر)
 * USE_MOCK = false → بيكلّم السيرفر على VITE_API_URL
 */
export const USE_MOCK = true;

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

export interface ApiError {
  status: number | 'FETCH_ERROR';
  message: string;
}

type ApiResult<T> = { data: T } | { error: ApiError };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * دالة واحدة لكل الطلبات.
 * بترجع { data } أو { error } — وده الشكل اللي RTK Query مستنيه.
 */
export async function request<T>(path: string, mockData: T, init?: RequestInit): Promise<ApiResult<T>> {
  try {
    if (USE_MOCK) {
      await wait(300 + Math.random() * 500);
      if (init?.body) console.info(`[mock] ${init.method ?? 'GET'} ${path}`, JSON.parse(String(init.body)));
      return { data: mockData };
    }

    const response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...init,
    });
    if (!response.ok) return { error: { status: response.status, message: response.statusText } };
    return { data: (await response.json()) as T };
  } catch (err) {
    return { error: { status: 'FETCH_ERROR', message: String(err) } };
  }
}
