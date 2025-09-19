import './index.css'

const ContactUs = () => (
    <div className='contact-us-container'>
        <div className='brand-container'>
            <h1 className='brand-name'>BRAND DIRECTORY</h1>

            <p className='brand-paragraph'>Fashion: <span className='brand-info'>T-shirt | Shirts | shorts & jeans | jacket | dress & frock | innerwear | hosiery</span></p>
            <p className='brand-paragraph'>Footwear: <span className='brand-info'>sport | formal | Boots | casual | cowboy shoes | safety shoes | Party wear shoes | Branded | Firstcopy | Long shoes</span></p>
            <p className='brand-paragraph'>Jewellery: <span className='brand-info'>Necklace | Earrings | Couple rings | Pendants | Crystal | Bangles | bracelets | nosepin | chain | Earrings | Couple rings</span></p>
            <p className='brand-paragraph'>Cosmetics: <span className='brand-info'>Shampoo | Bodywash | Facewash | makeup kit | liner | lipstick | prefume | Body soap | scrub | hair gel | hair colors | hair dye | sunscreen | skin loson | liner</span></p>
        </div>

        <div className='product-delivery-details'>
            <div className='product-category-container'>
                <h1 className='category-head'>POPULAR CATEGORY</h1>
                <p className='brand-info'>Fashion</p>
                <p className='brand-info'>Electronic</p>
                <p className='brand-info'>Cosmetic</p>
                <p className='brand-info'>Health</p>
                <p className='brand-info'>Watches</p>
            </div>

            <div className='product-category-container'>
                <h1 className='category-head'>PRODUCTS</h1>
                <p className='brand-info'>Prices drop</p>
                <p className='brand-info'>New products</p>
                <p className='brand-info'>Best sales</p>
                <p className='brand-info'>Contact us</p>
                <p className='brand-info'>Sitemap</p>
            </div>

            <div className='product-category-container'>
                <h1 className='category-head'>OUR COMPANY</h1>
                <p className='brand-info'>Delivery</p>
                <p className='brand-info'>Legal Notice</p>
                <p className='brand-info'>Terms and conditions</p>
                <p className='brand-info'>About us</p>
                <p className='brand-info'>Secure payment</p>
            </div>

            <div className='product-category-container'>
                <h1 className='category-head'>SERVICES</h1>
                <p className='brand-info'>Prices drop</p>
                <p className='brand-info'>New products</p>
                <p className='brand-info'>Best sales</p>
                <p className='brand-info'>Contact us</p>
                <p className='brand-info'>Sitemap</p>
            </div>

            <div className='product-category-container'>
                <h1 className='category-head'>CONTACT</h1>
                <div className='contact-address'>
                    <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757687830/Icon_5_zhubch.png" alt="contact" />
                    <p className='brand-info'>419 State 414 Rte Beaver Dams, New York(NY), 14812, USA</p>
                </div>

                <div className='contact-address'>
                    <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757687830/Vector_pttwxk.png" alt="contact" />
                    <p className='brand-info'>(607) 936-8058</p>
                </div>

                <div className='contact-address'>
                    <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757687829/Icon_6_n26kx2.png" alt="contact" />
                    <p className='brand-info'>Example@Gmail.Com</p>
                </div>
            </div>
        </div>

        <div className='payment-card-container'>
            <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757687751/Image_payment-img_qbqn6v.png" alt="payment" />
            <p className='payment-details'>Copyright © Anon all rights reserved.</p>
        </div>
    </div>
)

export default ContactUs