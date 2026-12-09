import Link from "next/link";
import classes from "./main-header.module.css";
import logoImg from "@/assets/logo.png";
import MainHeaderBackground from "./main-header-background";
export default function MainHeader() {
    return (
        <>
            <MainHeaderBackground/>
        <header className={classes.header}>
            <Link className={classes.logo} href="/">
                <img src={logoImg.src} alt="A plate with food on it"/>
                Crave Corner
            </Link>

            <nav className={classes.nav}>
                <ul>
                    <li>
                        <Link href="/meals">Browse Meals</Link>
                    </li>
                    <li>
                        <Link href="/community">Foodies Community</Link>
                    </li>
                </ul>
            </nav>
        </header>
        </>
    )
}