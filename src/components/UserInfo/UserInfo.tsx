import { IUser } from '../../types/User';

type User = {
  user: IUser;
};

export const UserInfo = ({ user }: User) => {
  return (
    <a className="UserInfo" href={`mailto:${user.email}`}>
      {user.name}
    </a>
  );
};
