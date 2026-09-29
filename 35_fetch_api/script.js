fetch('https://dummyjson.com/c/3029-d29f-4014-9fb4')
  .then((res) => {
    return res.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error(error);
  });