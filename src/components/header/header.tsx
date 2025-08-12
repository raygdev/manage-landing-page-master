import Button from "../button/button"

const Header = () => {
  return (
    <header>
        <img src="./images/logo.svg" alt="" />
        <nav>
            <ul>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Product</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Community</a></li>
            </ul>
        </nav>
        <Button variant="dark">
            Get Started
        </Button>
    </header>
  )
}

export default Header