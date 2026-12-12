import { pathToFileURL } from "node:url";
import { BlobServiceClient } from "@azure/storage-blob";

export async function deleteDocument(container, name, acknowledge) {
  const blob = container.getBlobClient(name);
  await blob.deleteIfExists({ deleteSnapshots: "include" });
  await acknowledge(name);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const service = BlobServiceClient.fromConnectionString(process.env.AZURE_STORAGE_CONNECTION_STRING);
  const container = service.getContainerClient(process.env.DOCUMENT_CONTAINER);
  await deleteDocument(container, process.argv[2], name => console.log(`deleted ${name}`));
}
