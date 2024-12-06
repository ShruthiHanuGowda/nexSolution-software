import { atom } from "jotai";

export const globalLoadingAtom = atom<boolean>(false);
export const localLoadingAtom = atom<boolean>(false);
export const globalErrorAtom = atom<string | null>(null);
export const globalSuccessAtom = atom<string | null>(null);
