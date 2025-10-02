import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import { api } from "../lib/api";
import type { Conversation, User } from "../types";
import { Input } from "@/components/ui/input";
import { Search, User as UserIcon } from "lucide-react";

const ConversationsList = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const { userId: currentChatUserId } = useParams();

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      searchUsers();
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const fetchConversations = async () => {
    try {
      const response = await api.messages.getConversations();
      if (response.ok) {
        const data = await response.json();
        setConversations(data.conversations || []);
      }
    } catch (error) {
      console.error("Error fetching conversations:", error);
    } finally {
      setLoading(false);
    }
  };

  const searchUsers = async () => {
    setSearching(true);
    try {
      const response = await api.users.search(searchQuery);
      if (response.ok) {
        const data = await response.json();
        setSearchResults(data.users || []);
      }
    } catch (error) {
      console.error("Error searching users:", error);
    } finally {
      setSearching(false);
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours =
      Math.abs(now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else if (diffInHours < 168) {
      return date.toLocaleDateString([], { weekday: "short" });
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" });
    }
  };

  const displayResults = searchQuery.trim() ? searchResults : conversations;

  return (
    <div className="flex h-full w-80 flex-col border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 p-4">
        <div className="relative">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
          <Input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center p-8">
            <div className="h-6 w-6 animate-spin rounded-full border-b-2 border-blue-600"></div>
          </div>
        ) : displayResults.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            {searchQuery.trim() ? (
              searching ? (
                <div className="flex items-center justify-center">
                  <div className="h-4 w-4 animate-spin rounded-full border-b-2 border-blue-600"></div>
                  <span className="ml-2">Searching...</span>
                </div>
              ) : (
                "No users found"
              )
            ) : (
              "No conversations yet"
            )}
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {displayResults.map((item) => {
              const isConversation = "last_message_time" in item;
              const user = item as User | Conversation;
              const isActive = currentChatUserId === user.id;

              return (
                <Link
                  key={user.id}
                  to={`/dashboard/chat/${user.id}`}
                  className={`block p-4 transition-colors hover:bg-gray-50 ${
                    isActive ? "border-r-2 border-blue-500 bg-blue-50" : ""
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      {user.avatarUrl ? (
                        <img
                          className="h-10 w-10 rounded-full"
                          src={user.avatarUrl}
                          alt={user.username}
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
                          <UserIcon className="h-5 w-5 text-gray-600" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="truncate text-sm font-medium text-gray-900">
                          {user.firstName && user.lastName
                            ? `${user.firstName} ${user.lastName}`
                            : user.username}
                        </p>
                        {isConversation && (
                          <span className="text-xs text-gray-500">
                            {formatTime(
                              (item as Conversation).last_message_time,
                            )}
                          </span>
                        )}
                      </div>
                      <p className="truncate text-sm text-gray-500">
                        @{user.username}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationsList;
