import React from "react";

const Sidebar: React.FC = () => {
    return (
        <div className="sidebar">
            <div className="sidebar-avatar">
                <img src="https://voca-land.sgp1.cdn.digitaloceanspaces.com/0/1757655365225/4ab6f152.jpg" alt="Avatar" />
            </div>
            <div className="sidebar-menu">
                <div className="sidebar-menu-top">
                    <div className="sidebar-icon active">
                        <i className="bi bi-chat-dots-fill"></i>
                    </div>
                    <div className="sidebar-icon">
                        <i className="bi bi-person-lines-fill"></i>
                    </div>
                    <div className="sidebar-icon">
                        <i className="bi bi-check2-square"></i>
                    </div>
                </div>
                <div className="sidebar-menu-bottom">
                    <div className="sidebar-icon">
                        <i className="bi bi-cloud-arrow-up"></i>
                    </div>
                    <div className="sidebar-icon">
                        <i className="bi bi-box-arrow-in-down"></i>
                    </div>
                    <div className="sidebar-icon">
                        <i className="bi bi-gear"></i>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
