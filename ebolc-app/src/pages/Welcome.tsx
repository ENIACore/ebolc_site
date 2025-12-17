import MainLayout from '../layouts/MainLayout'
import { Link } from 'react-router-dom'

export default function Welcome() {
    return (
        <MainLayout>
        <h1 className="text-color-main text-6xl font-bold mb-4">
            What is this?
        </h1>
        <p className="text-color-main text-lg mb-8 leading-relaxed">
            This site is about the (slightly autistic) LTs at EBOLC
        </p>
        <h3 className="text-color-main text-6xl font-bold mb-4">
            View The Links Below
        </h3>
        <div className="flex flex-col">
            <span className="text-lg mb-4">
                <Link to="/love" className="text-color-main underline underline-offset-4">
                    Love at First Sight
                </Link>
            </span>
            <span className="text-lg mb-4">
                <Link to="/pretto" className="text-color-main underline underline-offset-4">
                    Pretto Finds a Friend
                </Link>
            </span>
        </div>
        </MainLayout>
    )
}
