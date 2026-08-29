import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleDown,
  faUser,
  faKey,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
import { useLogoutMutation } from "../../features/auth/authApi";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";

export default function TopBar() {
  const pageInfo: Record<
    string,
    {
      title: string;
      parent: string;
    }
  > = {
    "/users": {
      title: "Users",
      parent: "Admin",
    },

    "/patients": {
      title: "Patients",
      parent: "Admin",
    },
    "/pacs": {
      title: "PACS Configuration",
      parent: "Configuration",
    },
    "/viewer": {
      title: "Viewer",
      parent: "Viewer",
    },
  };

  const getPageInfo = () => {
    if (
      location.pathname.startsWith("/patients/") &&
      location.pathname.includes("/upload-groups/") &&
      location.pathname.endsWith("/viewer")
    ) {
      return {
        title: "DICOM Viewer",
        parent: "Patient Details",
      };
    }

    if (location.pathname.includes("/dicom/upload")) {
      return {
        title: "Upload DICOM",
        parent: "Patient Details",
      };
    }

    if (location.pathname.startsWith("/patients/")) {
      return {
        title: "Patient Details",
        parent: "Patients",
      };
    }

    return pageInfo[location.pathname];
  };

  const currentPage = getPageInfo();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const [logoutApi] = useLogoutMutation();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const currentUser = useAppSelector((state) => state.auth.currentUser);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      dispatch(logout());
      navigate("/login", { replace: true });
    }
  };

  return (
    <header className="tv-header">
      <div className="tv-header-left">
        {/* Mobile Menu */}

        <button
          type="button"
          className="tv-mobile-menu"
          aria-label="Open navigation menu"
        >
          ☰
        </button>

        <div>
          <div className="tv-page-title">
            {currentPage?.title ?? "TigerView"}
          </div>

          <div className="tv-breadcrumb">
            <span> {currentPage?.parent ?? ""} </span>

            <span> › </span>

            <span> {currentPage.title} </span>
          </div>
        </div>
      </div>

      <div className="tv-header-right">
        <div className="tv-profile-wrapper" ref={profileRef}>
          <button
            type="button"
            className="tv-admin-profile"
            onClick={() => setProfileMenuOpen(!profileMenuOpen)}
          >
            <div className="tv-user-avatar">
              {currentUser?.firstName?.charAt(0)?.toUpperCase() ?? ""}
            </div>

            <div className="tv-profile-details">
              <div className="tv-user-name">
                {currentUser?.firstName} {currentUser?.lastName}
              </div>

              <div className="tv-user-role">{currentUser?.roleName ?? ""}</div>
            </div>

            <span className="tv-profile-arrow">
              <FontAwesomeIcon icon={faAngleDown} />
            </span>
          </button>

          {profileMenuOpen && (
            <div className="tv-profile-menu">
              <div className="tv-profile-menu-header">
                <div className="tv-user-avatar">
                  {currentUser?.firstName?.charAt(0)?.toUpperCase() ?? ""}
                </div>

                <div>
                  <div className="tv-menu-user-name">
                    {currentUser?.firstName} {currentUser?.lastName}
                  </div>

                  <div className="tv-menu-user-email">
                    {currentUser?.email ?? ""}
                  </div>
                </div>
              </div>

              <div className="tv-profile-menu-divider"></div>

              <button className="tv-profile-menu-item">
                <span className="tv-profile-menu-icon">
                  <FontAwesomeIcon icon={faUser} />
                </span>

                <span>My Profile</span>
              </button>

              <button className="tv-profile-menu-item">
                <span className="tv-profile-menu-icon">
                  <FontAwesomeIcon icon={faKey} />
                </span>

                <span>Change Password</span>
              </button>

              <div className="tv-profile-menu-divider"></div>

              <button
                className="tv-profile-menu-item tv-profile-logout"
                onClick={handleLogout}
              >
                <span className="tv-profile-menu-icon">
                  <FontAwesomeIcon icon={faRightFromBracket} />
                </span>

                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
