import DawnBloom from '../assets/flowers/dawn-bloom.png'
import SolsticeStems from '../assets/flowers/lily-bouquet.png'
import WhisperGreens from '../assets/flowers/tulips-vase.png'
import ClarityPetals from '../assets/flowers/pink-roses.png'
import RiverStone from '../assets/flowers/peonies-vase.png'
import MoonLitMeadow from '../assets/flowers/lily-bouquet.png'
import EmberLeaf from '../assets/flowers/white-tulips.png'
import SkylineBlooms from '../assets/flowers/magenta-peony.png'
import StillWaters from '../assets/flowers/wrapped-tulips.png'
import FloralInstall from '../assets/flowers/arranging-flowers.png'
import NPA from '../assets/flowers/floral-worktable.jpg'
import Footer from '../components/Footer.jsx'
import WorkWithUs from '../components/WorkWithUs.jsx'
import ArrangementGrid from '../components/gallery/ArrangementGrid.jsx'
import GalleryServices from '../components/gallery/GalleryServices.jsx'
import PageTitle from '../components/shared/PageTitle.jsx'

function GalleryPage() {
  return (
    <>
      <main className="inner-page gallery-page">
        <PageTitle>Gallery</PageTitle>
        <ArrangementGrid />
        <GalleryServices />
        <WorkWithUs />
      </main>
      <Footer />
    </>
  )
}

export default GalleryPage