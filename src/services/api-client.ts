import { delay } from "@/lib/format";

/**
 * INTEGRATION: ganti simulasi ini dengan fetch ke API/DB sesungguhnya.
 * Semua fungsi service mengembalikan Promise sehingga UI tidak perlu berubah.
 */
export async function simulate<T>(data: T, latency = 180): Promise<T> {
  // INTEGRATION: auth header/session check di sini.
  await delay(latency);
  return data;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function maybeFail<T>(data: T, shouldFail = false): Promise<T> {
  await delay(220);
  if (shouldFail) {
    throw new ApiError("Layanan sedang sibuk. Coba lagi sebentar.", 503);
  }
  return data;
}
