import { useRef } from "react";
import {  Form } from "react-bootstrap";
import { useSearchParams } from "react-router";

function Home_Search({ setSearch, search, products }) {
  function handleChange(e) {
    setSearch(e.target.value);
  }
  const [searchQuery,setSearchQuery]=useSearchParams()

  const filterdTitles = products.data.filter((prod) =>
    prod.title.toLowerCase().includes(search.toLowerCase())
  );
  const referance = useRef();
  return (
    <div className="d-flex justify-content-center p-4 position-relative ">
      <Form

        className="d-flex align-items-center bg-info p-4 rounded "
      >
        <Form.Group controlId="formBasicEmail">
          <Form.Control
            ref={referance}
            onChange={handleChange}
            type="search"
            placeholder="search item"
            name="search"
          />
        </Form.Group>

      </Form>
      <div
        className="seg"
        style={{ visibility: search.length ? "visible" : "hidden" }}
      >
        {filterdTitles.map((prod) => (
          <p
            onClick={(e) => {
              setSearch(prod.title);
              referance.current.value = prod.title;
              e.target.parentElement.style.visibility = "hidden";
            }}
            key={prod.id}
          >
            {prod.title}
          </p>
        ))}
      </div>
    </div>
  );
}

export default Home_Search;
