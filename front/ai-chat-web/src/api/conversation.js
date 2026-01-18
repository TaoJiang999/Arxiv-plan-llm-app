import request from '../utils/request';

export const getConversationList = (userId) => {
  return request.get('/api/conversation/list', { params: { userId } });
};
