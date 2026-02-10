import CommentList from "./CommentList";
import AddComment from "./AddComment";
import Loading from "./Loading";
import Error from "./Error";
import { useState, useEffect } from "react";
const CommentArea = ({ asin }) => {
  /*
  state = {
    comments: [],
    isLoading: false,
    isError: false,
  }
*/

  const [comments, setcomments] = useState([]);
  const [isLoading, setisLoading] = useState(false);
  const [isError, setisError] = useState(false);

  useEffect(() => {
    const fetchComments = async () => {
      setisLoading(true);
      try {
        let response = await fetch(`https://striveschool-api.herokuapp.com/api/comments/${asin}`, {
          headers: {
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTczNDc3Mjg1ZTNiMTAwMTViNWVlMGIiLCJpYXQiOjE3NzA2NDk3NzUsImV4cCI6MTc3MTg1OTM3NX0.gsGyNu658FIcWLgH-IPvWcp2gzC3dj__gtFvWIElkLo",
          },
        });
        console.log(response);
        if (response.ok) {
          let comments = await response.json();
          setcomments(comments);
          setisLoading(false);
          setisError(false);
        } else {
          setisLoading(false);
          setisError(true);
        }
      } catch (error) {
        console.log(error);
        setisLoading(false);
        setisError(true);
      }
    };

    fetchComments();
  }, [asin]);
  return (
    <div className="text-center">
      {isLoading && <Loading />}
      {isError && <Error />}
      <AddComment asin={asin} />
      <CommentList commentsToShow={comments} />
    </div>
  );
};
export default CommentArea;
