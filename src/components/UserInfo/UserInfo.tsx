import { User } from '../../types/User';

type Props = {
  user: User;
};

export const UserInfo: React.FC<Props> = ({ user: user }) => {
  const mailToHref = `mailto:${user.email}`;

  return (
    <a className="UserInfo" href={mailToHref}>
      {user.name}
    </a>
  );
};
