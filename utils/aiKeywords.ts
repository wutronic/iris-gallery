
const MODEL_NAMES = [
  'gpt-4', 'gpt-5', 'gpt-3', 'gpt4', 'gpt5', 'chatgpt', 'gpt-4o', 'o1', 'o3',
  'claude', 'claude 3', 'claude 4', 'claude opus', 'claude sonnet', 'claude haiku',
  'gemini', 'gemini pro', 'gemini ultra', 'gemini flash', 'bard',
  'llama', 'llama 2', 'llama 3', 'llama3', 'llama-3',
  'mistral', 'mixtral', 'mistral-7b', 'mistral large',
  'grok', 'grok-2', 'phi-3', 'phi-4', 'phi3', 'phi4',
  'falcon', 'bloom', 'palm2', 'palm 2',
  'copilot', 'github copilot', 'codex', 'dall-e', 'dall e',
  'stable diffusion', 'sdxl', 'midjourney', 'sora', 'runway', 'kling', 'veo',
  'whisper', 'sam2', 'dino', 'clip', 'flux',
  'qwen', 'qwen2', 'deepseek', 'deepseek-r1', 'command-r', 'yi-',
  'solar', 'gemma', 'pali', 'intern', 'mamba', 'rwkv',
];

const CORE_AI_TERMS = [
  'llm', 'large language model', 'transformer', 'attention mechanism',
  'neural network', 'deep learning', 'machine learning',
  'artificial intelligence', 'generative ai', 'gen ai', 'genai',
  'foundation model', 'frontier model', 'base model', 'pre-trained model',
  'embedding', 'vector database', 'vector db', 'semantic search',
  'rag', 'retrieval-augmented', 'retrieval augmented generation',
  'fine-tuning', 'finetuning', 'rlhf', 'dpo', 'ppo', 'sft',
  'reinforcement learning from human feedback',
  'diffusion model', 'latent diffusion', 'flow matching',
  'multimodal', 'vision language model', 'vlm', 'vllm',
  'text-to-image', 'text-to-video', 'text to image',
  'inference', 'quantization', 'lora', 'qlora', 'peft', 'loRA',
  'langchain', 'llamaindex', 'llm agent', 'ai agent',
  'chain-of-thought', 'chain of thought', 'cot', 'scratchpad',
  'in-context learning', 'few-shot', 'zero-shot', 'one-shot',
  'prompt engineering', 'prompt injection', 'system prompt',
  'mixture of experts', 'moe', 'speculative decoding', 'flash attention',
  'kv cache', 'context window', 'context length', 'long context',
  'tokenizer', 'tokenization', 'bpe', 'byte pair encoding',
  'hallucination', 'grounding', 'factuality',
  'synthetic data', 'data curation', 'pretraining', 'pre-training',
  'model distillation', 'knowledge distillation',
  'ai chip', 'gpu cluster', 'tpu', 'h100', 'a100', 'blackwell',
  'tensor parallel', 'model parallel', 'data parallel',
  'reinforcement learning', 'reward model', 'preference learning',
];

const COMPANY_NAMES = [
  'openai', 'anthropic', 'deepmind', 'google deepmind',
  'meta ai', 'llama team', 'mistral ai', 'hugging face', 'cohere',
  'stability ai', 'scale ai', 'together ai', 'replicate',
  'groq', 'perplexity', 'inflection', 'adept', 'sakana',
  'character.ai', 'character ai', 'runway ml', 'pika',
  'nvidia ai', 'microsoft ai', 'azure openai', 'amazon bedrock',
  'google vertex', 'google ai studio', 'vertex ai',
  'cerebras', 'xai', 'x.ai', 'tenstorrent', 'sambanova',
  'a21 labs', 'ai21', 'aleph alpha', 'cohere', 'writer',
  'lmsys', 'together.ai', 'fireworks.ai', 'anyscale',
  'modal', 'banana', 'beam', 'baseten', 'predibase',
];

const AGI_TOPICS = [
  'agi', 'artificial general intelligence', 'superintelligence', 'asi',
  'ai safety', 'ai alignment', 'superalignment', 'constitutional ai',
  'ai governance', 'ai regulation', 'ai policy', 'ai act',
  'existential risk', 'x-risk', 'model collapse', 'ai doom',
  'benchmark', 'evals', 'evaluation', 'leaderboard', 'mmlu', 'helm',
  'red teaming', 'jailbreak', 'adversarial', 'robustness',
  'compute', 'training compute', 'flops', 'scaling law',
  'capabilities', 'emergent capabilities', 'emergent behavior',
  'model weights', 'open weights', 'open source llm',
  'reasoning model', 'chain of thought', 'test-time compute',
];

export const ALL_KEYWORDS = [
  ...MODEL_NAMES,
  ...CORE_AI_TERMS,
  ...COMPANY_NAMES,
  ...AGI_TOPICS,
];

export function computeAIRelevance(text: string): number {
  const lower = text.toLowerCase();
  let matches = 0;
  for (const kw of ALL_KEYWORDS) {
    if (lower.includes(kw)) matches++;
  }
  return Math.min(1, matches / 4);
}

export function isAIRelated(text: string): boolean {
  const lower = text.toLowerCase();
  return ALL_KEYWORDS.some(kw => lower.includes(kw));
}
