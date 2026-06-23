export const uploadFile = async (
  file: File,

  {
    onProgress,

    signal,
  }: {
    onProgress: (progress: number) => void;

    signal: AbortSignal;
  },
): Promise<void> => {
  const CHUNK_SIZE = 1024 * 64;

  const totalChunks = Math.ceil(file.size / CHUNK_SIZE);

  const shouldFail =
    file.name

      .toLowerCase()

      .includes("fail") || Math.random() < 0.15;

  const errors = [
    "Network Error",

    "Connection Timeout",

    "Server Unavailable",

    "Connection Reset",
  ];

  for (let i = 0; i < totalChunks; i++) {
    if (signal.aborted) {
      throw new DOMException(
        "Aborted",

        "AbortError",
      );
    }

    const start = i * CHUNK_SIZE;

    const end = Math.min(
      start + CHUNK_SIZE,

      file.size,
    );

    const chunk = file.slice(
      start,

      end,
    );

    console.log(
      "Uploading Chunk",

      i + 1,

      "/",

      totalChunks,

      chunk,
    );

    const delay = Math.min(
      900,

      Math.max(
        400,

        (file.size / (1024 * 1024)) * 150,
      ),
    );

    await new Promise((resolve) =>
      setTimeout(
        resolve,

        delay,
      ),
    );

    const progress = Math.round(((i + 1) / totalChunks) * 100);

    onProgress(progress);
  }
  if (shouldFail) {
    throw new Error(errors[Math.floor(Math.random() * errors.length)]);
  }
};
