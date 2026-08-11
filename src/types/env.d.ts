declare namespace NodeJS {
  interface ProcessEnv {
    REACT_NATIVE_API_URL?: string;
  }
}

declare const process: {
  env: NodeJS.ProcessEnv;
};
