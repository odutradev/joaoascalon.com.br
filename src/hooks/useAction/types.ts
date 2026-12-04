import type { ResponseError } from "@utils/types/action";

export interface ToastMessages {
    pending: string;
    success: string;
    error: string;
};

export interface UseActionProps<T = unknown> {
    toastMessages?: Partial<ToastMessages>;
    onError?: (error: Error) => void;
    action: () => Promise<T>;
    callback?: (data: Exclude<T, ResponseError>) => unknown;
};
