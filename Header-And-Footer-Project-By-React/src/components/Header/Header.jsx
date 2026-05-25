import "./Header.scss";

export const Header = () => {

    const navLinks = [
        {
            name: "Home",
            link: "https://gaza.online/"
        },
        {
            name: "Pics",
            link: "https://palestinianmartyrs.org/"
        },
        {
            name: "Videos",
            link: "https://decolonizepalestine.com/"
        },
        {
            name: "Explore",
            link: "https://www.ochaopt.org/"
        },
        {
            name: "Contact",
            link: "https://www.palestinechronicle.com/"
        }
    ];

    return (
        <header className="header">

            <div className="logo">
                MY PAGE
            </div>

            <nav className="navbar">

                {navLinks.map((item, index) => {
                    return (
                        <a
                            key={index}
                            href={item.link}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {item.name}
                        </a>
                    );
                })}

            </nav>

        </header>
    );
};