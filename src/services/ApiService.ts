export class ApiService<T> {
  private url: string;

  constructor(url: string) {
    this.url = url;
  }

  async get(): Promise<T[]> {
    const response = await fetch(this.url);
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return await response.json() as T[];
  }
}
