import { IUser } from '../../types/User';

type Props = {
  users: IUser[];
  value: string;
  onChange: (value: string) => void;
  showError: boolean;
};

export const SelectField = ({ users, value, onChange, showError }: Props) => {
  return (
    <div className="field">
      <label htmlFor="userSelect">User:</label>
      <select
        id="userSelect"
        data-cy="userSelect"
        value={value}
        onChange={event => onChange(event.target.value)}
      >
        <option value="" disabled>
          Choose a user
        </option>

        {users.map(user => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      {showError && <span className="error">Please choose a user</span>}
    </div>
  );
};
