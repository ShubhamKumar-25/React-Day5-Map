
import ProductCard from "./ProductCard";
//import Products from "./Products";

function ProductList({products}) {
    return(
        <>
        {products.map((item) => (
            <ProductCard key={item.id} product={item} />
            
        ))}
        </>
    );
}

export default ProductList;