import { useState, useEffect } from "react";
import { Button, Form } from "react-bootstrap";

function AddComment({ asin }) {
  /*
  state = {
    comment: {
      comment: '',
      rate: 1,
      elementId: this.props.asin,
    },
  }*/
  const [comment, setcomment] = useState("");
  const [rate, setrate] = useState(1);
  const [elementId, setelementId] = useState(asin);

  useEffect(() => {
    setelementId(asin);
  }, [asin]);

  const sendComment = async (e) => {
    e.preventDefault();
    try {
      let response = await fetch("https://striveschool-api.herokuapp.com/api/comments", {
        method: "POST",
        body: JSON.stringify({
          comment: comment,
          rate: rate,
          elementId: elementId,
        }),
        headers: {
          "Content-type": "application/json",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTczNDc3Mjg1ZTNiMTAwMTViNWVlMGIiLCJpYXQiOjE3NzA2NDk3NzUsImV4cCI6MTc3MTg1OTM3NX0.gsGyNu658FIcWLgH-IPvWcp2gzC3dj__gtFvWIElkLo",
        },
      });
      if (response.ok) {
        alert("Recensione inviata!");
        setcomment("");
        setrate(1);
      } else {
        throw new Error("Qualcosa è andato storto");
      }
    } catch (error) {
      alert(error);
    }
  };

  return (
    <div className="my-3">
      <Form onSubmit={sendComment}>
        <Form.Group className="mb-2">
          <Form.Label>Recensione</Form.Label>
          <Form.Control
            type="text"
            placeholder="Inserisci qui il testo"
            value={comment}
            onChange={(e) =>
              /*
                this.setState({
                  comment: {
                    ...this.state.comment,
                    comment: e.target.value,
                  },
                })*/
              setcomment(e.target.value)
            }
          />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Valutazione</Form.Label>
          <Form.Control
            as="select"
            value={rate}
            onChange={(e) =>
              /* this.setState({
                  comment: {
                    ...this.state.comment,
                    rate: e.target.value,
                  },
                })*/
              setrate(e.target.value)
            }
          >
            <option>1</option>
            <option>2</option>
            <option>3</option>
            <option>4</option>
            <option>5</option>
          </Form.Control>
        </Form.Group>
        <Button variant="primary" type="submit">
          Invia
        </Button>
      </Form>
    </div>
  );
}

export default AddComment;
