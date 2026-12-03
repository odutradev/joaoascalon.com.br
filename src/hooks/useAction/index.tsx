import { toast } from "react-toastify";

import { defaultToastMessages } from "./defaultValues";
import type { UseActionProps } from "./types";
import type { ResponseError } from "@utils/types/action";

const isResponseError = (value: unknown): value is ResponseError =>
  !!value && typeof value === "object" && "error" in value && typeof value.error === "string";

const useAction = async <T,>({ action, callback, onError, toastMessages }: UseActionProps<T>): Promise<void> => {
  const send = async () => {
    const result = await action();
    if (isResponseError(result)) {
      toast.warning(result.error);
      throw new Error(result.error);
    }
    if (callback) setTimeout(() => callback(result as Exclude<T, ResponseError>), 500);
  };

  toastMessages = { ...defaultToastMessages, ...toastMessages };

  try {
    await toast.promise(send(), toastMessages);
  } catch (error) {
    if (onError && error instanceof Error) {
      onError(error);
    }
    throw error;
  }
};

export default useAction;
