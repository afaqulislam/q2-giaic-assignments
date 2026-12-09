export type ToastTone = "success" | "error" | "info";

export type ToastDetail = {
  message: string;
  tone: ToastTone;
};

export const TOAST_EVENT = "student-id-cards:toast";

export function toast(message: string, tone: ToastTone = "info") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ToastDetail>(TOAST_EVENT, { detail: { message, tone } }),
  );
}
