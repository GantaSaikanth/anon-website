import './index.css'

const allStarImage = "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757629029/Div_showcase-rating_s9qylc.png"

const NewProducts = (props) => {
    const {newProductList} = props
    const {id, imageUrl, heading, discountedPrice, listedPrice, category} = newProductList

    return (
        <div className='new-product-container'>
            <img className='new-product-images' src={imageUrl} alt={id} />
            <h1 className='category-of-new-product'>{category}</h1>
            <p className='new-product-heading'>{heading}</p>
            <img src={allStarImage} alt="stars" />
            <p className='discounted-price'>{discountedPrice} <span className='listed-prices'>{listedPrice}</span></p>
        </div>
    )
}

export default NewProducts