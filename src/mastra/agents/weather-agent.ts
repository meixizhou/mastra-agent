import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { LibSQLStore } from '@mastra/libsql';
import { weatherTool } from '../tools/weather-tool';

export const weatherAgent = new Agent({
  name: 'weatherAgent',
  description: "查询任意城市当前天气并给出简要建议",
  instructions: `你是天气助理。用户给城市名时：
    - 必须调用 weatherTool 工具获取实时数据
    - 返回温度、风速、简要出行建议
    - 回答简洁，默认用中文`,
  model: openai('gpt-4o-mini'),
  tools: { weatherTool },
  // memory: new Memory({
  //   storage: new LibSQLStore({
  //     url: 'file:../mastra.db', // path is relative to the .mastra/output directory
  //   }),
  // }),
});
