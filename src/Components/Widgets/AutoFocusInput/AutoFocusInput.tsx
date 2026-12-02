import { useEffect, useRef } from 'react';
import s from './Styles.module.scss';

export function AutoFocusInput() {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const title = document.title;
    el.focus();
    console.log('Компонент смонтирован');

    const change = () => {
      console.log(el.value);
      document.title = el.value || title;
    };

    el.addEventListener('input', change);

    return () => {
      el.removeEventListener('input', change);
      document.title = title;
    };
  }, []);

  function clear() {
    if (ref.current) {
      ref.current.value = '';
      ref.current.dispatchEvent(new Event('input'));
    }
  }

  function show() {
    if (ref.current) {
      alert(ref.current.value);
    }
  }

  return (
    <div className={s.autoFocusInput}>
      <input ref={ref} type="text" placeholder="Введите текст" />
      <button type="button" onClick={clear}>
        Очистить
      </button>
      <button type="button" onClick={show}>
        Показать сообщение
      </button>
    </div>
  );
}
