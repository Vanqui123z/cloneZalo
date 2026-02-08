import React, { useEffect, useState } from "react";
import useAllUser from "../../hooks/user/useAllUser";

type userType = {

    displayName: string,
    avatar: string
    bio: string
}

const ConversationList: React.FC = () => {
    const [user, setUser] = useState<userType[]>();
    const { dataUser, loading, message } = useAllUser();

    useEffect(() => {
        const fetchUsers = async () => {
            const users = await dataUser();
            setUser(users);
        }
        fetchUsers();
    }, [])



    return (
        <div className="conversation-panel" style={{ width: '320px' }}>
            <div className="conversation-header">
                <div className="search-box">
                    <i className="bi bi-search"></i>
                    <input type="text" placeholder="Tìm kiếm" />
                    <div className="search-actions">
                        <i className="bi bi-person-plus"></i>
                        <i className="bi bi-people"></i>
                    </div>
                </div>
            </div>
            <div className="conversation-tabs">
                <span className="tab-item active">Tất cả</span>
                <span className="tab-item">Chưa đọc</span>
                <div className="tab-filter">
                    <span>Phân loại</span>
                    <i className="bi bi-chevron-down"></i>
                </div>
                <i className="bi bi-three-dots"></i>
            </div>
            <div className="conversation-list">
                {loading && <p>Đang tải danh bạ...</p>}
                {message && <p>{message}</p>}
                {user && user.map((item, index) => (
                        <div key={index} className="conversation-item active">
                        <div className="conversation-avatar">
                            <img src={item.avatar} alt="Avatar" />
                        </div>
                        <div className="conversation-info">
                            <div className="conversation-name">{item.displayName}</div>
                            <div className="conversation-preview">
                                <i className="bi bi-telephone"></i> Cuộc gọi thoại đến
                            </div>
                        </div>
                        <div className="conversation-meta">
                            <div className="conversation-time">Hôm qua</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ConversationList;
