import React from 'react';
import { User } from '../../types';

type Props = {
  user: User;
};

export const UserInfo: React.FC<Props> = ({ user }) => (
  <a className="userInfo" href={`mailto:${user.email}`}>
    {user.name}
  </a>
);
