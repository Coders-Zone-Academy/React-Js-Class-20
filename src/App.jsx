import { useState, useEffect } from "react";

import "./App.css";
import Clock from "./components/Clock";
import User from "./components/User";

function App() {
  // const [users, setUsers] = useState([]);
  const [show, setShow] = useState(false);
  // const [character, setCharacter] = useState({ name: "", image: "" });

  // const address = "https://pokeapi.co/api/v2/pokemon";

  // const onRandom = () => {
  //   let number = Math.ceil(Math.random() * 964);
  //   const url = `${address}/${number}`;

  //   fetch(url)
  //     .then((res) => {
  //       if (!res.ok) {
  //         throw new Error("the name is not valid");
  //       }
  //       console.log(res);
  //       return res.json();
  //     })
  //     .then((data) => {
  //       const name = data.name;
  //       const gif = data.sprites.other.showdown.front_default;
  //       setCharacter((prev) => ({ ...prev, name: name, image: gif }));
  //       console.log(data);
  //     })
  //     .catch((error) => {
  //       alert(error);
  //     });
  // };

  // const getUsers = () => {
  //   const url = "https://reqres.in/api/users";
  //   fetch(url)
  //     .then((response) => {
  //       if (!response.ok) {
  //         throw new Error("the url is not valid");
  //       }
  //       console.log(response);
  //       return response.json();
  //     })
  //     .then((data) => {
  //       console.log(data.data);
  //       setUsers((prev) => data.data);
  //     })
  //     .catch((error) => {
  //       alert(error);
  //     });
  // };

  // console.log(users);

  // useEffect(() => {
  //   const timer = setInterval(() => {
  //     onRandom();
  //   }, 2000);
  //   return () => {
  //     clearInterval(timer);
  //   };
  // }, []);

  return (
    <div>
      <h1>root component</h1>
      <button
        type="button"
        onClick={() => {
          setShow(!show);
        }}
      >
        {show ? "unmount component" : "mount component"}
      </button>
      {show && <User />}
      {/* <h5>{character.name}</h5>
      <img src={character.image} alt={character.name} /> */}
    </div>
  );
}

export default App;
