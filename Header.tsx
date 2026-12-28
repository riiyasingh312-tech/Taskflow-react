interface Props {
  open: number;
}

export function Header({ open }: Props) {
  return <h1>TaskFlow ({open} open)</h1>;
}