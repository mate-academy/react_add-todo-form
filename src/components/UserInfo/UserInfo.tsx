import { User } from '../../types';

type Props = {
  user: User;
};

export const UserInfo = ({ user: { name, email } }: Props) => (
  <a className="UserInfo" href={`mailto:${email}`}>
    {name}
  </a>
);
