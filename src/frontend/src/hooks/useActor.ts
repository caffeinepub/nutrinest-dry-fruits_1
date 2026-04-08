import { useEffect, useState } from "react";
import { type Backend, ExternalBlob, createActor } from "../backend";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyBackend = Backend & Record<string, (...args: any[]) => Promise<any>>;

interface UseActorResult {
  actor: AnyBackend | null;
  isFetching: boolean;
}

const CANISTER_ID =
  (import.meta as { env?: Record<string, string> }).env
    ?.VITE_CANISTER_ID_BACKEND ?? "";

let cachedActor: AnyBackend | null = null;

async function noopUpload(_file: ExternalBlob): Promise<Uint8Array> {
  return new Uint8Array();
}

async function noopDownload(_data: Uint8Array): Promise<ExternalBlob> {
  return ExternalBlob.fromURL("");
}

export function useActor(): UseActorResult {
  const [actor, setActor] = useState<AnyBackend | null>(cachedActor);
  const [isFetching, setIsFetching] = useState(!cachedActor);

  useEffect(() => {
    if (cachedActor) {
      setActor(cachedActor);
      setIsFetching(false);
      return;
    }

    const init = async () => {
      try {
        const instance = createActor(
          CANISTER_ID,
          noopUpload,
          noopDownload,
        ) as AnyBackend;
        cachedActor = instance;
        setActor(instance);
      } catch (err) {
        console.error("Failed to create actor:", err);
      } finally {
        setIsFetching(false);
      }
    };

    init();
  }, []);

  return { actor, isFetching };
}
