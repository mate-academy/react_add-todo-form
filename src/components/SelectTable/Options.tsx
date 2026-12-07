type Props = {
  user: {
    id: number;
    name: string;
  };
};

export const Options: React.FC<Props> = ({ user }) => {
  return <option value={user.id}>{user.name}</option>;
};
