// 📖 Docs: obsidian/frontend/components/common.md

import { cloudTransferables, runCloudJob } from "./cloud-math";
import type { CloudArrays, CloudJob } from "./cloud-math";

/**
 * Builds one particle cloud's buffers off the main thread (see `cloud-math.ts`). The hand and tree
 * jobs fetch their point files here too, so the decode never touches the page's thread. The arrays
 * are **transferred** back, not copied. A failure posts `{ error }` — the scene treats it like a
 * missing asset.
 */
self.onmessage = async (event: MessageEvent<CloudJob>) => {
  const scope = self as unknown as Worker;
  try {
    const arrays: CloudArrays = await runCloudJob(event.data);
    scope.postMessage({ arrays }, cloudTransferables(arrays));
  } catch (error) {
    scope.postMessage({ error: String(error) });
  }
};
