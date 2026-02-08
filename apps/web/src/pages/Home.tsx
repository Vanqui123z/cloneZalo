import Sidebar from "../components/component/Sidebar";
import ConversationList from "../components/component/ConversationList";
import ChatPanel from "../components/component/ChatPanel";
import  "../../styles/homeLayout.css";

const HomeLayout: React.FC = () => {
    return (
        <div className="home-layout">
            <div className="d-flex">
                <Sidebar />
                <ConversationList />
                <ChatPanel />
            </div>
        </div>
    );
};

export default HomeLayout;