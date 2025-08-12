import Button from "../button/button";
import { testimonials } from "../../utils/testimonials";
import Testimonial from "./testimonial";

const Testimonials = () => {
  return (
    <section className="testimonials">
        <h2 className="tp-3-bold">What they’ve said</h2>
        <div>
          <div className="flex-large">
            {testimonials.map(testimonial => {
              return (
                <Testimonial
                  src={testimonial.src}
                  name={testimonial.name}
                  statement={testimonial.statement}
                />
              )
            })}
          </div>
          <Button variant="dark">
            Get Started
          </Button>
        </div>
    </section>
  )
}

export default Testimonials