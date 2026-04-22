import Link from "next/link";
import { FaFacebook, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-card text-muted-foreground border-t border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-foreground tracking-wider font-outfit">
                            TRS<span className="text-primary">CAR</span>FASHION
                        </h3>
                        <p className="text-sm">
                            Premium car accessories, modification, and detailing services. We transform your vehicle into a masterpiece.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <FaFacebook size={24} />
                            </a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <FaInstagram size={24} />
                            </a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <FaWhatsapp size={24} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-foreground font-semibold mb-4 uppercase tracking-wider font-outfit">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
                            <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-foreground font-semibold mb-4 uppercase tracking-wider font-outfit">Our Services</h4>
                        <ul className="space-y-2">
                            <li><span className="hover:text-foreground cursor-default transition-colors">Car Accessories</span></li>
                            <li><span className="hover:text-foreground cursor-default transition-colors">AC Repair & Service</span></li>
                            <li><span className="hover:text-foreground cursor-default transition-colors">Interior Modification</span></li>
                            <li><span className="hover:text-foreground cursor-default transition-colors">Exterior Styling</span></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-foreground font-semibold mb-4 uppercase tracking-wider font-outfit">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <FaMapMarkerAlt className="mt-1 text-primary" />
                                <span>Shop No. 123, Auto Market, Main Road, Your City, State - 123456</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FaPhone className="text-primary" />
                                <a href="tel:+919876543210" className="hover:text-foreground transition-colors">+91 98765 43210</a>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FaEnvelope className="text-primary" />
                                <a href="mailto:info@trscarfashion.com" className="hover:text-foreground transition-colors">info@trscarfashion.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border mt-12 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} TRS Car Fashion. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
