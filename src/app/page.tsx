import { getLocales } from "@/lib/strapi";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export default async function RootPage() {
	await connection();
	const locales = await getLocales();
	const defaultLocale = locales.find((l) => l.isDefault) ?? locales[0];
	redirect(`/${defaultLocale.code}`);
}
