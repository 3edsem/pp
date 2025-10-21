import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t">
        <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-center">
                <p className="text-sm text-muted-foreground text-center sm:text-left">
                    © {new Date().getFullYear()} Shashank GOWDA L R. All Rights Reserved.
                </p>
                <div className="flex items-center gap-4 mt-4 sm:mt-0">
                    <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                        Privacy Policy
                    </Link>
                    <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                        Terms of Service
                    </Link>
                </div>
            </div>
        </div>
    </footer>
  );
}
