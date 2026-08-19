// import Link from "next/link";
// import x from '../styles/app.module.css';
// import y from '../styles/abolos.module.css'
import AppTable from "../components/tables/base-table";
const HomePage = async () => {
    return (
        <>
        {/* <h1 className={x.red}>Welcome to home</h1>
        <h1 className={y.red}>Welcome to home</h1>
        <h1 className={y['red']}>Welcome to home</h1>
        <ul>
            <li>
                <Link href="/facebook">Facebook</Link>
            </li>
            <li>
                <Link href="/youtobe">Youtobe</Link>
            </li>
            <li>
                <Link href="/tiktok">Tiktok</Link>
            </li>
        </ul> */}
        <AppTable/>
        </>
    )
}

export default HomePage;