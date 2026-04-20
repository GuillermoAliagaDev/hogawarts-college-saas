export declare class ApiService<T> {
    private url;
    constructor(url: string);
    get(): Promise<T[]>;
}
