import React from 'react';
import { Image, Nav, Navbar } from 'react-bootstrap';

interface NavigationProps {
    logo: string;
    name: string;
    currentPath?: string;
    links: {
        name: string;
        url: string;
        external?: boolean;
    }[];
}

// Treat "/cat" and "/cat/" as the same path
const normalisePath = (path: string) => path.replace(/\/+$/, '') || '/';

const Navigation: NavigationProps = ({...props}) => {
    const currentPath = props.currentPath ? normalisePath(props.currentPath) : undefined;

    return (
        <Navbar className="p-3" expand="md">
            <Navbar.Brand href="/">
                <Image className="logo" src={props.logo} alt={props.name} />
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="navbar-nav" />
            <Navbar.Collapse id="navbar-nav">
                <Nav className="ms-auto gap-md-4 pe-md-3 pt-3 pt-md-0 navbar-nav">
                    {props.links.map((link, i) => {
                        const isCurrent = !link.external && normalisePath(link.url) === currentPath;
                        return (
                            <Nav.Link
                                key={i}
                                href={link.url}
                                target={link.external ? "_blank" : undefined}
                                active={isCurrent}
                                aria-current={isCurrent ? "page" : undefined}
                                className={isCurrent ? "fw-bold" : undefined}
                            >
                                {link.name}
                            </Nav.Link>
                        );
                    })}
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    );
}

export default Navigation;
