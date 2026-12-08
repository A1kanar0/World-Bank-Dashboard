import { useDashboardStore, selectOnlyFavorites } from "../../store";
import CountryTable from "./CountryTable";
import { Card, Status, Text } from "../../design-system";
export default function CountryContainer({ totalCount, processedCountries, loading, error, prevError, year }) {
    const onlyFavorites = useDashboardStore(selectOnlyFavorites);
    let content;
    if (loading) content = <Status variant="loading">Завантаження даних World Bank API...</Status>;
    else if (error) content = <Status variant="danger">⚠️ Помилка завантаження: {error}</Status>;
    else if (!totalCount) content = <Status>Дані відсутні за обраний рік ({year}).</Status>;
    else if (!processedCountries.length) content = <Status>{onlyFavorites ? "Серед обраних немає країн за вказаними фільтрами. Додайте країни зірочкою ★." : "Країн за вказаними фільтрами не знайдено."}</Status>;
    else content = <CountryTable countries={processedCountries}/>;
    return <Card className="ds-full">{prevError && <Text as="p" size="xs" tone="warning" className="ds-mb-4">Не вдалося завантажити дані за {year - 1}: порівняння з минулим роком недоступне.</Text>}{content}</Card>;
}
