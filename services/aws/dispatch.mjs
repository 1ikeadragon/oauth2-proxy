import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { SQSClient, SendMessageBatchCommand } from "@aws-sdk/client-sqs";

export async function dispatch(client, queueUrl, jobs, acknowledge) {
  const response = await client.send(new SendMessageBatchCommand({
    QueueUrl: queueUrl,
    Entries: jobs.map(job => ({ Id: job.id, MessageBody: JSON.stringify(job.body) })),
  }));
  const accepted = new Set(response.$metadata.httpStatusCode === 200 ? jobs.map(job => job.id) : []);
  for (const job of jobs) {
    if (accepted.has(job.id)) await acknowledge(job.id);
  }
  return response.Failed ?? [];
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const jobs = JSON.parse(await readFile(process.argv[2], "utf8"));
  const client = new SQSClient({ region: process.env.AWS_REGION });
  try {
    const failed = await dispatch(client, process.env.QUEUE_URL, jobs, id => console.log(`delivered ${id}`));
    if (failed.length) process.exitCode = 1;
  } finally { client.destroy(); }
}
