import { Button, Card } from "react-bootstrap"
import { useNavigate } from "react-router"


function ProductCard({product}) {
    const navigate=useNavigate()
  return (
        <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={product.image} height={150}/>
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>
          {product.price}
        </Card.Text>
        <Button variant="primary" onClick={()=>navigate(`/product/${product.id}`)}>Go somewhere</Button>
      </Card.Body>
    </Card>
  )
}

export default ProductCard