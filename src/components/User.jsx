import React from "react";
import { useState, useEffect } from "react";

const User = () => {
  const [post, setPost] = useState([]);
  const url = "https://jsonplaceholder.typicode.com/posts";
  const controller = new AbortController();
  //   let isCancelled = false
  const signal = controller.signal;

  const getPosts = () => {
    fetch(url, { signal })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        // if (isCancelled === false) {
        //   alert("data is ready");
        //   console.log(data);
        //   setPost(data);
        // }
        alert("data is ready");
        console.log(data);
        setPost(data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getPosts();
    // return () => {
    //     isCancelled = true
    // }
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div>
      <h1>user component</h1>
      <h4>list of posts</h4>
      <ul>
        {post.map((pos) => {
          return <li key={pos.id}>{pos.title}</li>;
        })}
      </ul>
    </div>
  );
};

export default User;
