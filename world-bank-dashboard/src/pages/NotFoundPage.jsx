import { Link, useLocation } from "react-router";
import { Page, Card, Text, Button } from "../design-system";
export default function NotFoundPage() { const { pathname } = useLocation(); return <Page><Card padding="lg" className="ds-center"><Text as="p" size="4xl">404</Text><Text as="h2" size="lg" weight="bold">Сторінку не знайдено</Text><Text as="p" size="sm" tone="muted" className="ds-mt-1">Адреси «{pathname}» не існує.</Text><Button as={Link} to="/" variant="soft" className="ds-mt-4">На головну</Button></Card></Page>; }
