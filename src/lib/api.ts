const apiUrl = process.env.NEXT_PUBLIC_API_URL;

const STATUS_MESSAGES: Record<number, string> = {
  400: "اطلاعات وارد شده صحیح نیست",
  401: "نام کاربری یا رمز عبور اشتباه است",
  403: "دسترسی غیر مجاز",
  404: "یافت نشد",
  429: "تعداد درخواست‌ها بیش از حد مجاز است",
  500: "خطای سرور، لطفا دوباره تلاش کنید",
};

type RequestBody = Record<string, unknown> | FormData;

type RequestOptions = Omit<NonNullable<Parameters<typeof fetch>[1]>, "body"> & {
  body?: RequestBody;
};

function createApiClient(baseURL: string, token?: string) {
  async function request<T>(endPoint: string, options: RequestOptions = {}): Promise<T> {
    const { body, headers, ...rest } = options;
    const isFormData = body instanceof FormData;

    const res = await fetch(`${baseURL}${endPoint}`, {
      headers: {
        ...(!isFormData && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...headers,
      },
      body: isFormData ? body : body ? JSON.stringify(body) : undefined,
      ...rest,
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(STATUS_MESSAGES[res.status] || error?.message || `خطا: ${res.status}`);
    }
    return res.json();
  }
  return {
    get: <T>(endpoint: string, options?: RequestOptions) =>
      request<T>(endpoint, { method: "GET", ...options }),
    post: <T>(endpoint: string, body: RequestBody, options?: RequestOptions) =>
      request<T>(endpoint, { method: "POST", body, ...options }),

    put: <T>(endpoint: string, body: RequestBody, options?: RequestOptions) =>
      request<T>(endpoint, { method: "PUT", body, ...options }),

    delete: <T>(endpoint: string, options?: RequestOptions) =>
      request<T>(endpoint, { method: "DELETE", ...options }),
  };
}
if (!apiUrl) {
  throw new Error("NEXT_PUBLIC_API_URL is not defined in .env");
}

export const api = createApiClient(apiUrl);

export async function authApi() {
  const { getAccessToken } = await import("@/lib/session");
  const token = await getAccessToken();

  return createApiClient(apiUrl ?? "", token ?? undefined);
}
