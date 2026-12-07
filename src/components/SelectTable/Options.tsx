import type { User } from '../../types/User';
type Props = { user: User };

export const Options: React.FC<Props> = ({ user }) => {
  return <option value={user.id}>{user.name}</option>;
};
