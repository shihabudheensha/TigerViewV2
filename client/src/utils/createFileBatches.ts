export const createFileBatches = (
  files: File[],
  batchSize: number,
): File[][] => {
  const batches: File[][] = [];

  for (let i = 0; i < files.length; i += batchSize) {
    batches.push(files.slice(i, i + batchSize));
  }

  return batches;
};
