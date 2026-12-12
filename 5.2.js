const array = () => {
  const data = []; 

  const get = (i) => data[i];
  get.push = (value) => {
    data.push(value);
  };
  get.pop = () => data.pop();

  return get;
};

module.exports = { array };
