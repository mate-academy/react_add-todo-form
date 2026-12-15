import { useState } from 'react';
import usersFromServer from '../../api/users';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export const SelectField = ({ value, onChange }: Props) => {
  const [touched, setTouched] = useState(false);
  const hasError = touched && value === '';

  return (
    <div className="field">
      <label htmlFor="userSelect">User:</label>
      <select
        id="userSelect"
        data-cy="userSelect"
        value=""
        onChange={event => onChange(event.target.value)}
        onBlur={() => setTouched(true)}
      >
        <option value="" disabled>
          Choose a user
        </option>

        {usersFromServer.map(user => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      {hasError && <span className="error">Please choose a user</span>}
    </div>
  );
};
