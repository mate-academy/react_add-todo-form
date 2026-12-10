type Props = {
  user: {
    id: number;
    name: string;
    username: string;
    email: string;
  };
};

export const UserInfo: React.FC<Props> = ({ user: user }) => {
  const mailToHref = `mailto:${user.email}`;

  return (
    <a className="UserInfo" href={mailToHref}>
      {user.name}
    </a>
  );
};
