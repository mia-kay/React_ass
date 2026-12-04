import jollofPlateImg from './assets/jollof-plate.jpg'
import partyJollofPotImg from './assets/party-jollof-pot.jpg'
import './App.css'

const keyIngredients = [
  {
    title: 'Fragrant Jasmine Rice',
    description:
      'Long-grain jasmine rice absorbs the rich tomato stew while staying tender, aromatic, and distinct grain by grain.',
    accent: 'red',
  },
  {
    title: 'Tomatoes & Scotch Bonnet',
    description:
      'Plum tomatoes, sweet red bell peppers, onions, and fiery scotch bonnet chillies create the vibrant crimson base.',
    accent: 'red',
  },
  {
    title: 'Ginger, Garlic & Spices',
    description:
      'Freshly blended ginger and garlic paired with thyme, curry powder, nutmeg, and bay leaves bring unmistakable warmth.',
    accent: 'gold',
  },
  {
    title: 'Sweet Fried Plantains',
    description:
      'Golden caramelized kelewele or sliced ripe plantains add a sweet contrast to the smoky, spiced rice.',
    accent: 'gold',
  },
  {
    title: 'Charred Chicken & Shito',
    description:
      'Seasoned grilled chicken and a spoonful of dark, umami-packed Ghanaian shito sauce turn a meal into a feast.',
    accent: 'green',
  },
  {
    title: 'Crisp Coleslaw',
    description:
      'Chilled shredded cabbage and carrots cut through the richness of the stew and add refreshing crunch.',
    accent: 'green',
  },
]

const cookingSteps = [
  {
    step: '1',
    title: 'Blend the Pepper Base',
    detail:
      'Puree ripe plum tomatoes, red onions, ginger, garlic, red bell pepper, and scotch bonnet until smooth.',
  },
  {
    step: '2',
    title: 'Slow-Fry the Tomato Stew',
    detail:
      'Simmer tomato paste and the blended base in seasoned oil until the sauce thickens, darkens, and turns sweet and aromatic.',
  },
  {
    step: '3',
    title: 'Steam in Rich Stock',
    detail:
      'Stir washed jasmine rice into the reduced stew with warm chicken stock, then cover tightly so the steam cooks every grain evenly.',
  },
  {
    step: '4',
    title: 'Finish with Smoky Aroma',
    detail:
      'Let the rice rest over low heat for that prized party Jollof smokiness, then serve hot with plantains, chicken, coleslaw, and shito.',
  },
]

