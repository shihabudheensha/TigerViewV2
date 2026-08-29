import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faPlus, faUserSlash } from "@fortawesome/free-solid-svg-icons";
import { useDeleteUserMutation, useGetUsersQuery } from "../usersApi";
import { useEffect, useState } from "react";
import UserPagination from "../components/UserPagination";
import UserSearch from "../components/UserSearch";
import UserTable from "../components/UserTable";
import UserFormModal from "../components/UserFormModal";
import { isFetchBaseQueryError } from "../../../utils/apiError";
import type { User } from "../types";
import ConfirmDialog from "../../../components/ConfirmDialog";
import { useAppSelector } from "../../../store/hooks";


export default function UsersPage() {
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isUserFormOpen, setIsUserFormOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [deleteError, setDeleteError] = useState("");

  const [deleteUser, { isLoading: isDeletingUser }] = useDeleteUserMutation();

  const pageSize = 5;

  const { data, isLoading, isError, error } = useGetUsersQuery({
    pageNumber,
    pageSize,
    search: debouncedSearch || undefined,
  });

  const totalCount = data?.totalCount ?? 0;
  const totalPages = Math.ceil(totalCount / pageSize);
  const startItem = totalCount === 0 ? 0 : (pageNumber - 1) * pageSize + 1;
  const endItem = Math.min(pageNumber * pageSize, totalCount);

  const currentUser = useAppSelector((state) => state.auth.currentUser);
  const isAdmin = currentUser?.roleName === "Admin";

  const users = data?.items ?? [];

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  if (isLoading) {
    return <div>Loading users...</div>;
  }

  if (isError) {
    console.error("Failed to load users:", error);
    return <div>Failed to load users.</div>;
  }

  const handleDeleteUser = async (userId: number) => {
    try {
      await deleteUser(userId).unwrap();
      setUserToDelete(null);
    } catch (error: unknown) {
      console.error("Failed to deactivate user:", error);

      if (isFetchBaseQueryError(error)) {
        if (error.status === 400) {
          const data = error.data as {
            message?: string;
          };

          setDeleteError(data.message ?? "This user cannot be deactivated.");

          return;
        }

        if (error.status === 404) {
          setDeleteError("User not found.");

          return;
        }
      }

      setDeleteError("Failed to deactivate user. Please try again.");
    }
  };

  return (
    <section className="tv-content">
      {/* =================================================
                 PAGE HEADER
            ================================================== */}
      {isAdmin && (
        <div className="tv-card tv-page-card">
          <div className="tv-page-card-left">
            <div className="tv-page-icon">
              <FontAwesomeIcon icon={faUser} />
            </div>

            <div>
              <h2>User Management</h2>

              <p>Manage system users and their assigned roles.</p>
            </div>
          </div>

          <button
            type="button"
            className="tv-btn tv-btn-primary"
            onClick={() => {
              setIsUserFormOpen(true);
              setSelectedUserId(null);
            }}
          >
            <span>
              {" "}
              <FontAwesomeIcon icon={faPlus} />{" "}
            </span>

            <span> Add User </span>
          </button>
        </div>
      )}

      {/* =================================================
                 SEARCH AND FILTERS
            ================================================== */}

      <UserSearch
        value={search}
        onChange={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
      />

      {/* =================================================
                 USERS TABLE
            ================================================== */}

      <div className="tv-card tv-table-card">
        <UserTable
          users={users}
          isAdmin={isAdmin}
          onEdit={(userId) => {
            setSelectedUserId(userId);
            setIsUserFormOpen(true);
          }}
          onDelete={(user) => {
            setDeleteError("");
            setUserToDelete(user);
          }}
        />

        {/* =================================================
                     FOOTER
                ================================================== */}

        <div className="tv-table-footer">
          <div className="tv-results" id="resultsText">
            Showing {startItem} to {endItem} of {totalCount} users
          </div>

          <UserPagination
            pageNumber={pageNumber}
            totalPages={totalPages}
            onPageChange={setPageNumber}
          />
        </div>
      </div>

      {/* =================================================
                 INFORMATION
            ================================================== */}

      <div className="tv-info-card">
        <div className="tv-info-icon">i</div>

        <div>
          <strong> User access is controlled by assigned roles </strong>

          <p>
            Deactivated users cannot log in to TigerView. You can reactivate
            them whenever required.
          </p>
        </div>
      </div>

      {isUserFormOpen && (
        <UserFormModal
          userId={selectedUserId}
          onClose={() => {
            setIsUserFormOpen(false);
            setSelectedUserId(null);
          }}
        />
      )}

      {userToDelete && (
        <ConfirmDialog
          title="Delete User?"
          message={
            <>
              Are you sure you want to delete{" "}
              <strong>
                {userToDelete.firstName} {userToDelete.lastName}
              </strong>
              ? This user will no longer be able to sign in to TigerView.
            </>
          }
          confirmText="Delete"
          confirmIcon={faUserSlash}
          onCancel={() => {
            setUserToDelete(null);
          }}
          onConfirm={() => {
            handleDeleteUser(userToDelete.id);
          }}
          isLoading={isDeletingUser}
          error={deleteError}
        />
      )}
    </section>
  );
}
