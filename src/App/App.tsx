import '../Styles/index.scss';
import { Card } from '../Components/Layouts/Card';
import { UserList } from '../Components/Widgets/UserList';
import { Login } from '../Components/Widgets/Login';
import { AutoFocusInput } from '../Components/Widgets/AutoFocusInput';
import s from './Styles.module.scss';

const users = [
  { id: 1, name: 'Матвей', age: 18, city: 'Екб' },
  { id: 2, name: 'Матвей', age: 19, city: 'Екб' },
  { id: 3, name: 'Матвей', age: 20, city: 'Екб' },
];

export function App() {
  return (
    <main className={s.body}>
      <Card title="Card">
        <p>Hello React World!</p>
      </Card>
      <Card title="Мои предметы" isHighlighted={true}>
        <ul>
          <li>Математика</li>
          <li>Информатика</li>
        </ul>
      </Card>
      <Card title="Картинка" isHighlighted={false}>
        <img src="/pic.png" alt="Миньон" width="184" height="320" />
      </Card>
      <UserList users={users} />
      <Login />
      <AutoFocusInput />
    </main>
  );
}
