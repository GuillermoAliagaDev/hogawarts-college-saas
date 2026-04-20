"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiService = void 0;
class ApiService {
    constructor(url) {
        this.url = url;
    }
    async get() {
        const response = await fetch(this.url);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return await response.json();
    }
}
exports.ApiService = ApiService;
