import Button from "../button/button"

const Hero = () => {
  return (
    <div className="hero">
        <img src="./images/illustration-intro.svg" alt="" />
        <div className="hero-info">
          <h1 className="tp-2-bold">Bring everyone together to build better products.</h1>
          <p className="tp-4-regular">  Manage makes it simple for software teams to plan day-to-day 
          tasks while keeping the larger team goals in view.</p>
          <Button variant="dark">
            Get Started
          </Button>
        </div>
    </div>
  )
}

export default Hero