import { features } from "../../utils/features"

const Features = () => {
  return (
    <section className="features-section">
        <div className="feature-description">
            <h2 className="tp-3-bold">What’s different about Manage?</h2>
            <p className="description">
                Manage provides all the functionality your team needs, without 
                the complexity. Our software is tailor-made for modern digital 
                product teams.
            </p>
        </div>
        <div className="features">
            {features.map(feature => {
                return (
                    <div className="features-container">
                        <div className="feature-container">
                            <span className="tp-4-bold step">{feature.step}</span>
                            <h3 className="tp-4-bold title">{feature.title}</h3>
                        </div>
                        <p className="tp-5-regular">{feature.information}</p>
                    </div>
                )
            })}
        </div>
    </section>
  )
}

export default Features