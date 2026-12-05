// One is picked at random on each visit to the home page. They stay in
// English on the Romanian pages too.
export interface Quote {
	text: string;
	author: string;
}

export const quotes: Quote[] = [
	{
		text: "There are only two kinds of languages: the ones people complain about and the ones nobody uses.",
		author: "Bjarne Stroustrup",
	},
	{
		text: "If debugging is the process of removing software bugs, then programming must be the process of putting them in.",
		author: "Edsger W. Dijkstra",
	},
	{
		text: "Always code as if the guy who ends up maintaining your code will be a violent psychopath who knows where you live.",
		author: "Rick Osborne",
	},
	{
		text: "There are 10 types of people in the world: those who understand binary, and those who don't.",
		author: "Unknown (Programmer Folklore)",
	},
	{
		text: "Hardware is the part of a computer that you can kick; software is the part that you can only curse at.",
		author: "Jeff Pesis",
	},
	{
		text: "Beware of bugs in the above code; I have only proved it correct, not tried it.",
		author: "Donald Knuth",
	},
	{
		text: "The best way to predict the future is to invent it.",
		author: "Alan Kay",
	},
	{
		text: "The most important property of a program is whether it accomplishes the intention of its user.",
		author: "C.A.R. Hoare",
	},
	{
		text: "An algorithm is a finite answer to an infinite number of questions.",
		author: "Stephen Cole Kleene",
	},
	{
		text: "The key to understanding complicated things is knowing what not to look at.",
		author: "Gerald Jay Sussman",
	},
	{
		text: "Coding is to programming what typing is to writing, if you learn to program by learning to code, you essentially only know how to type.",
		author: "Leslie Lamport",
	},
	{
		text: "First, there was Pope John. Then, there was Pope Paul. Then, John Paul. Naturally, the next guy should have been Paul John Paul; unfortunately he called himself John Paul II instead and broke the Fibonacci sequence.",
		author: "Gary Peterson",
	},
	{
		text: "Weeks of coding can save you hours of planning.",
		author: "Unknown (Programmer Folklore)",
	},
	{
		text: "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
		author: "Brian W. Kernighan",
	},
];
