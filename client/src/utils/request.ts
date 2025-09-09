interface RequestOptions {
  path: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  body?: string;
  token: string | null;
}

export interface ReturnType {
  result: unknown;
  success: boolean;
  message: string;
}
const BASE_URL = import.meta.env.VITE_BASE_URL as string;

export default async function request({
  path,
  method,
  body,
  token,
}: RequestOptions): Promise<ReturnType> {
  try {
    let options;
    switch (method) {
      case "GET":
        options = {
          method,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
        break;
      case "POST":
        options = {
          method,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: body,
        };
        break;
      case "PUT":
        options = {
          method,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: body,
        };
        break;
      case "DELETE":
        options = {
          method,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
        break;

      default:
        options = {
          method,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
    }
    const normalized = path.startsWith("/") ? path.slice(1) : path;
    const res = await fetch(`${BASE_URL}/${normalized}`, options);
    const data = await res.json();

    if (!res.ok) {
      const message = (data && (data.message || data.error)) || res.statusText;
      throw new Error(message);
    }
    console.log(data);
    return { result: data, success: true, message: "success response" };
  } catch (error) {
    console.log((error as Error).message);
    return {
      result: `[Error]: fetch request error`,
      success: false,
      message: (error as Error).message,
    };
  }
}
