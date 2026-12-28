import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { getReply } from "./getReply";
import ChatPage from "./pages/ChatPage";
import HistoryPage from "./pages/HistoryPage";
import useLocalStorage from "./useLocalStorage";

const NEW_CHAT = { messages: [] };

function App() {
  const [chat, setChat] = useLocalStorage("currentChat", NEW_CHAT);
  const [history, setHistory] = useLocalStorage("conversations", []);
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const isSaved = history.some(({ id }) => id === chat.id);

  // Once a chat is saved, later messages and ratings are saved with it too
  const updateChat = (newChat) => {
    setChat(newChat);
    if (isSaved) {
      setHistory(history.map((old) => (old.id === newChat.id ? newChat : old)));
    }
  };

  const handleAsk = (text) => {
    const now = Date.now();
    const reply = getReply(text, chat.productName);
    updateChat({
      ...chat,
      id: chat.id || now,
      productName: reply.productName,
      hasSuggestions: chat.hasSuggestions || reply.hasSuggestions,
      messages: [
        ...chat.messages,
        { sender: "user", text, time: now },
        ...reply.texts.map((replyText) => ({
          sender: "bot",
          text: replyText,
          time: now,
        })),
      ],
    });
  };

  const handleRateMessage = (messageIndex, changes) => {
    updateChat({
      ...chat,
      messages: chat.messages.map((message, index) =>
        index === messageIndex ? { ...message, ...changes } : message
      ),
    });
  };

  const handleRateChat = (changes) => updateChat({ ...chat, ...changes });

  const handleSave = () => {
    if (!isSaved && chat.messages.length > 0) setHistory([...history, chat]);
  };

  const handleNewChat = () => {
    handleSave();
    setChat(NEW_CHAT);
    setIsMenuOpen(false);
    navigate("/");
  };

  const handleShowHistory = () => {
    setIsMenuOpen(false);
    navigate("/history");
  };

  return (
    <div className="app">
      <Sidebar
        isMenuOpen={isMenuOpen}
        onCloseMenu={() => setIsMenuOpen(false)}
        onNewChat={handleNewChat}
        onShowHistory={handleShowHistory}
      />
      <div className="content">
        <Header
          theme={theme}
          onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
          onOpenMenu={() => setIsMenuOpen(true)}
        />
        <Routes>
          <Route
            path="/"
            element={
              <ChatPage
                chat={chat}
                isSaved={isSaved}
                onAsk={handleAsk}
                onSave={handleSave}
                onRateMessage={handleRateMessage}
                onRateChat={handleRateChat}
              />
            }
          />
          <Route path="/history" element={<HistoryPage history={history} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
