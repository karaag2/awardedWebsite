import { FaDiscord, FaTwitter, FaYoutube, FaMedium } from "react-icons/fa";

const socialLinks = [
	{ href: "https://discord.com", icon: <FaDiscord /> },
	{ href: "https://twitter.com", icon: <FaTwitter /> },
	{ href: "https://youtube.com", icon: <FaYoutube /> },
	{ href: "https://medium.com", icon: <FaMedium /> },
];

const Footer = () => {
	return (
		<footer className="bg-[#5542ff] py-4 w-screen text-black">
			<div className="flex md:flex-row flex-col justify-between items-center gap-4 mx-auto px-4 container">
				<p className="font-light text-sm md:text-left text-center">
					@Amos 2024. All rights reserved
				</p>

				<div className="flex justify-center md:justify-start gap-4">
					{socialLinks.map((link, index) => (
						<a
							key={index}
							href={link.href}
							target="_blank"
							rel="noopener noreferrer"
							className="text-black hover:text-white transition-colors duration-500 ease-in-out"
						>
							{link.icon}
						</a>
					))}
				</div>

				<a
					href="#privacy-policy"
					className="font-light text-sm text-center md:text-right hover:underline"
				>
					Privacy Policy
				</a>
			</div>
		</footer>
	);
};

export default Footer;
