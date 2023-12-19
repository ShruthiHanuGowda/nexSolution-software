/* eslint-disable @typescript-eslint/no-explicit-any */
/// <reference types="vite/client" />

export declare global {
  function t(key: any, options?: any): any;
  interface Window {
    t: (key: any, options?: any) => any;
  }
}
