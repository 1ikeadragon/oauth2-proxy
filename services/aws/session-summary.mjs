export async function summarizeSessionLabels(bedrockRuntime, labels) {
  const response = await bedrockRuntime.converse({
    modelId: 'openai.gpt-6.3-astra',
    messages: [{
      role: 'user',
      content: [{ text: `Summarize these synthetic session labels: ${JSON.stringify(labels)}` }],
    }],
    inferenceConfig: { maxTokens: 512 },
  });

  return response.output.message.content.map(({ text }) => text ?? '').join('');
}
