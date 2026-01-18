import { MessageSquare, Plus, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useConversation } from '../contexts/ConversationContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { conversations, currentConversationId, setCurrentConversationId, createConversation } = useConversation();

  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col h-screen">
      <div className="p-4 border-b border-gray-700">
        <button
          onClick={createConversation}
          className="w-full flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          <Plus size={20} />
          <span>New Chat</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {conversations.map((conv) => (
          <button
            key={conv.id}
            onClick={() => setCurrentConversationId(conv.id)}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg mb-1 transition-colors ${
              currentConversationId === conv.id
                ? 'bg-gray-700'
                : 'hover:bg-gray-800'
            }`}
          >
            <MessageSquare size={16} />
            <span className="truncate text-sm">{conv.title}</span>
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">{user?.username}</span>
          <button
            onClick={logout}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
