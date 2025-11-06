import { socialIcons } from "@/lib/data";

export default function AppFooter() {
    const linkData = {
        "Find It Fast": ["Latest Blogs", "FAQ's"],
        "Important Links": ["About us", "Contact us", "Shipping charges", "Terms and Conditions"],
        "Hot Links": ["My Account", "Checkout", "Your Cart", "Privacy Policy"],
    };

    return (
        <footer className="bg-secondary border-t padding-x padding-y">
            <div className="max-w-7xl  grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-20 text-sm">
                
                <div>
                    <h4 className="text-base font-semibold mb-4 ">Follow us</h4>
                    <div className="flex flex-wrap">
                        {socialIcons.map((item, index) => (
                            <a 
                                key={index} 
                                href={item.href} 
                                aria-label={`Follow us on ${item.Icon.displayName}`}
                                className="w-8 h-8 flex items-center justify-start rounded-full transition-colors"
                            >
                                <item.Icon size={20} strokeWidth="1.6" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Columns 2, 3, 4: Link Sections */}
                {Object.entries(linkData).map(([title, links]) => (
                    <div key={title} className="col-span-1  ">
                        <h4 className="text-base font-semibold mb-4 ">{title}</h4>
                        <ul className="space-y-2">
                            {links.map((link) => (
                                 <li key={link}>
                                    <a href="#" className=" hover:text-accent transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                {/* Column 5: Contact Info */}
                <div>
                    <h4 className="text-base font-semibold mb-4">Contact Info</h4>
                    <div className="space-y-3">
                        <p >
                            <strong className="block text-black">Mobile:</strong> +971 58 512 1105
                        </p>
                        <p >
                            <strong className="block text-black">Email:</strong> info@greensouq.ae
                        </p>
                    </div>
                </div>

            </div>
        </footer>
    );
}