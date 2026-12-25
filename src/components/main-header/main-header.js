import Link from "next/link";
import classes from "./main-header.module.css";
import logoImg from "@/assets/logo.png";
import MainHeaderBackground from "./main-header-background";
import Image from "next/image";
import NavLink from "./nav-link";
import {Suspense} from "react";
export default function MainHeader() {
    return (
        <>
            <MainHeaderBackground/>
        <header className={classes.header}>
            <Link className={classes.logo} href="/">
                <Image src={logoImg} alt="A plate with food on it" priority />
                Crave Corner
            </Link>

            <nav className={classes.nav}>
                <ul>
                    <li>
                        <Suspense fallback={null}>
                        <NavLink href="/meals">Browse Meals</NavLink>
                        </Suspense>
                    </li>
                    <li>
                        <Suspense fallback={null}>
                        <NavLink href="/community">Foodies Community</NavLink>
                        </Suspense>
                    </li>
                </ul>
            </nav>
        </header>
        </>
    )
}