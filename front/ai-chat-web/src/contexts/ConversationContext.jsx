import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { getConversationList } from '../api/conversation';
import { getChatHistory } from '../api/chat';

const ConversationContext = createContext(null);

export const ConversationProvider = ({ children }) => {
  const [conversations, setConversations] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadConversations = async (userId) => {
    if (!userId) return;
    setLoading(true);
    try {
      const data = await getConversationList(userId);
      setConversations(data || []);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadChatHistory = async (conversationId) => {
    try {
      const messages = await getChatHistory(conversationId);
      setConversations(prev =>
        prev.map(conv =>
          conv.id === conversationId
            ? { ...conv, messages: messages || [] }
            : conv
        )
      );
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const selectConversation = async (conversationId) => {
    setCurrentConversationId(conversationId);
    const conv = conversations.find(c => c.id === conversationId);
    if (conv && !conv.messages) {
      await loadChatHistory(conversationId);
    }
  };

  const createConversation = () => {
    const newConversation = {
      id: uuidv4(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString(),
    };
    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
    return newConversation;
  };

  const addMessage = (conversationId, message) => {
    setConversations(prev =>
      prev.map(conv =>
        conv.id === conversationId
          ? { ...conv, messages: [...(conv.messages || []), message] }
          : conv
      )
    );
  };

  const getCurrentConversation = () => {
    return conversations.find(c => c.id === currentConversationId);
  };

  return (
    <ConversationContext.Provider
      value={{
        conversations,
        currentConversationId,
        setCurrentConversationId: selectConversation,
        createConversation,
        addMessage,
        getCurrentConversation,
        loadConversations,
        loading,
      }}
    >
      {children}
    </ConversationContext.Provider>
  );
};

export const useConversation = () => {
  const context = useContext(ConversationContext);
  if (!context) {
    throw new Error('useConversation must be used within ConversationProvider');
  }
  return context;
};
