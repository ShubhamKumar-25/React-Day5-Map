

import styles from './productcard.module.css'

function ProductCard({product}) {

    const handleAddCartbutton = () => {
        alert(`Added ${product.name} to cart`)
    }

    const handleRemovebutton = () => {
        alert(`Removed ${product.name} from cart`)
    }

    return(
            <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
                <h2>{product.name}</h2>
                <p>Price: {product.price}</p>
                <button
                 className="btn btn-success"
                onClick={handleAddCartbutton}
                >Add to cart
                </button>

                <button className="btn btn-danger"
                onClick={handleRemovebutton}
                >Remove</button>
            </div>
    );
}

export default ProductCard;
