import request from '../utils/request';
import config from '../config';

export const getChatHistory = (conversationId) => {
  return request.get('/api/chat/history', { params: { conversationId } });
};

export const sendMessage = (conversationId, content) => {
  const token = localStorage.getItem('token');
  return fetch(`${config.API_BASE_URL}/api/chat/send`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ conversationId, content }),
  });
};
