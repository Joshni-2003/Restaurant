import Carousel from 'react-bootstrap/Carousel';


function CustomCarousel() {
  return (
    <Carousel>
      <Carousel.Item>
        <img style={{width:"100vw",height:"100vh"}} src="https://tse3.mm.bing.net/th/id/OIP.MO6T-LKR9oi03dJSe9DMGgHaE8?pid=Api&P=0&h=180" text="First slide" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img style={{width:"100vw",height:"100vh"}} src="https://i.pinimg.com/originals/4a/ee/d2/4aeed2911167012cd2b4d6efb4460544.jpg" text="Second slide" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img style={{width:"100vw",height:"100vh"}} src="https://arktura.com/wp-content/uploads/2020/05/Arktura-Atmosphera-Swell-Iron-Whale-Asbury-Asbury-Park-NJ_Web_3-1600x1078.jpg" text="Third slide" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CustomCarousel;