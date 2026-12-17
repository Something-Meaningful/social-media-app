import React, { use, useEffect, useState } from "react";

export default function SMApp() {
  const [smData, setsmData] = useState([]);
  const [isLoading, setisLoading] = useState(true);
  const [DataError, setDataError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        .then((response) => response.json())
        .catch((error) => {
          console.error("Error fetching data:", setDataError(error));
        });
      setsmData(response);
      setisLoading(false);
    };

    fetchData();
  }, [isLoading]);

  console.log(smData);

  smData.map((response) => console.log(response.title));

  return (
    <div>
      <h1>SMApp</h1>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
        }}
      >
        {isLoading ? (
          <h3>Data Loading</h3>
        ) : (
          <div>
            {smData.length > 0
              ? smData.map((response) => (
                  <ul key={response.id}>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        border: "1px solid white",
                      }}
                    >
                      <h2>{response.title}</h2>
                      <p>{response.body}</p>
                    </div>
                  </ul>
                ))
              : "No posts available"}
          </div>
        )}
      </div>
    </div>
  );
}
