import { Routes, Route } from "react-router";
import Sidebar from "../components/Sidebar";
import ConversationsList from "../components/ConversationsList";
import ChatWindow from "../components/ChatWindow";
import UserProfile from "../components/UserProfile";

const DashboardPage = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <Routes>
          <Route
            index
            element={
              <div className="flex h-full">
                <ConversationsList />
                <div className="flex flex-1 items-center justify-center bg-white">
                  <div className="text-center text-gray-500">
                    <h3 className="mb-2 text-lg font-medium">
                      Welcome to your messages
                    </h3>
                    <p>Select a conversation to start chatting</p>
                  </div>
                </div>
              </div>
            }
          />
          <Route
            path="chat/:userId"
            element={
              <div className="flex h-full">
                <ConversationsList />
                <ChatWindow />
              </div>
            }
          />
          <Route
            path="profile"
            element={
              <div className="p-8">
                <UserProfile />
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
};

export default DashboardPage;
