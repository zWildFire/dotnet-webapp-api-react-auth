import styles from './UserSearch.module.scss';
import { useState } from "react";
import { useUserRoleByEmail } from '../api/getUserRoleByEmail';
import { useUserRoleByCNP } from '../api/getUserRoleByCNP';
import 'remixicon/fonts/remixicon.css'; 
import { motion, AnimatePresence } from "framer-motion";
import { useDeleteUserByEmail } from '../api/deleteUserByEmail';
import { useLockUserByEmail, useUnlockUserByEmail } from '../api/lockUnlockUser';
import toast from 'react-hot-toast';

export function UserSearch() {
  const [searchType, setSearchType] = useState("email");
  const [hasSearched, setHasSearched] = useState(false);
  const [emailValue, setEmailValue] = useState("");
  const [cnpValue, setCnpValue] = useState("");

  const {
    deleteUser,
  } = useDeleteUserByEmail();

  const {
    lockUser,
  } = useLockUserByEmail();

  const {
    unlockUser,
  } = useUnlockUserByEmail();

  const {
    data: emailData,
    loading: emailLoading,
    fetchUserRole
  } = useUserRoleByEmail();

  const {
    data: cnpData,
    loading: cnpLoading,
    fetchUserRoleByCNP,
  } = useUserRoleByCNP();

  const currentEmail =
    searchType === "email"
      ? emailData?.email
      : cnpData?.email;

  const handleTypeChange = (type) => {
    setSearchType(type);
  };

  const handleInputChange = (e) => {
    if (searchType === "email") {
      setEmailValue(e.target.value);
    } else {
      setCnpValue(e.target.value);
    }
  };

  const searchUser = async () => {
  setHasSearched(true);
  if (searchType === "email") {
    await toast.promise(
      fetchUserRole(emailValue),
      {
        loading: 'Searching user by email...',
        success: 'User found!',
        error: (err) => err?.message || 'Could not find user.',
      }
    );
  } else {
    await toast.promise(
      fetchUserRoleByCNP(cnpValue),
      {
        loading: 'Searching user by CNP...',
        success: 'User found!',
        error: (err) => err?.message || 'Could not find user.',
      }
    );
  }
};

  const handleDelete = () => {
  if (!currentEmail) return;
  toast.promise(
    deleteUser(currentEmail),
    {
      loading: 'Deleting user...',
      success: 'User deleted!',
      error: (err) => err?.message || 'Could not delete user.',
    }
  );
};

const handleLock = () => {
  if (!currentEmail) return;
  toast.promise(
    lockUser(currentEmail),
    {
      loading: 'Deactivating user...',
      success: 'User deactivated!',
      error: (err) => err?.message || 'Could not deactivate user.',
    }
  );
};

const handleUnlock = () => {
  if (!currentEmail) return;
  toast.promise(
    unlockUser(currentEmail),
    {
      loading: 'Activating user...',
      success: 'User activated!',
      error: (err) => err?.message || 'Could not activate user.',
    }
  );
};


  return (
    <div className={styles["user-search-container"]}>
      <section className={styles["search-section"]}>
        <h2 className={styles["search-user-title"]}>
          Delete/Deactivate User Account
        </h2>
        <div className={styles["search-radio-group"]}>
          <label>
            <input
              type="radio"
              checked={searchType === "email"}
              onChange={() => handleTypeChange("email")}
            />
            Email
          </label>
          <label>
            <input
              type="radio"
              checked={searchType === "cnp"}
              onChange={() => handleTypeChange("cnp")}
            />
            CNP
          </label>
        </div>
        <div className={styles["search-input-group"]}>
          <label htmlFor="search-input">
            {searchType === "email" ? "Email:" : "CNP:"}
          </label>
          <input
            id="search-input"
            type="text"
            value={searchType === "email" ? emailValue : cnpValue}
            onChange={handleInputChange}
          />
          <button onClick={searchUser} disabled={emailLoading || cnpLoading}>
            Search
          </button>
        </div>
        {/* Display results or errors */}
        {hasSearched && (
          <>
            <AnimatePresence mode="wait">
              {searchType === "email" && emailData && (
                <motion.div
                  key="emailData"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div>
                    <h3 className={styles["user-info-title"]}>User Info</h3>
                    <p>
                      <strong>Email:</strong> {emailData.email}
                    </p>
                    <p>
                      <strong>CNP:</strong> {emailData.cnp}
                    </p>
                    <p>
                      <strong>Role:</strong> {emailData.role}
                    </p>
                  </div>
                  <div className={styles["action-buttons"]}>
                    <button
                      disabled={emailLoading || cnpLoading}
                      onClick={handleDelete}
                    >
                      ❌ Delete
                    </button>
                    <button
                      disabled={emailLoading || cnpLoading}
                      onClick={handleLock}
                    >
                      <i className="ri-prohibited-line"></i>
                      Lockout
                    </button>
                    <button
                      disabled={emailLoading || cnpLoading}
                      onClick={handleUnlock}
                    >
                      <i
                        className="ri-lock-unlock-line"
                        style={{ color: "lightgreen" }}
                      ></i>
                      Activate
                    </button>
                  </div>
                </motion.div>
              )}
              {searchType === "cnp" && cnpData && (
                <motion.div
                  key="cnpData"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div>
                    <h3 className={styles["user-info-title"]}>User Info</h3>
                    <p>
                      <strong>Email:</strong> {cnpData.email}
                    </p>
                    <p>
                      <strong>CNP:</strong> {cnpData.cnp}
                    </p>
                    <p>
                      <strong>Role:</strong> {cnpData.role}
                    </p>
                  </div>
                  <div className={styles["action-buttons"]}>
                    <button
                      disabled={emailLoading || cnpLoading}
                      onClick={handleDelete}
                    >
                      ❌ Delete
                    </button>
                    <button
                      disabled={emailLoading || cnpLoading}
                      onClick={handleLock}
                    >
                      <i className="ri-prohibited-line"></i>
                      Lockout
                    </button>
                    <button
                      disabled={emailLoading || cnpLoading}
                      onClick={handleUnlock}
                    >
                      <i
                        className="ri-lock-unlock-line"
                        style={{ color: "lightgreen" }}
                      ></i>
                      Activate
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </section>
    </div>
  );

}

export default UserSearch;