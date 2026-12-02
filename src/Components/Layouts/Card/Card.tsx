import { ReactNode } from 'react';
import cn from 'classnames';
import s from './Styles.module.scss';

type Props = {
  title: string;
  children: ReactNode;
  isHighlighted?: boolean;
};

export function Card({ title, children, isHighlighted = false }: Props) {
  return (
    <div className={cn(s.card, isHighlighted ? s.green : s.white)}>
      <h2 className={s.title}>{title}</h2>
      {children}
    </div>
  );
}
