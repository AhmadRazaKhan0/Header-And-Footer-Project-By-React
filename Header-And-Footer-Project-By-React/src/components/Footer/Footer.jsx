import "./Footer.scss";

import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaLinkedinIn
} from "react-icons/fa";

export const Footer = () => {

    const socialLinks = [
        { icon: <FaFacebookF />, link: "https://facebook.com" },
        { icon: <FaInstagram />, link: "https://instagram.com" },
        { icon: <FaYoutube />, link: "https://youtube.com" },
        { icon: <FaLinkedinIn />, link: "https://linkedin.com" }
    ];

    const footerItems = [
        {
            title: "Company",
            items: ["About", "Vision", "Careers", "Team"]
        },
        {
            title: "Resources",
            items: ["Blog", "Support", "Privacy", "Terms"]
        },
        {
            title: "Services",
            items: ["UI Design", "Branding", "Marketing", "Development"]
        }
    ];

    return (
        <footer className="footer">

            <div className="footer-left">
                <h2>MY PAGE</h2>

                <p>
                    Create premium digital experiences with modern design,
                    fast performance, and scalable architecture.
                </p>

                <div className="social-icons">
                    {socialLinks.map((item, i) => (
                        <a key={i} href={item.link} target="_blank" rel="noreferrer">
                            {item.icon}
                        </a>
                    ))}
                </div>
            </div>

            {footerItems.map((item, i) => (
                <div className="footer-column" key={i}>
                    <h3>{item.title}</h3>

                    <ul>
                        {item.items.map((link, idx) => (
                            <li key={idx}>
                                <a href="/">{link}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}

        </footer>
    );
};