function App() {
  return (
    <div className="page-wrapper">
      {/* Hero Section */}
      <header className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-badge">West African Culinary Classic</span>
            <h1 className="hero-title">Ghanaian Jollof Rice</h1>
            <p className="hero-subtitle">
              My all-time favourite dish: fragrant jasmine rice slow-steamed in
              a deeply spiced, smoky tomato and pepper stew, plated alongside
              golden fried plantains, grilled chicken, crisp coleslaw, and bold
              shito.
            </p>
            <div className="hero-highlights">
              <span className="highlight-pill">Rice: Fragrant Jasmine</span>
              <span className="highlight-pill">Flavour: Smoky &amp; Spiced</span>
              <span className="highlight-pill">Best With: Plantains &amp; Shito</span>
            </div>
          </div>

          <div className="hero-image-frame">
            <img
              className="hero-image"
              src={jollofPlateImg}
              alt="A plate of Ghanaian Jollof Rice served with fried plantains, grilled chicken, coleslaw, and shito sauce"
            />
            <div className="hero-image-caption">
              Classic plated Ghanaian Jollof with golden plantains, charred
              chicken, coleslaw, and shito
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* Descriptive Story Section with Second Food Image */}
        <section className="section">
          <div className="container story-grid">
            <figure className="feature-card-image" style={{ margin: 0 }}>
              <img
                src={partyJollofPotImg}
                alt="Traditional Ghanaian party Jollof Rice steaming in a rustic cast-iron pot with bell peppers and onions"
              />
              <figcaption className="image-caption-bar">
                Traditional party Jollof cooked in a heavy cast-iron pot with
                sweet bell peppers, onions, and fragrant herbs.
              </figcaption>
            </figure>

            <div className="story-text">
              <span className="section-label">Why It Is My Favourite</span>
              <h2 className="section-title">
                The Magic of Rich Stew &amp; Smoky Party Aroma
              </h2>
              <p>
                What sets Ghanaian Jollof Rice apart is the careful balance of
                patience, spice, and texture. Instead of rushing the sauce, the
                tomato and pepper stew is cooked down slowly with ginger,
                garlic, onions, and warm spices until every drop of excess water
                evaporates and the natural sweetness shines through.
              </p>
              <p>
                Using fragrant jasmine rice gives each spoonful a soft, aromatic
                bite that holds onto the deep crimson sauce without turning
                mushy. Whether it is served at a weekend family gathering or a
                lively celebration, the moment the lid lifts off the pot, the
                warm, smoky scent brings everyone to the table.
              </p>
            </div>
          </div>
        </section>

        {/* Key Ingredients Section */}
        <section className="section section-tinted">
          <div className="container">
            <div className="section-header">
              <span className="section-label">What Goes Into Every Plate</span>
              <h2 className="section-title">Signature Ingredients &amp; Sides</h2>
              <p className="section-description">
                Great Ghanaian Jollof combines bold spices in the pot with
                sweet, fiery, and refreshing accompaniments on the plate.
              </p>
            </div>

            <div className="cards-grid">
              {keyIngredients.map((item) => (
                <article className="info-card" key={item.title}>
                  <div className={`card-accent-bar ${item.accent}`} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Two Ways to Enjoy Gallery */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-label">Visual Showcase</span>
              <h2 className="section-title">From the Cast-Iron Pot to the Plate</h2>
              <p className="section-description">
                Every stage of Ghanaian Jollof Rice looks as vibrant as it
                tastes — from steaming straight out of the pot to a colourful
                Sunday platter.
              </p>
            </div>

            <div className="gallery-grid">
              <article className="gallery-card">
                <div className="gallery-image-wrap">
                  <img
                    src={jollofPlateImg}
                    alt="Ghanaian Jollof Rice plated with caramelized plantain, grilled chicken, coleslaw, and shito"
                  />
                </div>
                <div className="gallery-body">
                  <span className="gallery-tag">Complete Meal</span>
                  <h3>Sunday Platter Perfection</h3>
                  <p>
                    Rich crimson rice paired with sweet fried plantains, smoky
                    charred chicken, cooling coleslaw, and a kick of shito.
                  </p>
                </div>
              </article>

              <article className="gallery-card">
                <div className="gallery-image-wrap">
                  <img
                    src={partyJollofPotImg}
                    alt="Steaming pot of Ghanaian party Jollof Rice garnished with sliced red and green bell peppers"
                  />
                </div>
                <div className="gallery-body">
                  <span className="gallery-tag">Party Tradition</span>
                  <h3>Fresh Off the Fire</h3>
                  <p>
                    Fluffy, evenly coated grains topped with sautéed onions and
                    crisp bell peppers, best shared straight from the pot.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Simple Cooking Breakdown */}
        <section className="section section-tinted">
          <div className="container">
            <div className="section-header">
              <span className="section-label">How It Comes Together</span>
              <h2 className="section-title">Four Essential Steps</h2>
              <p className="section-description">
                Building deep flavour takes just four focused stages, each
                adding colour, aroma, and warmth.
              </p>
            </div>

            <div className="steps-grid">
              {cookingSteps.map((item) => (
                <div className="step-card" key={item.step}>
                  <div className="step-number">{item.step}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>Ghanaian Jollof Rice Showcase — Built with React &amp; JSX</p>
          <p className="footer-note">
            Project: react-basic-jsx | Styled with standard responsive CSS
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
