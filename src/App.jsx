import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    setLoading(true);
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=30`,
    );
    setUserData(response.data);
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, [index]);

  if (loading) {
    return <div className="loader">Loading....</div>;
  }

  let printUserData = "No data";

  if (userData.length > 0) {
    {
      printUserData = userData.map(function (elem, idx) {
        return (
          <a key={idx} href={elem.url} target="_blank" rel="noreferrer">
            <div className="image">
              <img src={elem.download_url} alt="" />
              <h2>{elem.author}</h2>
            </div>
          </a>
        );
      });
    }
  }

  return (
    <div className="main-div">
      {loading ? (
        <div className="loader">Loading...</div>
      ) : (
        <div className="gallery">{printUserData}</div>
      )}
      <div className="pagination"><button
        onClick={() => {
          if (index > 1) {
            setIndex(index - 1);
          }
        }}
      >
        Prev
      </button>
      <h3>Page{index}</h3>
      <button
        onClick={() => {
          setIndex(index + 1);
        }}
      >
        Next
      </button></div>
    </div>
  );
};

export default App;
