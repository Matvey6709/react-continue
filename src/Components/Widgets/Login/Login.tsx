import { useState } from 'react';
import { Card } from '../../Layouts/Card';
import s from './Styles.module.scss';

export function Login() {
  const [login, setLogin] = useState('');
  const [pass, setPass] = useState('');

  function clear() {
    setLogin('');
    setPass('');
  }

  return (
    <Card title="Вход">
      <div className={s.login}>
        <input type="text" placeholder="Логин" value={login} onChange={e => setLogin(e.target.value)} />
        <input type="password" placeholder="Пароль" value={pass} onChange={e => setPass(e.target.value)} />
        <button type="button" onClick={clear}>
          Войти
        </button>
      </div>
    </Card>
  );
}
