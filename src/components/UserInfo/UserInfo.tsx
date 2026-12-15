import { IUser } from '../../types/User';

type User = {
  user: IUser | null;
};

export const UserInfo = ({ user }: User) => {
  if (!user) {
    return null;
  }

  return (
    <a className="UserInfo" href={`mailto:${user.email}`}>
      {user.name}
    </a>
  );
};
