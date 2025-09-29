import React, { useState, useEffect } from "react"

function FetchData() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=20")
    .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if(loading) {
    return <p className="load">Loading...</p>
  }
  if(error){
    return <p className="errors">Error: {error}</p>
  }
  return (
    <div className="result">
      {data.map((item) => (
        <div
          key={item.id}
          className="done">
            <h2 className="header">{item.title}</h2>
            <p className="paragraph">{item.body}</p>
        </div>
      ))}
    </div>
  );

}

export default FetchData;