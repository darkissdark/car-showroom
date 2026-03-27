import styles from "./VehicleTagList.module.css";

type VehicleTagListProps = {
  tags: string[];
  variant: "card" | "details";
};

export function VehicleTagList({ tags, variant }: VehicleTagListProps) {
  if (tags.length === 0) {
    return null;
  }

  const listClass = variant === "card" ? styles.listCard : styles.listDetails;
  const tagClass = variant === "card" ? styles.tagCard : styles.tagDetails;

  return (
    <ul className={listClass}>
      {tags.map((tag) => (
        <li key={tag} className={tagClass}>
          {tag}
        </li>
      ))}
    </ul>
  );
}
