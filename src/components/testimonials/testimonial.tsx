import React from 'react'

interface TestimonialProps {
    src: string
    name: string
    statement: string
}

const Testimonial: React.FC<TestimonialProps>= ({ src, name, statement }) => {
  return (
    <div className="testimonials-wrapper">
        <img className="testimonials-image" src={src} alt={`head shot of ${name}`} />
        <h3 className="tp-4-bold testimonials-name">{name}</h3>
        <p className="tp-5-regular testimonials-statement">{statement}</p>
    </div>
  )
}

export default Testimonial