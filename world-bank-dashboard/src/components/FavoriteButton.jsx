import { usePreferencesStore, makeSelectIsFavorite } from "../store";
import { Button, Text } from "../design-system";
export default function FavoriteButton({ code, withLabel = false }) {
    const isFavorite = usePreferencesStore(makeSelectIsFavorite(code));
    const toggleFavorite = usePreferencesStore(state => state.toggleFavorite);
    const label = isFavorite ? "Прибрати з обраного" : "Додати в обране";
    return <Button variant={withLabel ? "secondary" : "star"} size={withLabel ? "md" : "bare"} selected={isFavorite} aria-pressed={isFavorite} title={label} aria-label={label} onClick={e => { e.stopPropagation(); toggleFavorite(code); }}><span aria-hidden="true">{isFavorite ? "★" : "☆"}</span>{withLabel && <Text tone="secondary">{isFavorite ? "В обраному" : "Додати в обране"}</Text>}</Button>;
}
