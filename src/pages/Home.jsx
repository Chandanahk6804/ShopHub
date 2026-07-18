import ProductCard from '../components/ProductCard'
import getProducts from '../data/products'
import { Link } from 'react-router-dom'

export default function Home() {
    const products = getProducts()
    return (
        <div className="home">
            <div className="home-hero">
                <h1 className="home-title">Welcome to ShopHub</h1>
                <p className="home-subtitle">Discover amazing products at great prize</p>
            </div>
            <div className="home-content">
                <h2 className="home-content-title">Our Products</h2>
                <div className="content-grid">
                    {products.map((product) => (
                        <ProductCard product={product} key={product.id}/>
                    ))}
                </div>
            </div>
        </div>
    )
}