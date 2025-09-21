import React from "react";

function App() {
  const myName = "Anton";

  const favoriteSite = {
    name: "Megogo Football",
    url: "https://megogo.net/ua/menu/football",
  };

  const num1 = 7;
  const num2 = 13;
  const sum = num1 + num2;

  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>{myName}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img
        src={"https://blik.ua/img/news/GettyImages/Sport/zabar-gettyimages.webp"}
        alt={"Забарний"}
      />

      <p>
        Мій улюблений сайт:{" "}
        <a href={favoriteSite.url} target="_blank" rel="noreferrer">
          {favoriteSite.name}
        </a>
      </p>

      <p>
        Сума {num1} + {num2} = {sum}
      </p>

      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
