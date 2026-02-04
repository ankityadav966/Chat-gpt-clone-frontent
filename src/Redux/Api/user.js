const cardapi = function () {
  const requestOptions = {
    method: "GET",
    redirect: "follow",
  };

  fetch("https://dummyjson.com/carts", requestOptions)
    .then((response) => response.json())
    .then((result) => {
        console.log(result)
        return result;
    })
    .catch((error) => console.error(error));
};

export default cardapi;
