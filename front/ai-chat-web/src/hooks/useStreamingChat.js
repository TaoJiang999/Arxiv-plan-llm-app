import { useState } from 'react';
import { sendMessage as sendMessageApi } from '../api/chat';

export const useStreamingChat = () => {
  const [isStreaming, setIsStreaming] = useState(false);

  const sendMessage = async (conversationId, content, onChunk, onComplete) => {
    setIsStreaming(true);

    try {
      const response = await sendMessageApi(conversationId, content);

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') continue;

            try {
              const parsed = JSON.parse(data);
              if (parsed.content) {
                accumulatedText += parsed.content;
                if (onChunk) {
                  onChunk(accumulatedText);
                }
              }
            } catch (e) {
              console.error('Failed to parse SSE data:', e);
            }
          }
        }
      }

      if (onComplete) {
        onComplete(accumulatedText);
      }
    } catch (error) {
      console.error('Streaming error:', error);
      throw error;
    } finally {
      setIsStreaming(false);
    }
  };

  return { sendMessage, isStreaming };
};
