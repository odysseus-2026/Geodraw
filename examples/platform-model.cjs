'use strict';

// 服务端示例；当前静态课件不加载此模块，也不发起模型请求。
async function completeWithPlatform(runtimeServices, messages, options = {}) {
  const result = await runtimeServices.chatCompletion({
    messages,
    maxTokens: options.maxTokens,
    timeoutMs: options.timeoutMs,
    signal: options.signal
  });
  return result.content;
}

module.exports = { completeWithPlatform };
