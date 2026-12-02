import { Card } from '../../Layouts/Card';
import s from './Styles.module.scss';

type User = {
  id: number;
  name: string;
  age: number;
  city: string;
};

type Props = {
  users: User[];
};

export function UserList({ users }: Props) {
  return (
    <div className={s.userList}>
      {users.map(u => (
        <Card key={u.id} title={u.name}>
          <p>Возраст: {u.age}</p>
          <p>Город: {u.city}</p>
        </Card>
      ))}
    </div>
  );
}
