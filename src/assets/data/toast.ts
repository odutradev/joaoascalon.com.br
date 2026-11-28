import { Slide } from "react-toastify";

import type { ToastContainerProps } from "react-toastify";

export const toastContainerConfig: ToastContainerProps = {
  position: "top-center",
  hideProgressBar: true,
  pauseOnFocusLoss: false,
  transition: Slide,
  pauseOnHover: true,
  closeOnClick: true,
  newestOnTop: true,
  autoClose: 2500,
  draggable: true,
  limit: 3
};
