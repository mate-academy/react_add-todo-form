import { User } from '../../types/user';

interface Props {
  users: User[];
  userId: number;
  hasError: boolean;
  onChange: (id: number) => void;
}

export const UserSelect: React.FC<Props> = ({
  users,
  userId,
  onChange,
  hasError,
}) => {
  return (
    <div className="field">
      <div className="control">
        <label htmlFor="userSelect" className="label">
          User:
        </label>

        <div className="select">
          <select
            id="userSelect"
            data-cy="userSelect"
            value={userId}
            onChange={event => onChange(+event.target.value)}
          >
            {userId === 0 && <option value={0}>Choose a user</option>}

            {users.map(user => (
              <option value={user.id} key={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasError && <span className="error">Please choose a user</span>}
    </div>
  );
};
