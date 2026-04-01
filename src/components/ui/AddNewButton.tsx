interface Props {
  title: string;
  onClick: () => void;
}

export default function AddNewButton({ title, onClick }: Props) {
  return (
    <a onClick={onClick} className="add-entity-card">
      <div>
        <i className="fas fa-plus"></i>
        <div>{title}</div>
      </div>
    </a>
  );
}
