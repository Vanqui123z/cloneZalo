import React from "react";

const ChatPanel: React.FC = () => {
    return (
        <div className="chat-panel flex-grow-1">
            <div className="chat-header">
                <div className="chat-header-info">
                    <div className="chat-header-avatar">
                        <img src="https://i.pravatar.cc/150?img=1" alt="Avatar" />
                    </div>
                    <div>
                        <div className="chat-header-name">Chị Giang Apec</div>
                        <div className="chat-header-status">
                            <i className="bi bi-circle-fill" style={{ fontSize: '8px' }}></i>
                        </div>
                    </div>
                </div>
                <div className="chat-header-actions">
                    <i className="bi bi-bookmark"></i>
                    <i className="bi bi-search"></i>
                    <i className="bi bi-camera-video"></i>
                    <i className="bi bi-layout-sidebar-reverse"></i>
                </div>
            </div>

            <div className="chat-messages">
                {/* Sent Message */}
                <div className="message sent">
                    <div className="message-avatar">
                        <img src="https://voca-land.sgp1.cdn.digitaloceanspaces.com/0/1757655365225/4ab6f152.jpg" alt="Me" />
                    </div>
                    <div className="message-content">
                        <div className="message-bubble">
                            Tập đoàn APEC xin trân trọng thông báo....<br />
                            Nội dung gửi tin nhắn tự động .......
                        </div>
                        <div className="message-time">15:21 Hôm qua</div>
                    </div>
                </div>

                {/* Received Message */}
                <div className="message received">
                    <div className="message-avatar">
                        <img src="https://i.pravatar.cc/150?img=1" alt="Contact" />
                    </div>
                    <div className="message-content">
                        <div className="message-bubble">
                            Tôi muốn biết thêm thông tin chi tiết về chiến dịch bên cty bạn<br />
                            bạn có thể nói rõ hơn không
                        </div>
                    </div>
                </div>

                {/* Call Message */}
                <div className="message received">
                    <div className="message-avatar">
                        <img src="https://i.pravatar.cc/150?img=1" alt="Contact" />
                    </div>
                    <div className="message-content">
                        <div className="message-call">
                            <div className="message-call-title">Cuộc gọi thoại đến</div>
                            <div className="message-call-duration">
                                <i className="bi bi-telephone"></i> 0 phút 8 giây
                            </div>
                            <div className="message-call-action">GỌI LẠI</div>
                        </div>
                        <div className="message-time">15:22</div>
                    </div>
                </div>
            </div>

            <div className="chat-input-container">
                <div className="chat-input-toolbar">
                    <i className="bi bi-stickies"></i>
                    <i className="bi bi-image"></i>
                    <i className="bi bi-paperclip"></i>
                    <i className="bi bi-card-image"></i>
                    <i className="bi bi-film"></i>
                    <i className="bi bi-clock-history"></i>
                    <i className="bi bi-card-checklist"></i>
                    <i className="bi bi-scissors"></i>
                    <i className="bi bi-exclamation-lg"></i>
                </div>
                <div className="chat-input-area">
                    <input type="text" placeholder="Nhập @, tin nhắn tới Chị Giang Apec" />
                    <div className="chat-input-actions">
                        <i className="bi bi-fonts"></i>
                        <i className="bi bi-emoji-smile"></i>
                        <i className="bi bi-at"></i>
                        <i className="bi bi-hand-thumbs-up-fill" style={{ color: '#f8c51c' }}></i>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatPanel;
