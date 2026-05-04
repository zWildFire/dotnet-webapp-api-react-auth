import styles from './UserManagement.module.scss';
import { UserCreate } from './UserCreate';
import { UserFilter } from './UserFilter';
import { UserSearch } from './UserSearch';

function UserManagement() {

  return(
    <div className={styles["user-management-container"]}>
    <h2>User Management</h2>
      <UserSearch />
      <UserCreate />
      <UserFilter />
    </div>
  );

}

export default UserManagement;