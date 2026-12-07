import type { User } from '../../types/User';
import { Options } from './Options';

type Props = {
  users: User[];
  onChange: (userId: number) => void;
  value: number;
};

export const SelectTable: React.FC<Props> = ({ users, onChange, value }) => {
  return (
    <>
      <div className="field">
        <label htmlFor="userSelect">
          User
          <select
            data-cy="userSelect"
            id="userSelect"
            value={value}
            onChange={event => onChange(+event.target.value)}
          >
            <option value={0} disabled>
              Choose a user
            </option>
            {users.map(user => {
              return <Options key={user.id} user={user} />;
            })}
          </select>
        </label>
      </div>
    </>
  );
};
