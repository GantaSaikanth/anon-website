import { Component } from "react";

import NewProducts from "../NewProducts";
import ContactUs from "../ContactUs";
import './index.css';

const newArrivalsInfo = [
    { id: 1, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_llc4bp.png", heading: "Relaxed Short full Sleeve T-Shirt", category: "Clothes", listedPrice: "$12.00", discountedPrice: "$45.00" },
    { id: 2, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_1_km2m22.png", heading: "Girls pnk Embro design Top", category: "Clothes", listedPrice: "$9.00", discountedPrice: "$61.00" },
    { id: 3, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_2_yfiw59.png", heading: "Black Floral Wrap Midi Skirt", category: "Clothes", listedPrice: "$25.00", discountedPrice: "$76.00" },
    { id: 4, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_3_kc6wll.png", heading: "Pure Garment Dyed Cotton Shirt", category: "Mens Fashion", listedPrice: "$31.00", discountedPrice: "$68.00" },
]

const trendingInfo = [
    { id: 1, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_4_x7c0fr.png", heading: "Running & Trekking Shoes - White", category: "Sports", listedPrice: "$15.00", discountedPrice: "$49.00" },
    { id: 2, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_5_pjfshr.png", heading: "Trekking & Running Shoes - black", category: "Sports", listedPrice: "$36.00", discountedPrice: "$78.00" },
    { id: 3, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_6_n9kd18.png", heading: "Womens Party Wear Shoes", category: "Party Wear", listedPrice: "$42.00", discountedPrice: "$94.00" },
    { id: 4, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_7_g3eujn.png", heading: "Sports Claw Women's Shoes", category: "Sports", listedPrice: "$65.00", discountedPrice: "$54.00" },
]

const topRatedInfo = [
    { id: 1, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_8_mqglh2.png", heading: "Pocket Watch Leather Pouch", category: "Watches", listedPrice: "$34.00", discountedPrice: "$50.00" },
    { id: 2, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_9_mg70pa.png", heading: "Silver Deer Heart Necklace", category: "Jewellery", listedPrice: "$30.00", discountedPrice: "$84.00" },
    { id: 3, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_10_r4pgys.png", heading: "Titan 100 Ml Womens Perfume", category: "Perfume", listedPrice: "$10.00", discountedPrice: "$42.00" },
    { id: 4, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757628733/Image_showcase-img_11_dt1ffw.png", heading: "Men's Leather Reversible Belt", category: "Belt", listedPrice: "$10.00", discountedPrice: "$24.00" },
]

const newProductsInfo = [
    { id: 1, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634157/Div_showcase-banner_xngoic.png", heading: "Pocket Watch Leather Pouch", category: "Watches", listedPrice: "$34.00", discountedPrice: "$50.00" },
    { id: 2, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634156/Div_showcase-banner_1_gqhiyo.png", heading: "Silver Deer Heart Necklace", category: "Jewellery", listedPrice: "$30.00", discountedPrice: "$84.00" },
    { id: 3, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634156/Div_showcase-banner_2_havodp.png", heading: "Titan 100 Ml Womens Perfume", category: "Perfume", listedPrice: "$10.00", discountedPrice: "$42.00" },
    { id: 4, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634155/Div_showcase-banner_3_rwkf8j.png", heading: "Men's Leather Reversible Belt", category: "Belt", listedPrice: "$10.00", discountedPrice: "$24.00" },
    { id: 5, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634155/Image_product-img_imy8e1.png", heading: "Pocket Watch Leather Pouch", category: "Watches", listedPrice: "$34.00", discountedPrice: "$50.00" },
    { id: 6, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634157/Div_showcase-banner_4_zq9z4u.png", heading: "Silver Deer Heart Necklace", category: "Jewellery", listedPrice: "$30.00", discountedPrice: "$84.00" },
    { id: 7, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634156/Div_showcase-banner_5_qbizog.png", heading: "Titan 100 Ml Womens Perfume", category: "Perfume", listedPrice: "$10.00", discountedPrice: "$42.00" },
    { id: 8, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634155/Div_showcase-banner_6_rngc4p.png", heading: "Men's Leather Reversible Belt", category: "Belt", listedPrice: "$10.00", discountedPrice: "$24.00" },
    { id: 9, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634156/Div_showcase-banner_7_aw1goy.png", heading: "Pocket Watch Leather Pouch", category: "Watches", listedPrice: "$34.00", discountedPrice: "$50.00" },
    { id: 10, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634156/Div_showcase-banner_8_vhzku3.png", heading: "Silver Deer Heart Necklace", category: "Jewellery", listedPrice: "$30.00", discountedPrice: "$84.00" },
    { id: 11, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634156/Div_showcase-banner_9_rysze4.png", heading: "Titan 100 Ml Womens Perfume", category: "Perfume", listedPrice: "$10.00", discountedPrice: "$42.00" },
    { id: 12, imageUrl: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1757634156/Div_showcase-banner_10_vlqigf.png", heading: "Men's Leather Reversible Belt", category: "Belt", listedPrice: "$10.00", discountedPrice: "$24.00" },
]

class Home extends Component {
    state = { searchInput: '' }

    onChangeSearchInput = event => {
        this.setState({ searchInput: event.target.value })
    }

    render() {
        const { searchInput } = this.state

        return (
            <div className="home-container">
                <div className="search-container">
                    <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757364022/Image_1_rwg8fp.png" alt="home-website-icon" className="home-image" />
                    <input onChange={this.onChangeSearchInput} type="search" value={searchInput} className="search-input" placeholder="Enter your product name..." />
                    <div className="profile-container">
                        <button className="profile-btn" type="button">
                            <img className="profile-icon" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757364840/Icon_l1yybs.png" alt="profile-icons" />
                        </button>

                        <button className="profile-btn" type="button">
                            <img className="profile-icon" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757364840/Button_action-btn_sehvo3.png" alt="profile-icons" />
                        </button>

                        <button className="profile-btn" type="button">
                            <img className="profile-icon" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757364840/Button_action-btn_1_cfwomm.png" alt="profile-icons" />
                        </button>
                    </div>
                </div>

                <div className="banner-image">
                    <img className="banner" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757526737/Image_banner-img_dsgxlq.png" alt="banner-img" />
                </div>

                <div className="various-category-containers">
                    <div className="category-container">
                        <div className="category-item-image">
                            <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757527488/Image_1_g5ppxv.png" alt="category-item" />
                        </div>
                        <div className="category-information-container">
                            <div className="info-cont">
                                <p className="category-name">DRESS & FROCK</p>
                                <p className="category-number">(53)</p>
                            </div>
                            <button className="view-btn" type="button">Show All</button>
                        </div>
                    </div>
                    <div className="category-container">
                        <div className="category-item-image">
                            <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757527488/Image_2_lcj5qb.png" alt="category-item" />
                        </div>
                        <div className="category-information-container">
                            <div className="info-cont">
                                <p className="category-name">WINTER WEAR</p>
                                <p className="category-number">(58)</p>
                            </div>
                            <button className="view-btn" type="button">Show All</button>
                        </div>
                    </div>
                    <div className="category-container">
                        <div className="category-item-image">
                            <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757529469/Image_3_tbuara.png" alt="category-item" />
                        </div>
                        <div className="category-information-container">
                            <div className="info-cont">
                                <p className="category-name">GLASSES & LENS</p>
                                <p className="category-number">(68)</p>
                            </div>
                            <button className="view-btn" type="button">Show All</button>
                        </div>
                    </div>
                    <div className="category-container">
                        <div className="category-item-image">
                            <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757529474/Image_4_m9e8s6.png" alt="category-item" />
                        </div>
                        <div className="category-information-container">
                            <div className="info-cont">
                                <p className="category-name">SHORTS & JEANS</p>
                                <p className="category-number">(84)</p>
                            </div>
                            <button className="view-btn" type="button">Show All</button>
                        </div>
                    </div>
                </div>

                <div className="category-filter-and-arrivals-container">
                    <div className="category-filter-container">
                        <h1 className="new-arrivals-heading">Category</h1>
                        <div className="filter-container">
                            <div className="filter">
                                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757789517/Image_menu-title-img_gaflrm.png" alt="filter-images" />
                                <p className="filter-para">Clothes</p>
                            </div>

                            <div className="filter">
                                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757789517/Image_menu-title-img_1_huem5f.png" alt="filter-images" />
                                <p className="filter-para">Footwear</p>
                            </div>

                            <div className="filter">
                                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757789516/Image_menu-title-img_2_ahvihk.png" alt="filter-images" />
                                <p className="filter-para">Jewellery</p>
                            </div>
                        </div>


                        <div className="best-sellers-container">
                            <h1 className="new-arrivals-heading">Best Sellers</h1>

                            <div className="sellers">
                                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757789516/Image_showcase-img_oz7qjk.png" alt="selling-image" />
                                <div className="selling-info">
                                    <h1 className="filter-para">Baby Fabric Shoes</h1>
                                    <span className="list-price">$ 5.00</span><span className="list-discount-price">$ 4.00</span>
                                </div>
                            </div>

                             <div className="sellers">
                                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757789516/Image_showcase-img_1_et9sti.png" alt="selling-image" />
                                <div className="selling-info">
                                    <h1 className="filter-para">Men's Hoodies T-Shirt</h1>
                                    <span className="list-price">$ 17.00</span> <span className="list-discount-price">$ 7.00</span>
                                </div>
                            </div>

                             <div className="sellers">
                                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757789517/Image_showcase-img_2_hytf4y.png" alt="selling-image" />
                                <div className="selling-info">
                                    <h1 className="filter-para">Girls T-shirt</h1>
                                    <span className="list-price">$ 5.00</span> <span className="list-discount-price">$ 3.00</span>
                                </div>
                            </div>

                             <div className="sellers">
                                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757789516/Image_showcase-img_3_brsrdy.png" alt="selling-image" />
                                <div className="selling-info">
                                    <h1 className="filter-para">Woolen Hat For Men</h1>
                                    <span className="list-price">$ 15.00</span> <span className="list-discount-price">$ 12.00</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="arrivals-container">
                        <div className="new-arrivals-container">
                            <h1 className="new-arrivals-heading">
                                New Arrivals
                            </h1>
                            <div className="list-item-control-container">
                                {newArrivalsInfo.map(each => (
                                    <li className="list-item-container">
                                        <img className="arrivals-image" src={each.imageUrl} alt={each.id} />
                                        <div className="list-item-info-container">
                                            <h1 className="item-heading">{each.heading}</h1>
                                            <p className="category-paragraph">{each.category}</p>
                                            <p className="discount-price">{each.discountedPrice} <span className="list-price">{each.listedPrice}</span></p>
                                        </div>
                                    </li>
                                ))}
                            </div>

                        </div>

                        <div className="new-arrivals-container">
                            <h1 className="new-arrivals-heading">
                                Trending
                            </h1>
                            <div className="list-item-control-container">
                                {trendingInfo.map(each => (
                                    <li className="list-item-container">
                                        <img className="arrivals-image" src={each.imageUrl} alt={each.id} />
                                        <div className="list-item-info-container">
                                            <h1 className="item-heading">{each.heading}</h1>
                                            <p className="category-paragraph">{each.category}</p>
                                            <p className="discount-price">{each.discountedPrice} <span className="list-price">{each.listedPrice}</span></p>
                                        </div>
                                    </li>
                                ))}
                            </div>

                        </div>

                        <div className="new-arrivals-container">
                            <h1 className="new-arrivals-heading">
                                Top Rated
                            </h1>
                            <div className="list-item-control-container">
                                {topRatedInfo.map(each => (
                                    <li className="list-item-container">
                                        <img className="arrivals-image" src={each.imageUrl} alt={each.id} />
                                        <div className="list-item-info-container">
                                            <h1 className="item-heading">{each.heading}</h1>
                                            <p className="category-paragraph">{each.category}</p>
                                            <p className="discount-price">{each.discountedPrice} <span className="list-price">{each.listedPrice}</span></p>
                                        </div>
                                    </li>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
                <div className="deal-container">
                        <h1 className="deal-heading">Deal Of The Day</h1>

                        <div className="deal-of-day-container">
                            <img className="deal-ad-image" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757629055/Image_showcase-img_12_nerjom.png" alt="deal-image" />

                            <div className="deal-info">
                                <img className="deal-image" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757629029/Div_showcase-rating_s9qylc.png" alt="stars" />
                                <h1 className="deal-heading">shampoo, conditioner & facewash packs</h1>
                                <p className="deal-paragraph">Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor dolor sit amet consectetur Lorem ipsum dolor</p>
                                <p className="price-tag">$150.00 <span className="cut-tag">$200.00</span></p>
                                <button className="add-to-cart-btn" type="button">ADD TO CART</button>
                                <div className="sold-info-container">
                                    <p className="sold">ALREADY SOLD: <span className="number">20</span></p>
                                    <p className="sold">AVAILABLE: <span className="number">40</span></p>
                                </div>
                                <div className="slider"></div>
                                <h1 className="hurry-up-heading">Hurry Up! Offer ends in:</h1>
                                <div className="countdown">
                                    <div className="category-item-image">
                                        <p className="number-time">
                                            360 <br /> <span className="inwords">Days</span>
                                        </p>
                                    </div>

                                    <div className="category-item-image">
                                        <p className="number-time">
                                            24 <br /> <span className="inwords">Hours</span>
                                        </p>
                                    </div>

                                    <div className="category-item-image">
                                        <p className="number-time">
                                            59 <br /> <span className="inwords">Min</span>
                                        </p>
                                    </div>

                                    <div className="category-item-image">
                                        <p className="number-time">
                                            00 <br /> <span className="inwords">Sec</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                </div>

                    <h1 className="deal-heading">New Products</h1>
                    <div className="new-product-div-container">
                        {newProductsInfo.map(each => (
                            <NewProducts newProductList={each} />
                        ))}
                    </div>






                <div className="testimonal-services-card">
                    <div className="testimonal-container">
                        <h1 className="testimonal-heading">
                            Testimonal
                        </h1>

                        <div className="testimonal-info">
                            <img className="test-image" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757649886/Image_testimonial-banner_ppigat.png" alt="testimonal-img" />
                            <h1 className="testimonal-name">ALAN DOE</h1>
                            <p className="testimonal-info-para">CEO & Founder Invision</p>
                            <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757649887/Image_quotation-img_wirz4e.png" alt="commas" />
                            <p className="testimonal-paragraph">
                                Lorem ipsum dolor sit amet <br />
                                consectetur Lorem ipsum <br />
                                dolor dolor sit amet.
                            </p>
                        </div>
                    </div>

                    <div className="cta-banner">
                        <img className="cta-banner-img" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757650121/Image_cta-banner_ggmqgs.png" alt="cta-banner-image" />
                    </div>

                    <div className="services-container">
                        <h1 className="testimonal-heading">Our Services</h1>

                        <div className="service-info-container">
                            <div className="service-item-container">
                                <img className="service-image" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757650118/Icon_q1dh3a.png" alt='service-image' />
                                <div className="service-info">
                                    <h1 className="service-heading">Worldwide Delivery</h1>
                                    <p className="service-para">For Order Over $100</p>
                                </div>
                            </div>

                            <div className="service-item-container">
                                <img className="service-image" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757650122/Icon_1_bm1ajv.png" alt='service-image' />
                                <div className="service-info">
                                    <h1 className="service-heading">Next Day Delivery</h1>
                                    <p className="service-para">UK Orders Only</p>
                                </div>
                            </div>

                            <div className="service-item-container">
                                <img className="service-image" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757650119/Icon_2_dwavhd.png" alt='service-image' />
                                <div className="service-info">
                                    <h1 className="service-heading">Best Online Support</h1>
                                    <p className="service-para">Hours: 8AM - 11PM</p>
                                </div>
                            </div>

                            <div className="service-item-container">
                                <img className="service-image" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757650119/Icon_3_ih2gaj.png" alt='service-image' />
                                <div className="service-info">
                                    <h1 className="service-heading">Return Policy</h1>
                                    <p className="service-para">Easy & Free Return</p>
                                </div>
                            </div>

                            <div className="service-item-container">
                                <img className="service-image" src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757650119/Icon_4_omvwka.png" alt='service-image' />
                                <div className="service-info">
                                    <h1 className="service-heading">30% Money Back</h1>
                                    <p className="service-para">For Order Over $100</p>
                                </div>
                            </div>
                        </div>


                    </div>
                </div>

                <ContactUs />

            </div>
        );
    }
}

export default Home;