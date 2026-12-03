import type { ResponseError } from "@utils/types/action";

export interface ToastMessages {
    pending: string;
    success: string;
    error: string;
};

// A ação pode devolver { error }: nesse caso o callback não roda, então ele só recebe o resultado de sucesso
export interface UseActionProps<T = unknown> {
    toastMessages?: Partial<ToastMessages>;
    onError?: (error: Error) => void;
    action: () => Promise<T>;
    callback?: (data: Exclude<T, ResponseError>) => unknown;
};
