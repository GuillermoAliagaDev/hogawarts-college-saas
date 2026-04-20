declare const console: {
  log: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
};

declare function fetch(url: string): Promise<Response>;

interface Response {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
}

declare function process_exit(code: number): never;
declare const process: {
  exit: typeof process_exit;
};