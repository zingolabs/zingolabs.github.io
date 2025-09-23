import React from "react";
import { Button } from "./button";

type LinkButtonProps = React.ComponentPropsWithoutRef<"a"> &
	React.ComponentProps<typeof Button>;

export interface LinkProps extends LinkButtonProps {
	href: string;
	children?: React.ReactNode;
}

const Link: React.FC<LinkProps> = ({ href, children, ...props }) => {
	console.table({ "props received in link": props });
	return (
		<Button {...props} asChild>
			<a href={href}>{children}</a>
		</Button>
	);
};

export { Link };
