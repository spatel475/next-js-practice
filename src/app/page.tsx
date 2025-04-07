import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/**
 * The main page component that renders the HomePage component.
 *
 * @returns {JSX.Element} The rendered HomePage component.
 */
const Page = () => {
    return <>
	<Card className="flex p-4">

	<Alert variant="destructive">
		This is an alert component used in the main page of the application. It demonstrates how to use the Alert component from the UI library.
	</Alert>
	<Button>
		Button Example
	</Button>
	</Card>
	</>;
};

export default Page;
