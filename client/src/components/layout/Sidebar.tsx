import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUser,
    faGauge,
    faUserShield,
    faCloud,
    faEye,
    faGear,
    faShieldHalved,

} from "@fortawesome/free-solid-svg-icons";
import { NavLink } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';

export default function Sidebar() {

    const currentUser = useAppSelector(
            (state) => state.auth.currentUser
        );
        
    return (
        <aside className="tv-sidebar" id="sidebar">


            <div className="tv-brand">
                <div className="tv-brand-logo">
                    <FontAwesomeIcon icon={faShieldHalved} />
                </div>

                <div>
                    <div className="tv-brand-name">TigerView</div>

                    <div className="tv-brand-subtitle">PACS Management</div>
                </div>
            </div>


            <div className="tv-sidebar-content">

                <div className="tv-menu-section">
                    <div className="tv-menu-title">Main Menu</div>

                    <a href="#" className="tv-menu-item">
                        <span className="tv-menu-icon"> <FontAwesomeIcon icon={faGauge} /> </span>

                        <span> Dashboard </span>
                    </a>
                </div>


                <div className="tv-menu-section">
                    <div className="tv-menu-title">Patient Management</div>

                    <NavLink
                        to="/patients"
                        className={({ isActive }) =>
                            `tv-menu-item ${isActive ? "active" : ""}`
                        }
                    >
                        <span className="tv-menu-icon">
                            <FontAwesomeIcon icon={faUserShield} />
                        </span>

                        <span>Patients</span>
                    </NavLink>

                    <a href="#" className="tv-menu-item">
                        <span className="tv-menu-icon"> <FontAwesomeIcon icon={faCloud} /> </span>

                        <span> Upload DICOM </span>
                    </a>



                    <a href="#" className="tv-menu-item">
                        <span className="tv-menu-icon"> <FontAwesomeIcon icon={faEye} /> </span>

                        <span> DICOM Viewer </span>
                    </a>
                </div>


                <div className="tv-menu-section">
                    <div className="tv-menu-title">User Management</div>


                    <NavLink
                        to="/users"
                        className={({ isActive }) =>
                            `tv-menu-item ${isActive ? "active" : ""}`
                        }
                    >
                        <span className="tv-menu-icon">
                            <FontAwesomeIcon icon={faUser} />
                        </span>

                        <span>Users</span>
                    </NavLink>
                    
                </div>


                <div className="tv-menu-section">
                    <div className="tv-menu-title">System Configuration</div>

                    <a href="#" className="tv-menu-item">
                        <span className="tv-menu-icon"> <FontAwesomeIcon icon={faGear} /> </span>

                        <span> PACS Configuration </span>
                    </a>
                </div>
            </div>


            <div className="tv-sidebar-footer">
                <div className="tv-user-mini">
                    <div className="tv-user-avatar">
                         {currentUser?.firstName?.charAt(0)?.toUpperCase() ?? ""}
                    </div>

                    <div>
                        <div className="tv-user-name">
                            {currentUser?.firstName} {currentUser?.lastName}
                        </div>

                        <div className="tv-user-role">
                             {currentUser?.roleName ?? ""}
                        </div>
                    </div>
                </div>
            </div>
        </aside>

    )
}
