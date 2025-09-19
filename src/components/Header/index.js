import './index.css'

const Header = () => (
    <div className="header-container">
        <div className='social-media-icons-container'>
            <button className='social-media-buttons' type='button'>
                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757353695/Link_social-link_flraku.png" alt='social apps' />
            </button>
            <button className='social-media-buttons' type='button'>
                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757353694/Link_social-link_1_ifogn2.png" alt='social apps' />
            </button>
            <button className='social-media-buttons' type='button'>
                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757353695/Link_social-link_2_oqrjw8.png" alt='social apps' />
            </button>
            <button className='social-media-buttons' type='button'>
                <img src="https://res.cloudinary.com/dnvtpszvn/image/upload/v1757353694/Link_social-link_3_vmpcs7.png" alt='social apps' />
            </button>
        </div>

        <h1 className='header-heading'>Free Shipping <span className='heading-span'>This Week Order Over - $55</span></h1>
        <div className='header-usd-lang-container'>
            <div className='box-container'>
                <p className='box'>USD $</p>
            </div>
            <div className='box-container'>
                <p className='box'>English</p>
            </div>
        </div>
    </div>
)

export default Header