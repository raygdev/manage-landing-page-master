import Updates from "../updates/updates"

const Footer = () => {
  return (
    <footer>
        <Updates />
        <nav className="tp-4-regular">
            <a href="">Home</a>
            <a href="">Pricing</a>
            <a href="">Products</a>
            <a href="">About Us</a>
            <a href="">Careers</a>
            <a href="">Community</a>
            <a href="">Privacy Policy</a>
        </nav>
        <div className="socials-container">
            <nav className="socials">
                <a href=""><img src="./images/icon-facebook.svg" alt="" /></a>
                <a href=""><img src="./images/icon-youtube.svg" alt="" /></a>
                <a href=""><img src="./images/icon-twitter.svg" alt="" /></a>
                <a href=""><img src="./images/icon-pinterest.svg" alt="" /></a>
                <a href=""><img src="./images/icon-instagram.svg" alt="" /></a>
            </nav>
            <img src="./images/logo.svg" alt="" />
            <small>
            Copyright 2020. All Rights Reserved
            </small>
        </div>
    </footer>
  )
}

export default Footer