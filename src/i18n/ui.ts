export const locales = ["en", "ro"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const languageNames: Record<Locale, string> = {
	en: "English",
	ro: "Română",
};

const en = {
	"site.title": "Popescu Florin-Iulian",
	"site.description":
		"Portfolio of Popescu Florin-Iulian: projects, experience and more.",
	"site.role": "Computer Science Student, 3rd Year",
	"site.university": "Romanian-American University",
	"menu.label": "Main menu",
	"menu.projects": "Projects",
	"menu.experience": "Experience",
	"menu.cv": "Curriculum Vitae",
	"menu.others": "Others",
	"menu.contact": "Contact",
	"nav.back": "Back to menu",
	"nav.language": "Language",
	"theme.label": "Colour theme",
	"theme.light": "Light theme",
	"theme.dark": "Dark theme",
	"projects.title": "Projects",
	"projects.search": "Search projects",
	"projects.empty": "No projects yet.",
	"projects.draft": "draft",
	"project.back": "All projects",
	"project.view": "View the project",
	"experience.title": "Experience",
	"experience.intro": "My work experience and CV will go here.",
	"others.title": "Others",
	"others.intro": "Everything else: notes, experiments and things I like.",
	"others.site": "About this site",
	"others.stack": "Tech stack",
	"others.fonts": "Fonts",
	"others.fontsLicense": "Both under the SIL Open Font License.",
	"others.image": "Image",
	"others.catBefore": "Sleeping cat image inspired by ",
	"others.catLink": "photo",
	"contact.title": "Contact",
	"contact.intro": "The easiest way to reach me is by email.",
	"contact.copy": "Copy the username",
	"contact.copied": "copied",
	"search.title": "Search",
	"search.placeholder": "Search projects",
	"search.devNote":
		"The search index only exists after a build: run bun run build then bun run preview.",
} as const;

export type UiKey = keyof typeof en;

const ro: Record<UiKey, string> = {
	"site.title": "Popescu Florin-Iulian",
	"site.description":
		"Portofoliul lui Popescu Florin-Iulian: proiecte, experiență și altele.",
	"site.role": "Student la Informatică, anul III",
	"site.university": "Universitatea Româno-Americană",
	"menu.label": "Meniu principal",
	"menu.projects": "Proiecte",
	"menu.experience": "Experiență",
	"menu.cv": "Curriculum Vitae",
	"menu.others": "Altele",
	"menu.contact": "Contact",
	"nav.back": "Înapoi la meniu",
	"nav.language": "Limbă",
	"theme.label": "Temă de culori",
	"theme.light": "Temă luminoasă",
	"theme.dark": "Temă întunecată",
	"projects.title": "Proiecte",
	"projects.search": "Caută în proiecte",
	"projects.empty": "Încă nu există proiecte.",
	"projects.draft": "ciornă",
	"project.back": "Toate proiectele",
	"project.view": "Vezi proiectul",
	"experience.title": "Experiență",
	"experience.intro": "Aici vor fi experiența mea profesională și CV-ul.",
	"others.title": "Altele",
	"others.intro": "Restul: notițe, experimente și lucruri care îmi plac.",
	"others.site": "Despre acest site",
	"others.stack": "Tehnologii",
	"others.fonts": "Fonturi",
	"others.fontsLicense": "Ambele sub licența SIL Open Font License.",
	"others.image": "Imagine",
	"others.catBefore": "Imaginea pisicii care doarme este inspirată de această ",
	"others.catLink": "fotografie",
	"contact.title": "Contact",
	"contact.intro": "Cel mai ușor mă găsești pe email.",
	"contact.copy": "Copiază numele de utilizator",
	"contact.copied": "copiat",
	"search.title": "Căutare",
	"search.placeholder": "Caută în proiecte",
	"search.devNote":
		"Indexul de căutare există doar după build: rulează bun run build, apoi bun run preview.",
};

const ui: Record<Locale, Record<UiKey, string>> = { en, ro };

export function getLocale(currentLocale: string | undefined): Locale {
	return currentLocale === "ro" ? "ro" : defaultLocale;
}

export function getTranslations(locale: Locale) {
	return (key: UiKey) => ui[locale][key];
}

/** Path of a page in this locale, from its English path: "/projects/" → "/ro/projects/". */
export function localizePath(path: string, locale: Locale): string {
	return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** The same page in the other language. */
export function switchLocalePath(pathname: string, target: Locale): string {
	const base = pathname.replace(/^\/ro(?=\/|$)/, "") || "/";
	return localizePath(base, target);
}
