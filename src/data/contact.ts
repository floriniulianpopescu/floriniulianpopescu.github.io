import { siDiscord, siGithub, siGoodreads, siInstagram } from "simple-icons";

// Contact details shown on the Contact page. Brand icons are filled paths on a
// 24×24 grid, from Simple Icons (CC0) where available.
export interface ContactLink {
	label: string;
	/** Filled 24×24 icon path, or "envelope" for the hand-drawn mail icon. */
	icon: string;
	text: string;
	/** Leave out for handles without a profile URL; the page offers a copy button. */
	href?: string;
}

// LinkedIn isn't in Simple Icons any more, so this is a plain "in" mark.
const linkedinPath =
	"M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z";

export const contactLinks: ContactLink[] = [
	{
		label: "Email",
		icon: "envelope",
		href: "mailto:iulian2414@gmail.com",
		text: "iulian2414@gmail.com",
	},
	{
		label: "GitHub",
		icon: siGithub.path,
		href: "https://github.com/floriniulianpopescu",
		text: "github.com/floriniulianpopescu",
	},
	{
		label: "LinkedIn",
		icon: linkedinPath,
		href: "https://www.linkedin.com/in/florin-iulian-popescu",
		text: "linkedin.com/in/florin-iulian-popescu",
	},
	{
		label: "Discord",
		icon: siDiscord.path,
		text: "iulian2414",
	},
	{
		label: "Instagram",
		icon: siInstagram.path,
		href: "https://www.instagram.com/iulian2476/",
		text: "instagram.com/iulian2476",
	},
	{
		label: "Goodreads",
		icon: siGoodreads.path,
		href: "https://www.goodreads.com/user/show/188216864-popescu-iulian",
		text: "goodreads.com/...popescu-iulian",
	},
];
