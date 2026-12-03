import {flowers} from '../data/flowers.js'
import Footer from '../components/Footer.jsx'
import PageTitle from '../components/shared/PageTitle.jsx'
import StoryPhotoGallery from '../components/about/StoryPhotoGallery.jsx'
import FeatureImage from '../components/shared/FeatureImage.jsx'
import StoryIntro from '../components/about/StoryIntro.jsx'
import StoryCopy from '../components/about/StoryCopy.jsx'

function AboutPage() {
  return (
    <div className="about-page">
      <PageTitle title="About Us" />
      <StoryIntro />
      <StoryPhotoGallery />
      <StoryCopy />
      <FeatureImage 
        className="about-wide-photo"
        src={flowers.wrappedTulips}
        alt="A bouquet of wrapped tulips"
      />
      <p>From humble beginnings, Bloom &amp; Co has grown into a beloved local destination, known for its artistic arrangements, personal service, and commitment to quality.</p>
      <Footer />
    </div>
  )
}
export default AboutPage
