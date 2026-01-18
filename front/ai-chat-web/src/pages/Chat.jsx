import { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useConversation } from '../contexts/ConversationContext';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';

const Chat = () => {
  const { user } = useAuth();
  const { loadConversations } = useConversation();

  useEffect(() => {
    if (user?.id) {
      loadConversations(user.id);
    }
  }, [user?.id]);

  return (
    <div className="flex h-screen">
      <Sidebar />
      <ChatArea />
    </div>
  );
};

export default Chat;
